// Configuración de Tailwind (versión CDN, sin compilar).
// Se SUSTITUYE el tema por defecto en lugar de ampliarlo: así las únicas
// utilidades que existen son las de mis tokens (no hay bg-blue-500, p-7 de Tailwind, etc.).
// Tailwind solo se usa en los campos de formulario; el layout es CSS propio.
tailwind.config = {
  corePlugins: {
    preflight: false, // su reset pisaría la base de styles.css
  },
  theme: {
    colors: {
      transparent: 'transparent',
      fondo: 'var(--color-fondo)',
      superficie: 'var(--color-superficie)',
      'superficie-alt': 'var(--color-superficie-alt)',
      texto: 'var(--color-texto)',
      'texto-suave': 'var(--color-texto-suave)',
      'texto-inverso': 'var(--color-texto-inverso)',
      primario: 'var(--color-primario)',
      acento: 'var(--color-acento)',
      'borde-campo': 'var(--color-borde-campo)',
      placeholder: 'var(--color-placeholder)',
      foco: 'var(--color-foco)',
      error: 'var(--color-error)',
    },
    spacing: {
      0: '0',
      1: 'var(--space-1)',
      2: 'var(--space-2)',
      3: 'var(--space-3)',
      4: 'var(--space-4)',
      5: 'var(--space-5)',
      6: 'var(--space-6)',
      7: 'var(--space-7)',
      8: 'var(--space-8)',
    },
    fontSize: {
      xs: 'var(--text-xs)',
      sm: 'var(--text-sm)',
      base: 'var(--text-base)',
      lg: 'var(--text-lg)',
    },
    fontWeight: {
      light: 'var(--peso-light)',
      medium: 'var(--peso-medium)',
      semibold: 'var(--peso-semibold)',
    },
    borderRadius: {
      md: 'var(--radio-md)',
      pill: 'var(--radio-pill)',
    },
    boxShadow: {
      foco: 'var(--anillo-foco)',
    },
    minHeight: {
      tactil: 'var(--area-tactil)',
    },
    extend: {},
  },
};
