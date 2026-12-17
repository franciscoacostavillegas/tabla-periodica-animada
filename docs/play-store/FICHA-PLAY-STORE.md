# Ficha para Google Play Console

Esta carpeta reúne los materiales listos para subir la app a Google Play.

## Paquete (lo que se sube)
- **AAB (recomendado por Play):** `../dist/play-store/TablaPeriodicaAnimada-v1.4-code6-release.aab` (también en `publicar/dist/TablaPeriodicaAnimada-release.aab`). No se versiona en git porque los `.aab` están ignorados.
  - applicationId: `com.francisco.memorama`
  - versionCode: `6`
  - versionName: `1.4`
  - minSdk: `24` (Android 7.0)
  - targetSdk: `36`
  - Firmado con el certificado de carga/release (SHA-256): `5c86770f4f8d57cbb350cc0e56cc372caa7a3652ba103b4232eaa069e277983a`

> En Play Console, sube el **.aab** (no el APK) en Producción / Pruebas. Activa “Play App Signing” cuando la consola lo pida (Google recomienda que Google gestione la clave de firma de distribución).

## Gráficos
- `icon-512.png` — icono 512×512 (32-bit PNG).
- `feature-graphic.png` — gráfico de funciones 1024×500.
- `phone-1-inicio.png` … `phone-4-loteria.png` — capturas de teléfono 1080×1920 (mínimo 2, aquí hay 4).

## Textos sugeridos (español, México)

**Nombre de la app (máx. 30):**  
Tabla Periódica Animada

**Descripción breve (máx. 80):**  
Memorama y lotería de la tabla periódica. Gratis, sin anuncios ni registro.

**Descripción completa (máx. 4000):**  
Tabla Periódica Animada es un juego educativo para aprender la tabla periódica jugando.

Modos de juego
• Memorama: juega con toda la tabla o elige por columna o por periodo.
• Lotería: baraja aleatoria con historial y tablas de 20 cartas.

Características
• 118 elementos con su carta ilustrada y nombre en audio.
• Interfaz en español, sencilla y pensada para móvil.
• Exporta las tablas de lotería a imagen PNG o PDF tamaño carta.
• Funciona sin conexión (los recursos van incluidos en la app).

Privacidad y acceso
• Gratis.
• Sin anuncios.
• Sin registro.
• No recopila, almacena ni comparte datos personales.
• No requiere permisos especiales ni conexión a Internet para jugar.

Proyecto de código abierto (GPL-3.0) creado por Francisco Acosta.

**Categoría:** Educación (o Juegos > Educativos).  
**Contacto:** francisco.acosta@live.com  
**Sitio web:** https://franciscoacostavillegas.github.io/tabla-periodica-animada/  
**Política de privacidad (URL):** https://franciscoacostavillegas.github.io/tabla-periodica-animada/privacidad.html

## Respuestas para el cuestionario de Play Console

- **Anuncios:** No, la app no contiene anuncios.
- **Acceso:** No requiere inicio de sesión ni acceso especial; todas las funciones están disponibles al abrir.
- **Datos recopilados/compartidos (Data safety):** No se recopilan ni comparten datos. Los datos del juego se quedan en el dispositivo.
- **Clasificación de contenido:** Completar cuestionario IARC como app educativa sin violencia, sin contenido sensible, sin interacción entre usuarios, sin compras.
- **Público objetivo:** Puede dirigirse a público general / educativo. (Si marcas menores, revisa también la política de Familias).
- **Permisos:** La app no declara permisos peligrosos; no usa Internet, cámara, ubicación, contactos ni almacenamiento externo.

## Antes de publicar (checklist)

1. **Cuenta de desarrollador Google Play** (pago único) y acceso a Play Console.
2. **Play App Signing:** acepta la firma administrada por Google. Conserva a salvo tu keystore de carga (`~/android-build/memorama-app/memorama-release.keystore` + contraseñas); si la pierdes y usas firma por Google, se puede solicitar una nueva clave de carga.
3. **Política de privacidad:** ya publicada en la URL de arriba (requisito aunque no se recojan datos).
4. **Content rating:** completar el cuestionario.
5. **Data safety:** declarar “No data collected / No data shared”.
6. **Prueba interna/cerrada (recomendado):** subir el AAB a una pista de prueba antes de producción.
7. **Siguiente versión:** antes de cada nueva subida incrementa `versionCode` y actualiza `versionName` en `android/app/build.gradle`, recompila el AAB y vuelve a subir.

## Cómo recompilar el AAB firmado

```bash
cd android
cp ~/android-build/memorama-app/memorama-release.keystore release.keystore
sed 's|^storeFile=.*|storeFile=release.keystore|' ~/android-build/memorama-app/keystore.properties > keystore.properties
chmod 600 keystore.properties release.keystore
JAVA_HOME=~/android-build/jdk ANDROID_HOME=~/android-build/sdk ./gradlew :app:bundleRelease --no-daemon
# salida: android/app/build/outputs/bundle/release/app-release.aab
rm -f release.keystore keystore.properties
```
