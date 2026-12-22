import type { ColorSystemOptions } from '@mui/material/styles';

/** Lumen brand ramps. Components never read these directly: they use the palette below. */
export const brand = {
  indigo: {
    50: '#EEF0FF',
    100: '#DDE1FF',
    200: '#BEC5FF',
    300: '#9AA3FC',
    400: '#7C84F5',
    500: '#5B5FE9',
    600: '#4844CF',
    700: '#3A36A8',
    800: '#2C2A7F',
    900: '#1D1C56',
  },
  amber: {
    100: '#FFEFCC',
    300: '#FFCF66',
    500: '#F5A300',
    700: '#A86A00',
  },
  slate: {
    50: '#F8F9FC',
    100: '#F0F2F7',
    200: '#E2E5EE',
    300: '#C9CEDB',
    400: '#9AA1B4',
    500: '#6B7287',
    600: '#4C5266',
    700: '#343949',
    800: '#1F2330',
    900: '#141722',
    950: '#0D0F17',
  },
} as const;

export const lightPalette: NonNullable<ColorSystemOptions['palette']> = {
  primary: {
    light: brand.indigo[400],
    main: brand.indigo[600],
    dark: brand.indigo[700],
    contrastText: '#FFFFFF',
  },
  secondary: {
    light: brand.amber[300],
    main: brand.amber[500],
    dark: brand.amber[700],
    contrastText: brand.slate[900],
  },
  error: { light: '#EF6A6A', main: '#C62F3B', dark: '#96202B', contrastText: '#FFFFFF' },
  warning: { light: '#F7A34B', main: '#B45309', dark: '#853D05', contrastText: '#FFFFFF' },
  info: { light: '#4BA3E3', main: '#0B6BB0', dark: '#084F83', contrastText: '#FFFFFF' },
  success: { light: '#4CB782', main: '#167A4A', dark: '#0F5A36', contrastText: '#FFFFFF' },
  grey: brand.slate,
  text: {
    primary: brand.slate[900],
    secondary: brand.slate[600],
    disabled: brand.slate[400],
  },
  background: {
    default: brand.slate[50],
    paper: '#FFFFFF',
  },
  divider: brand.slate[200],
};

export const darkPalette: NonNullable<ColorSystemOptions['palette']> = {
  primary: {
    light: brand.indigo[200],
    main: brand.indigo[300],
    dark: brand.indigo[500],
    contrastText: brand.slate[950],
  },
  secondary: {
    light: brand.amber[100],
    main: brand.amber[300],
    dark: brand.amber[500],
    contrastText: brand.slate[950],
  },
  error: { light: '#FFAAAA', main: '#F98080', dark: '#D9535F', contrastText: brand.slate[950] },
  warning: { light: '#FFCC8F', main: '#F7A34B', dark: '#D97B1C', contrastText: brand.slate[950] },
  info: { light: '#A6D4F7', main: '#6BB8EF', dark: '#3A91CF', contrastText: brand.slate[950] },
  success: { light: '#9BE0BC', main: '#5FCB93', dark: '#35A46E', contrastText: brand.slate[950] },
  grey: brand.slate,
  text: {
    primary: brand.slate[100],
    secondary: brand.slate[400],
    disabled: brand.slate[600],
  },
  background: {
    default: brand.slate[950],
    paper: brand.slate[900],
  },
  divider: brand.slate[700],
};
