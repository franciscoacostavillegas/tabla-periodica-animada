#!/usr/bin/env python3
"""Genera audio/fanfarria.mp3, la música de victoria del memorama.

Síntesis aditiva de una fanfarria de metales (do mayor), con envolvente,
filtro suave y una reverb corta. No usa samples externos: todo se calcula
aquí, así que el archivo resultante puede distribuirse bajo GPL-3.0.

Uso:
    python3 tools/generar-fanfarria.py

Requiere lame o ffmpeg para codificar el MP3.
"""

from __future__ import annotations

import math
import shutil
import struct
import subprocess
import tempfile
import wave
from pathlib import Path

RAIZ = Path(__file__).resolve().parent.parent
SALIDA = RAIZ / "audio" / "fanfarria.mp3"

FS = 24000          # misma frecuencia que el resto de audios del juego
DURACION = 2.6      # segundos

# Notas (Hz)
G4 = 392.00
C5 = 523.25
E5 = 659.26
G5 = 783.99
C6 = 1046.50
C4 = 261.63

# Amplitudes de los armónicos: da el timbre "de metal"
ARMONICOS = (1.0, 0.55, 0.35, 0.20, 0.12, 0.07)


def envolvente(t: float, dur: float, ataque: float = 0.010,
               caida: float = 0.35, sostenido: float = 0.55,
               liberacion: float = 0.22) -> float:
    """ADSR sencilla, normalizada entre 0 y 1."""
    if t < 0 or t > dur:
        return 0.0
    if t < ataque:
        return t / ataque
    fin_sost = max(ataque, dur - liberacion)
    if t < fin_sost:
        recorrido = fin_sost - ataque
        if recorrido <= 0:
            return 1.0
        return 1.0 - (1.0 - sostenido) * ((t - ataque) / recorrido)
    return sostenido * max(0.0, (dur - t) / max(1e-6, liberacion))


def nota(freq: float, t: float, dur: float, amp: float,
         vibrato: float = 0.0, decae: bool = False) -> float:
    """Suma de armónicos con leve desafinación para que suene orgánico."""
    valor = 0.0
    for i, a in enumerate(ARMONICOS, start=1):
        f = freq * i
        if f >= FS / 2:
            break
        desfase = 0.15 * i * math.sin(2 * math.pi * 0.7 * t)
        fm = f * (1.0 + 0.0006 * math.sin(2 * math.pi * 5.5 * t)) if vibrato else f
        valor += a * math.sin(2 * math.pi * fm * t + desfase)
    if decae:
        env = math.exp(-3.1 * t / dur) * min(1.0, t / 0.012)
    else:
        env = envolvente(t, dur)
    return amp * env * valor


def main() -> None:
    n = int(FS * DURACION)
    pista = [0.0] * n

    def agregar(inicio: float, dur: float, freq: float, amp: float,
                vibrato: float = 0.0, decae: bool = False) -> None:
        i0 = int(inicio * FS)
        for k in range(int(dur * FS)):
            idx = i0 + k
            if 0 <= idx < n:
                pista[idx] += nota(freq, k / FS, dur, amp, vibrato, decae)

    # Ta - da - da - DAAA (arpegio de do mayor)
    agregar(0.00, 0.17, G4, 0.55)
    agregar(0.16, 0.17, C5, 0.60)
    agregar(0.32, 0.19, E5, 0.65)

    # Acorde final sostenido
    for f, a in ((C4, 0.30), (C5, 0.40), (E5, 0.44), (G5, 0.40), (C6, 0.30)):
        agregar(0.50, 1.55, f, a, vibrato=1.0, decae=True)

    # Filtro paso bajo de un polo para suavizar los armónicos más duros
    alfa = 0.55
    filtrada = [0.0] * n
    previo = 0.0
    for i, x in enumerate(pista):
        previo += alfa * (x - previo)
        filtrada[i] = previo

    # Reverb corta (copias retardadas y atenuadas)
    salida = list(filtrada)
    for retardo, ganancia in ((0.089, 0.22), (0.157, 0.13),
                              (0.241, 0.08), (0.337, 0.05)):
        d = int(retardo * FS)
        for i in range(d, n):
            salida[i] += ganancia * filtrada[i - d]

    # Normalizar y desvanecer el final
    pico = max(abs(x) for x in salida) or 1.0
    escala = 0.89 / pico
    fundido = int(0.12 * FS)
    for i in range(n):
        v = salida[i] * escala
        if i > n - fundido:
            v *= (n - i) / fundido
        salida[i] = v

    with tempfile.TemporaryDirectory() as tmp:
        wav = Path(tmp) / "fanfarria.wav"
        with wave.open(str(wav), "wb") as w:
            w.setnchannels(1)
            w.setsampwidth(2)
            w.setframerate(FS)
            w.writeframes(b"".join(
                struct.pack("<h", int(max(-1.0, min(1.0, v)) * 32767))
                for v in salida
            ))

        SALIDA.parent.mkdir(parents=True, exist_ok=True)
        if shutil.which("lame"):
            cmd = ["lame", "--quiet", "-b", "64", "-m", "m", str(wav), str(SALIDA)]
        elif shutil.which("ffmpeg"):
            cmd = ["ffmpeg", "-y", "-loglevel", "error", "-i", str(wav),
                   "-codec:a", "libmp3lame", "-b:a", "64k", "-ac", "1",
                   "-ar", str(FS), str(SALIDA)]
        else:
            raise SystemExit("Instala lame o ffmpeg para codificar el MP3.")
        subprocess.run(cmd, check=True)

    print(f"Listo: {SALIDA} ({SALIDA.stat().st_size / 1024:.1f} KB)")


if __name__ == "__main__":
    main()
