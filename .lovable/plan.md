## Plan: Desarrollar funcionalidades sin integraciones reales + Refactorización

Voy a implementar todo lo que el informe marcó como "simulado" o "no funciona" pero que NO requiere APIs externas (Meta, LinkedIn, GA4, Shopify, ElevenLabs, etc.). Todo se hará con Lovable AI Gateway + base de datos local.

### Fase 1 — Funcionalidades nuevas (sin integraciones reales)

1. **Brand Kit Centralizado** (`src/components/BrandKit.tsx` + tabla `brand_kits`)
   - Colores, tipografías, logos, tono de voz, paletas
   - Reutilizable por generadores de contenido e imágenes
   - Almacenamiento en Supabase + storage para logos

2. **Workflows multi-agente reales** (`src/components/agents/AgentWorkflowRunner.tsx`)
   - Encadenar agentes IA: salida de uno = entrada del siguiente
   - Templates: "Campaña completa", "Lanzamiento producto", "Análisis competencia"
   - Estado persistente en tabla `agent_workflows`

3. **Editor visual de posts** (`src/components/VisualPostEditor.tsx`)
   - Canvas con texto + imagen generada por IA, drag-resize básico
   - Export PNG vía html-to-image
   - Plantillas por plataforma (IG, FB, LinkedIn)

4. **Onboarding interactivo** (`src/components/OnboardingTour.tsx`)
   - Driver.js para tour guiado de primera vez
   - Persistir en `profiles.onboarding_completed`

5. **Búsqueda global Cmd+K** (`src/components/GlobalSearch.tsx`)
   - cmdk ya está en shadcn, indexar herramientas y navegar
   - Atajo de teclado, modal

6. **Recomendador inteligente** (`src/components/SmartRecommender.tsx`)
   - Edge function `smart-recommendations` con Gemini
   - Lee progreso del usuario y sugiere próximo paso/herramienta

7. **Notificaciones in-app** (`src/components/NotificationCenter.tsx` + tabla `notifications`)
   - Campana en header, realtime via Supabase, marcar leídas

8. **Marketplace de plantillas** (`src/components/TemplateMarketplace.tsx` + tabla `templates`)
   - Plantillas de Canvas, Personas, Calendarios precargadas
   - Botón "Usar plantilla" que clona los datos al usuario

### Fase 2 — Refactorización (archivos pesados >400 líneas)

Dividir en subcomponentes + hooks:
- `Index.tsx` → extraer `<DashboardSections/>`, `<ToolGrid/>`, hook `useToolUnlock`
- `ContentGeneratorForm.tsx` → tabs en archivos separados (`HistoryTab`, `ABTab`, `TrendsTab`)
- `RegistrationForm.tsx` → secciones (`PersonalInfo`, `BusinessSectors`)
- `AgentChatInterface.tsx` → extraer `MessageList`, `AgentSidebar`
- `Admin.tsx` y subcomponentes admin → ya están bien, solo limpiar

Regla: ningún componente nuevo o refactorizado supera **150 líneas**.

### Fase 3 — Mejoras pequeñas

- `voice-cloning`: fallback a Gemini TTS (`google/gemini-2.5-flash`) cuando no hay ELEVENLABS_API_KEY
- `RealtimeDashboard`: marcar visualmente como "Datos simulados (demo)" en lugar de aparentar producción
- `PreViralTrendsMonitor`: igual marcado de demo + caching de 1h en DB

### Detalles técnicos

**Migraciones SQL** (todas con GRANTs + RLS por `auth.uid()`):
- `brand_kits` (user_id, colors jsonb, fonts jsonb, voice_tone, logo_url)
- `agent_workflows` (user_id, name, steps jsonb, status, results jsonb)
- `notifications` (user_id, title, body, read_at, link)
- `templates` (id, type, name, data jsonb, is_public) + GRANT SELECT a anon

**Nuevas edge functions:**
- `smart-recommendations` (Gemini 3 Flash)
- `gemini-tts` (fallback voice usando Gemini)
- `workflow-orchestrator` (ejecuta cadena de agent-chat secuencial)

**Dependencias nuevas:**
- `driver.js` (onboarding)
- `html-to-image` (export posts)

### Lo que NO se hará (requiere integración real)
- Publicación real en redes sociales
- Métricas reales de GA4/Search Console
- Webhooks reales de Shopify/Stripe (ePayco ya existe)
- Email transaccional (requiere dominio configurado)

Implementación en este mismo turno: migración SQL → edge functions → componentes nuevos → refactor de archivos pesados → integración en `Index.tsx`.