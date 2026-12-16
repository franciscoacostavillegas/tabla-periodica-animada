# Tabla Periódica Animada

Juego educativo de **memorama** y **lotería** basado en la tabla periódica, pensado para móvil y también disponible como aplicación web instalable (PWA) y APK para Android.

![Icono de Tabla Periódica Animada](icon-512.png)

<p align="center">
  <img src="docs/SS1.jpeg" width="260" alt="Pantalla de inicio">
  <img src="docs/SS2.jpeg" width="260" alt="Elección de modo de memorama">
</p>

<p align="center">
  <img src="docs/SS3.jpeg" width="260" alt="Tablero de memorama">
  <img src="docs/SS4.jpeg" width="260" alt="Navegación de cartas en lotería">
</p>

- **Memorama** con modos: toda la tabla, por columna y por periodo.
- **Lotería**: baraja aleatoria con historial y tablas de 20 cartas exportables a **PNG** y **PDF** tamaño carta.
- **Sin anuncios, sin registro y sin recopilación de datos**.
- Interfaz en español

## Verificar el APK

Los APK publicados en [Releases](https://github.com/franciscoacostavillegas/tabla-periodica-animada/releases) están firmados con este certificado:

```text
DN:      CN=Francisco Acosta, OU=Memorama, O=Tabla Periodica Animada, L=MX, ST=MX, C=MX
SHA-256: 5c86770f4f8d57cbb350cc0e56cc372caa7a3652ba103b4232eaa069e277983a
```

Para comprobar que un APK descargado es auténtico, usa [Android SDK Build-Tools](https://developer.android.com/tools/releases/build-tools):

```bash
apksigner verify --print-certs TablaPeriodicaAnimada-release.apk
```

Si la huella `SHA-256` coincide, el APK es una compilación oficial del proyecto. Solo se publica la parte pública del certificado, que ya va incluida en el APK; el **keystore** (clave privada) no se distribuye.

## Licencia

Código y contenido de este repositorio bajo **GNU General Public License v3.0 (GPL-3.0)**. Consulta [`LICENSE`](LICENSE).

La tipografía Nunito se distribuye bajo la **SIL Open Font License 1.1**; consulta [`fonts/OFL.txt`](fonts/OFL.txt).

## Autor

Creado por **Francisco Acosta** · @COPYLEFT  
Contacto: francisco.acosta@live.com

Si usas, estudias, distribuyes o modificas el proyecto, las versiones derivadas deben mantenerse libres y gratuitas bajo la misma licencia.
