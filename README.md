# Tabla Periódica Animada

Juego educativo de **memorama** y **lotería** basado en la tabla periódica, pensado para móvil y también disponible como aplicación web instalable (PWA) y APK para Android.

![Icono de Tabla Periódica Animada](icon-512.png)

<p align="center">
  <img src="docs/home.png" width="260" alt="Pantalla de inicio">
  <img src="docs/game.jpeg" width="260" alt="Tablero de memorama">
</p>

- **Memorama** con modos: toda la tabla, por columna y por periodo.
- **Máximo 12 pares** por partida y **comodín** cuando el grupo tiene un número impar de elementos.
- **Lotería**: baraja aleatoria con historial y tablas de 20 cartas exportables a **PNG** y **PDF** tamaño carta.
- **Audio local** con el nombre de cada carta, **fanfarria al ganar** y opción para silenciarlo.
- **Sin anuncios, sin registro y sin recopilación de datos**.
- Interfaz en español, minimalista, vertical y con tipografía Nunito incluida localmente.

## Demo web

Cuando actives GitHub Pages, la app quedará en:

```text
https://franciscoacostavillegas.github.io/tabla-periodica-animada/
```

También puedes abrir `index.html` localmente o servir la carpeta:

```bash
python3 -m http.server 8000
```

y visitar `http://localhost:8000`.

## Descargar el APK

El APK firmado se publica en la sección **Releases** del repositorio:

```text
https://github.com/franciscoacostavillegas/tabla-periodica-animada/releases
```

Para instalarlo manualmente en Android:

```bash
adb install TablaPeriodicaAnimada-release.apk
```

En Waydroid:

```bash
waydroid session start
waydroid app install TablaPeriodicaAnimada-release.apk
```

> El archivo `.aab` es solo para Google Play; para instalar directamente usa el `.apk`.

## Privacidad

La app no recopila datos personales. El aviso completo está en [`privacidad.html`](privacidad.html) y puede publicarse con GitHub Pages para usarlo como URL de política de privacidad en Google Play.

## Estructura del proyecto

```text
.
├── index.html              # App web (pantallas del juego)
├── styles.css              # Estilos
├── app.js                  # Lógica de memorama, lotería y exportación
├── fonts.css               # Tipografía local
├── fonts/                  # Nunito (OFL)
├── Cartas/                 # 118 cartas PNG
├── audio/                  # Nombres de cartas y fanfarria (MP3)
├── icon-192.png
├── icon-512.png
├── manifest.webmanifest    # PWA
├── sw.js                   # Service worker (modo offline)
├── privacidad.html         # Política de privacidad pública
├── LICENSE                 # GPL-3.0
└── android/                # Contenedor Android (WebView)
    ├── app/
    ├── gradlew
    └── ...
```

## Compilar el APK

Requisitos:

- JDK 17
- Android SDK con `platforms;android-36` y `build-tools;36.0.0`
- Gradle se descarga solo mediante el wrapper incluido

```bash
cd android
./gradlew :app:assembleDebug
```

El APK de prueba queda en `android/app/build/outputs/apk/debug/app-debug.apk`.

Los assets web se copian automáticamente a `build/generated/webAssets` antes de empaquetar, así que **no hay que duplicar** `Cartas/` ni `audio/` dentro de `android/`.

### Compilar una versión release firmada

Crea un keystore (guárdalo fuera del repositorio y respáldalo):

```bash
keytool -genkeypair -v \
  -keystore memorama-release.keystore \
  -alias memorama \
  -keyalg RSA -keysize 2048 -validity 10000 \
  -dname "CN=Francisco Acosta, O=Tabla Periodica Animada, C=MX"
```

Crea `android/keystore.properties` a partir de `android/keystore.properties.example` (ignorado por Git):

```properties
storeFile=../memorama-release.keystore
storePassword=TU_CONTRASEÑA
keyAlias=memorama
keyPassword=TU_CONTRASEÑA
```

Compila:

```bash
cd android
./gradlew :app:assembleRelease :app:bundleRelease
```

Resultados:

- APK: `android/app/build/outputs/apk/release/app-release.apk`
- AAB: `android/app/build/outputs/bundle/release/app-release.aab`

## Publicar en GitHub

1. Crea un repositorio llamado `tabla-periodica-animada`.
2. Sube el contenido:

```bash
git init
git add .
git commit -m "Tabla Periódica Animada 1.0"
git branch -M main
git remote add origin https://github.com/franciscoacostavillegas/tabla-periodica-animada.git
git push -u origin main
```

3. Activa la versión web: **Settings → Pages → Deploy from a branch → main / (root)**.
4. Publica el APK en **Releases → Draft a new release**, etiqueta `v1.0`, adjunta el APK firmado (y el AAB si quieres).
5. Verifica que la política de privacidad quede accesible en:

```text
https://franciscoacostavillegas.github.io/tabla-periodica-animada/privacidad.html
```

### Compilación automática con GitHub Actions

El workflow [`.github/workflows/build.yml`](.github/workflows/build.yml) compila un APK de prueba en cada push. Si configuras estos secretos del repositorio, también compila APK y AAB release firmados:

| Secreto | Valor |
|---|---|
| `KEYSTORE_BASE64` | `base64 -w0 memorama-release.keystore` |
| `KEYSTORE_PASSWORD` | contraseña del keystore |
| `KEY_ALIAS` | alias, por ejemplo `memorama` |
| `KEY_PASSWORD` | contraseña de la clave |

En **Settings → Secrets and variables → Actions** agrega los cuatro. El keystore y sus contraseñas **nunca** deben subirse al repositorio.

## Publicar en Codeberg

El proyecto también funciona en [Codeberg](https://codeberg.org):

1. Crea el repositorio y sube el código con Git.
2. Activa **Codeberg Pages** en la configuración del repositorio.
3. Publica el APK en **Releases**.

## Otras tiendas

- **IzzyOnDroid**: acepta APKs firmados y enlaza al código fuente; revisión relativamente rápida.
- **F-Droid**: compila desde el código fuente; encaja con GPL-3.0, pero el proceso de revisión puede tardar.
- **Google Play**: sube el `.aab`; requiere cuenta de desarrollador, política de privacidad pública, capturas, formulario de seguridad de datos y, en cuentas personales nuevas, una prueba cerrada con 12 testers durante 14 días.

## Licencia

Código y contenido de este repositorio bajo **GNU General Public License v3.0 (GPL-3.0)**. Consulta [`LICENSE`](LICENSE).

La tipografía Nunito se distribuye bajo la **SIL Open Font License 1.1**; consulta [`fonts/OFL.txt`](fonts/OFL.txt).

> **Antes de redistribuir**: confirma que tienes derechos sobre las imágenes de las cartas y los audios TTS incluidos. Si algún recurso proviene de terceros, su licencia debe indicarse en este repositorio.

## Autor

Creado por **Francisco Acosta** · @COPYLEFT  
Contacto: francisco.acosta@live.com

Si usas, estudias, distribuyes o modificas el proyecto, las versiones derivadas deben mantenerse libres y gratuitas bajo la misma licencia.
