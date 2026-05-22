export type Stat = {
  label: string
  value: string
  tone?: 'neutral' | 'accent' | 'warning'
}

export type Step = {
  title: string
  detail: string
}

export type Resource = {
  label: string
  url: string
  note: string
}

export type Slide = {
  id: string
  shortTitle: string
  kicker: string
  title: string
  subtitle: string
  mood: 'gold' | 'cyan' | 'plum'
  quote?: string
  bullets?: string[]
  stats?: Stat[]
  steps?: Step[]
  resources?: Resource[]
  calloutTitle: string
  calloutBody: string
}

export const slides: Slide[] = [
  {
    id: 'apertura',
    shortTitle: 'Panorama',
    kicker: 'Deck interno · GitHub Education',
    title: 'Cómo activar GitHub Copilot Pro con correo institucional',
    subtitle:
      'Ruta oficial para el equipo docente de Desarrollo de Software, pensada para exponer el flujo completo sin perder el contexto institucional.',
    mood: 'gold',
    quote:
      'La validación empieza en GitHub Education y la activación final ocurre dentro de la configuración individual de Copilot.',
    bullets: [
      'La narrativa del deck parte de documentación oficial, no de una demo inventada.',
      'El objetivo es que cualquier docente identifique requisitos, ruta de solicitud y punto de activación.',
      'La presentación deja visibles enlaces reales para cerrar la sesión con acciones concretas.',
    ],
    stats: [
      { label: 'Canal oficial', value: 'GitHub Education + Copilot settings', tone: 'accent' },
      { label: 'Audiencia', value: 'Docentes / faculty / researchers', tone: 'neutral' },
      { label: 'Riesgo actual', value: 'Altas nuevas pausadas temporalmente', tone: 'warning' },
    ],
    calloutTitle: 'Aviso crítico',
    calloutBody:
      'La documentación oficial indica que desde el 20 de abril de 2026 las nuevas altas de Copilot Pro, Copilot Pro+ y planes de estudiante están pausadas temporalmente. La presentación debe explicarlo desde el inicio para alinear expectativas.',
    resources: [
      {
        label: 'Doc oficial de acceso gratuito',
        url: 'https://docs.github.com/en/copilot/how-tos/copilot-on-github/set-up-copilot/enable-copilot/set-up-for-teachers-and-os-maintainers',
        note: 'Resume la elegibilidad y el punto exacto donde se activa Copilot Pro.',
      },
    ],
  },
  {
    id: 'elegibilidad',
    shortTitle: 'Elegibilidad',
    kicker: 'Paso 1 · Verificación docente',
    title: 'Qué exige GitHub para validar a un docente',
    subtitle:
      'La solicitud no empieza en la licencia de Copilot: primero hay que demostrar la afiliación académica con una cuenta personal de GitHub.',
    mood: 'cyan',
    stats: [
      { label: 'Perfil aceptado', value: 'Teacher, faculty member o researcher', tone: 'accent' },
      { label: 'Correo requerido', value: 'School-issued email verificable', tone: 'neutral' },
      { label: 'Soporte documental', value: 'Pruebas de afiliación vigentes', tone: 'neutral' },
      { label: 'Cuenta base', value: 'Cuenta personal en GitHub', tone: 'warning' },
    ],
    bullets: [
      'Usar el correo institucional acelera la revisión porque se vuelve parte central de la verificación.',
      'Si la institución pide evidencia adicional, conviene tener constancia laboral o documento equivalente listo.',
      'La elegibilidad docente pertenece al ecosistema de GitHub Education y después habilita el beneficio de Copilot Pro.',
    ],
    calloutTitle: 'Punto de control',
    calloutBody:
      'La guía oficial para docentes lista cuatro requisitos explícitos: ser docente/faculty/investigador, tener correo institucional verificable, subir evidencia y disponer de cuenta personal de GitHub.',
    resources: [
      {
        label: 'Apply to GitHub Education as a teacher',
        url: 'https://docs.github.com/en/education/about-github-education/github-education-for-teachers/apply-to-github-education-as-a-teacher',
        note: 'Página oficial donde GitHub enumera los requisitos de elegibilidad.',
      },
      {
        label: 'About GitHub Education for teachers',
        url: 'https://docs.github.com/en/education/about-github-education/github-education-for-teachers/about-github-education-for-teachers',
        note: 'Describe beneficios y contexto del portal de GitHub Education.',
      },
    ],
  },
  {
    id: 'solicitud',
    shortTitle: 'Solicitud',
    kicker: 'Paso 2 · Aplicación',
    title: 'Cómo se tramita GitHub Education para docentes',
    subtitle:
      'El flujo institucional es breve pero muy preciso: la clave es entrar por la ruta correcta y completar la verificación con los datos académicos.',
    mood: 'plum',
    steps: [
      {
        title: 'Entrar a Education benefits',
        detail:
          'Abrir la configuración de beneficios educativos en GitHub: github.com/settings/education/benefits.',
      },
      {
        title: 'Iniciar la solicitud',
        detail:
          'En la sección “GitHub Education”, usar el botón “Start an application” para arrancar la verificación.',
      },
      {
        title: 'Completar y enviar',
        detail:
          'Llenar el formulario, adjuntar evidencia si hace falta y enviar la solicitud para revisión.',
      },
      {
        title: 'Entrar al portal tras la aprobación',
        detail:
          'Una vez aprobado, la referencia principal pasa a ser el portal de GitHub Education en github.com/education.',
      },
    ],
    bullets: [
      'Esta fase valida la condición docente; todavía no configura la experiencia de Copilot.',
      'El deck puede enfatizar que la revisión depende de la información institucional aportada.',
    ],
    calloutTitle: 'Ruta operativa',
    calloutBody:
      'GitHub documenta un flujo de tres acciones: entrar a Education benefits, pulsar “Start an application” y enviar el formulario. Tras la aprobación, el portal de GitHub Education concentra los beneficios.',
    resources: [
      {
        label: 'Education benefits settings',
        url: 'https://github.com/settings/education/benefits',
        note: 'Punto de entrada oficial al trámite.',
      },
      {
        label: 'GitHub Education portal',
        url: 'https://github.com/education',
        note: 'Portal donde se consultan los beneficios una vez aprobada la solicitud.',
      },
    ],
  },
  {
    id: 'activacion',
    shortTitle: 'Activación',
    kicker: 'Paso 3 · Copilot Pro',
    title: 'Dónde se activa realmente Copilot Pro',
    subtitle:
      'Después de la aprobación docente, el acceso gratuito se habilita desde la configuración personal de Copilot, no desde un panel separado de la institución.',
    mood: 'gold',
    steps: [
      {
        title: 'Abrir Copilot settings',
        detail:
          'Desde la foto de perfil en GitHub, entrar a “Copilot settings” para revisar la elegibilidad disponible.',
      },
      {
        title: 'Confirmar la elegibilidad',
        detail:
          'Si la cuenta califica, GitHub muestra una página titulada “GitHub Copilot Pro” con el beneficio disponible.',
      },
      {
        title: 'Get access to GitHub Copilot',
        detail:
          'Usar el botón de activación para avanzar al último tramo del alta individual.',
      },
      {
        title: 'Configurar políticas y finalizar',
        detail:
          'Ajustar las políticas de uso y cerrar con “Save and complete”. GitHub reevaluará la elegibilidad cada mes.',
      },
    ],
    stats: [
      { label: 'Panel final', value: 'Copilot settings', tone: 'accent' },
      { label: 'Acción visible', value: 'Get access to GitHub Copilot', tone: 'neutral' },
      { label: 'Revisión continua', value: 'GitHub reevalúa cada mes', tone: 'warning' },
    ],
    calloutTitle: 'Mensaje clave para la demo',
    calloutBody:
      'La aprobación como docente no basta por sí sola: hay que completar la activación dentro de Copilot settings y guardar las políticas de uso en la cuenta personal.',
    resources: [
      {
        label: 'Copilot settings',
        url: 'https://github.com/settings/copilot',
        note: 'Pantalla donde aparece la activación si la cuenta es elegible.',
      },
    ],
  },
  {
    id: 'alerta',
    shortTitle: 'Alerta 2026',
    kicker: 'Estado actual · Mayo 2026',
    title: 'Qué decirle al equipo docente sobre la pausa temporal',
    subtitle:
      'La documentación oficial cambió: hoy conviene presentar el flujo y, al mismo tiempo, aclarar que las nuevas altas están detenidas temporalmente.',
    mood: 'cyan',
    bullets: [
      'El proceso oficial sigue siendo la referencia correcta para entender requisitos y ubicación de la activación.',
      'La pausa temporal obliga a verificar el estado antes de planificar una adopción inmediata dentro del equipo.',
      'Mientras tanto, es útil dejar preparados correo institucional, cuenta personal, evidencia y enlaces oficiales.',
      'Si la cuenta no califica para acceso gratuito, la propia documentación remite a Copilot Pro pagado o Copilot Free.',
    ],
    stats: [
      { label: 'Fecha visible en docs', value: '20 abril 2026', tone: 'warning' },
      { label: 'Impacto', value: 'Nuevas altas pausadas', tone: 'warning' },
      { label: 'Acción recomendada', value: 'Monitorear docs oficiales', tone: 'accent' },
    ],
    calloutTitle: 'Cómo presentarlo sin confundir',
    calloutBody:
      'La slide debe separar dos ideas: el flujo institucional sigue siendo válido como mapa del proceso, pero la activación inmediata puede no estar disponible mientras dure la pausa anunciada por GitHub.',
    resources: [
      {
        label: 'About individual GitHub Copilot plans',
        url: 'https://docs.github.com/en/copilot/managing-copilot/managing-copilot-as-an-individual-subscriber/about-github-copilot-free',
        note: 'Referencia útil para explicar alternativas si no hay acceso gratuito disponible.',
      },
    ],
  },
  {
    id: 'cierre',
    shortTitle: 'Cierre',
    kicker: 'Checklist final',
    title: 'Mensaje de salida para el equipo',
    subtitle:
      'La meta de la sesión no es solo mostrar enlaces: es dejar claro qué preparar, dónde entrar y qué validar antes de intentar activar el beneficio.',
    mood: 'plum',
    bullets: [
      'Crear o confirmar una cuenta personal de GitHub.',
      'Usar el correo institucional y reunir evidencia de afiliación vigente.',
      'Solicitar GitHub Education desde la ruta oficial.',
      'Tras la aprobación, revisar Copilot settings para activar el beneficio si sigue disponible.',
      'Volver a la documentación oficial para confirmar cambios de estado, políticas o disponibilidad.',
    ],
    calloutTitle: 'Recursos para proyectar y compartir',
    calloutBody:
      'Esta última slide funciona como cierre de la exposición y como hoja de ruta posterior. Los enlaces oficiales deben quedar visibles para que cada docente pueda continuar el proceso por su cuenta.',
    resources: [
      {
        label: 'GitHub Education para docentes',
        url: 'https://docs.github.com/en/education/about-github-education/github-education-for-teachers/about-github-education-for-teachers',
        note: 'Panorama general de beneficios y contexto.',
      },
      {
        label: 'Solicitud a GitHub Education',
        url: 'https://docs.github.com/en/education/about-github-education/github-education-for-teachers/apply-to-github-education-as-a-teacher',
        note: 'Checklist exacto de requisitos y pasos.',
      },
      {
        label: 'Acceso gratuito a Copilot Pro',
        url: 'https://docs.github.com/en/copilot/how-tos/copilot-on-github/set-up-copilot/enable-copilot/set-up-for-teachers-and-os-maintainers',
        note: 'Referencia para la activación y estado actual del beneficio.',
      },
      {
        label: 'Portal GitHub Education',
        url: 'https://github.com/education',
        note: 'Lugar central para beneficios educativos una vez aprobada la solicitud.',
      },
    ],
  },
]
