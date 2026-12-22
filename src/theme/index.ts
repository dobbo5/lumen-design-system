import './augmentations';

import { createTheme } from '@mui/material/styles';

import { components } from './components';
import { darkPalette, lightPalette } from './palette';
import { shape } from './shape';
import { spacing } from './spacing';
import { typography } from './typography';

export const theme = createTheme({
  cssVariables: {
    cssVarPrefix: 'lumen',
    colorSchemeSelector: 'class',
  },
  colorSchemes: {
    light: { palette: lightPalette },
    dark: { palette: darkPalette },
  },
  typography,
  shape,
  spacing,
  components,
});

export { brand } from './palette';
