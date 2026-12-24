# Roadmap

- [x] Bloque 1 — Seguridad: pagos ePayco verificados, sesión obligatoria en funciones, vista previa interactiva saneada, precios de comisión corregidos
- [x] Bloque 2 — SEO/GEO/AEO (index.html, sitemap, robots, llms.txt, datos estructurados) e índices de base de datos
- [x] Bloque 3 — Limpieza: 0 errores de lint, carga diferida, Index y generador de contenido divididos
- [x] Límites de plan comprobados en el servidor; el usuario ya no puede cambiar su plan ni sus datos de comisión
- [x] Portada pública con herramientas, planes, casos de uso y preguntas frecuentes (FAQPage)
- [x] Componentes grandes divididos (imágenes, PDF, A/B, colaboración, Buyer Persona, AEO, SEO, competencia, variantes)
- [ ] Pago y suscripción de prueba reales con ePayco para confirmar activación, renovación y comisión (requiere al usuario)
- [ ] Probar con una cuenta gratuita real que una herramienta de pago se rechaza (no se pudo crear un usuario de prueba)
- [ ] Integraciones externas: publicación en redes, métricas reales, voz con audio real

## Sitio público (23 dic 2026)
- Hecho: páginas por herramienta (`/herramientas`), blog con 20 artículos (`/blog`), quiénes somos y contacto, privacidad, términos, imagen para compartir.
- Pendiente del usuario: revisar los textos de privacidad y términos (borrador), volver a publicar, conectar Search Console.

## Identidad visual (23 dic 2026)
- Hecho: paleta naranja/grafito/gris/dorado, logo (hexágono de tres piezas, elegido por el usuario) en encabezado, pie, menú y acceso, icono de pestaña, imagen para compartir, imágenes de los 4 planes, iconos de las 5 herramientas públicas.
- Hecho: 20 portadas del blog (`public/blog/<slug>.webp` y `.jpg`) en el listado, en cada artículo y como imagen al compartir.
- [x] Paleta de marca llevada a los colores antiguos (azules, morados, rosas) de las herramientas internas; los verdes y rojos de estado se conservan.

## Sin conexiones externas (23 dic 2026)
- Hecho: planes vencidos vuelven a Gratis (3 días de gracia en planes de pago) con avisos; invitaciones de equipo por enlace con roles y calendario compartido (`/invitacion/:token`, `/equipos`); resultados reales a mano o por CSV en Reportes y Dashboard; flujos de agentes con memoria del negocio, flujos propios e historial; cambio de idioma ES/EN en portada, acceso y menú.
- [ ] Traducir al inglés el interior de cada herramienta, el blog, las páginas de herramientas y las legales (hoy solo portada, acceso y menú).
- [ ] Envío de invitaciones por correo (necesita configurar el dominio de correo).
- [ ] Confirmar con dos cuentas reales el recorrido completo de invitación (se probó con reglas simuladas en la base de datos).

## Rediseño «estudio creativo» (24 dic 2026)
- Hecho: tipografías Bricolage Grotesque, Manrope y JetBrains Mono en toda la app; portada rediseñada (apertura en dos columnas con vista previa del producto, «Cómo funciona» y «Para quién es» en filas editoriales, herramientas con tarjeta destacada, planes y cierre).
- [ ] Llevar el mismo lenguaje visual a las páginas de herramientas, blog, nosotros y acceso (hoy solo heredan las tipografías).
