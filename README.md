# AeroStudio AR — Spatial Instruments & Assistive AAC Suite

Portal web unificado para probar con un solo clic las 4 aplicaciones de visión computacional de manos en el navegador:

1. **AeroTheremin AR** (`./apps/theremin/`): Theremin espacial 1920 con antena de tono y bucle de volumen.
2. **AirDrum AR** (`./apps/airdrum/`): Batería aérea de 8 piezas con detección de velocidad y BPM en vivo.
3. **AeroStrings AR** (`./apps/aerostrings/`): Guitarra, Bajo, Violín frotado, Arpa Láser, Rock y Fuzz.
4. **HandVoice AAC** (`./apps/handvoice/`): Comunicador asistivo por *air-dwell* para personas con movilidad reducida de manos y sin habla.

## Seguridad y Privacidad
- **100% Client-Side**: Todo el procesamiento de cámara (MediaPipe Hands) y audio (Web Audio API / Web Speech API) ocurre localmente en el navegador. No se envía video ni audio a servidores externos.
- **Hardening**:
  - `vercel.json` y `firebase.json` incluyen `Content-Security-Policy`, `X-Frame-Options: SAMEORIGIN`, `X-Content-Type-Options: nosniff`, `Permissions-Policy`, `Referrer-Policy` y HSTS.
  - Validación estricta de tipo MIME (`png`, `jpeg`, `webp`) y tamaño máximo (10 MB) en subida de fondos personalizados.
  - Cero dependencias con vulnerabilidades conocidas (`npm audit --omit=dev`).

## Desarrollo Local
```bash
npm install
npm run sync-apps   # Recompila y copia las 4 apps a public/apps/
npm run dev
```
