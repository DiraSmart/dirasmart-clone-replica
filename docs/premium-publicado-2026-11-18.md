# Página Premium publicada

Registro del 18 de noviembre de 2026, hora de Panamá.

La versión aprobada por el usuario está publicada en https://dirasmart.com/premium y https://dirasmart.com/en/premium. Código publicado en el commit d166187f24bd637f3b3db17582a90378017fa4ee de origin/main. Despliegue de Cloudflare Workers a576ec20-a6ff-4280-9d89-8f8bd459c42b.

## Implementación vigente

| Archivo | Función |
| --- | --- |
| src/pages/Premium.tsx | Página, guía de preguntas, formulario y contacto |
| src/pages/PremiumResidential.tsx | Portada, escenas, esquemas de cableado, marcas y alcance |
| src/pages/premium-residential.css | Composición, imágenes, estados y adaptación a móvil |
| src/data/premiumFaq.ts | Preguntas y respuestas compartidas con los datos estructurados |
| src/components/DynamicHead.tsx | Datos estructurados de la página |
| public/premium/residencial/ | Fotografías y plano 3D de esta versión |

El sello KNX Partner usa la transparencia original. Su estilo está en .premium-cert img.

## Decisiones aprobadas

- Fotografías nuevas de fabricantes con equipos o espacios reconocibles. La portada usa villa-ridderkerk.webp. Las escenas usan gira-control-ventana.webp, zennio-cocina.webp y gira-dormitorio.webp.
- Galería con GVS Waltz Touch+ Pad, Zennio CX40 e Interra iX4.
- Plano 3D integrado en la sección que explica el diseño y las rutinas.
- Guía de preguntas con composición editorial, textos breves y respuestas directas.
- Rótulos de referencia retirados de las imágenes a petición del usuario. Las fotografías de fabricantes conservan su procedencia documental y deben describirse con precisión.
- Comparación gráfica entre KNX cableado y un interruptor Wi-Fi. El interruptor Wi-Fi sigue conectado por cable a la luz.
- Funciones residenciales con iluminación, cortinas, clima, escenas, modo Shabbat, audio, accesos compatibles, red y app DiraSmart.
- NETx Automation corresponde a hoteles y edificios.

## Comprobaciones del despliegue

Compilación y prerender de 68 páginas completados. Verificación en vivo de Premium en español y en inglés, fotos cargadas, tres selectores de escena operativos, sello con fondo transparente y ausencia de los rótulos retirados. Inicio, Comercial y los cuatro enlaces PDF respondieron HTTP 200. La comprobación del formulario se limitó a su implementación y presentación.

## Continuar el trabajo

Antes de editar, compara el checkout con origin/main y conserva los cambios locales que haya en cada worktree. Usa como base el código publicado y la petición actual del usuario.

Materiales y guía de marca en el repositorio privado https://github.com/DiraSmart/dirasmart-content-skill. Su carpeta archivo reúne catálogos, publicaciones, guiones, capturas y versiones anteriores.

Fuentes de las imágenes [Gira Villa Ridderkerk](https://www.gira.com/en/en/g-pulse-magazine/building/villa-ridderkerk-knx) · [Gira Bergisches Land](https://www.gira.com/en/en/architecture-planning/references/modern-smart-and-energy-efficient) · [Gira Villa Steurer](https://www.gira.com/en/en/g-pulse-magazine/building/villa-steurer) · [Zennio residencial](https://www.zennio.com/es/soluciones/residenciales/) · [GVS Waltz](https://www.gvssmart.com/article/456.html) · [Interra iX4](https://www.interratechnology.com/public/products/knx-system-devices/knx-switch-series/interra-ix4-4-knx-secure-touch-panel-black).
