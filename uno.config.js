import { defineConfig, presetUno, presetWebFonts } from 'unocss'

export default defineConfig({
  presets: [
    presetUno(),
    presetWebFonts({
      fonts: {
        // Geist as a variable font: requesting the full weight set causes
        // Google Fonts to serve the variable file, exposing the `wght` axis
        // that useWeightShift animates against.
        sans: 'Geist:100,200,300,400,500,600,700,800,900',
      },
    }),
  ],
  theme: {
    colors: {
      // Brand palette — override these to retheme the entire app
      primary: {
        50:  'var(--color-primary-50)',
        100: 'var(--color-primary-100)',
        200: 'var(--color-primary-200)',
        300: 'var(--color-primary-300)',
        400: 'var(--color-primary-400)',
        500: 'var(--color-primary-500)',
        600: 'var(--color-primary-600)',
        700: 'var(--color-primary-700)',
        800: 'var(--color-primary-800)',
        900: 'var(--color-primary-900)',
      },
      accent: {
        DEFAULT: 'var(--color-accent)',
        hover:   'var(--color-accent-hover)',
      },
      surface: {
        DEFAULT: 'var(--color-surface)',
        raised:  'var(--color-surface-raised)',
        sunken:  'var(--color-surface-sunken)',
      },
      text: {
        primary:   'var(--color-text-primary)',
        secondary: 'var(--color-text-secondary)',
        muted:     'var(--color-text-muted)',
        inverse:   'var(--color-text-inverse)',
      },
      border: {
        DEFAULT: 'var(--color-border)',
        strong:  'var(--color-border-strong)',
      },
    },
    borderRadius: {
      sm:   'var(--radius-sm)',
      md:   'var(--radius-md)',
      lg:   'var(--radius-lg)',
      xl:   'var(--radius-xl)',
      full: '9999px',
    },
  },
})
