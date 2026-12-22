import '@fontsource-variable/inter';

import CssBaseline from '@mui/material/CssBaseline';
import { ThemeProvider, useColorScheme } from '@mui/material/styles';
import type { Decorator, Preview } from '@storybook/react-vite';
import { useEffect } from 'react';

import { theme } from '../src/theme';

type Mode = 'light' | 'dark';

function ColorMode({ mode }: { mode: Mode }) {
  const { setMode } = useColorScheme();

  useEffect(() => {
    setMode(mode);
  }, [mode, setMode]);

  return null;
}

const withTheme: Decorator = (Story, context) => {
  const mode = context.globals.colorMode as Mode;

  return (
    <ThemeProvider theme={theme} defaultMode={mode} storageManager={null}>
      <CssBaseline enableColorScheme />
      <ColorMode mode={mode} />
      <Story />
    </ThemeProvider>
  );
};

const preview: Preview = {
  decorators: [withTheme],
  tags: ['autodocs'],
  globalTypes: {
    colorMode: {
      description: 'Colour scheme',
      toolbar: {
        title: 'Mode',
        icon: 'contrast',
        items: [
          { value: 'light', title: 'Light', icon: 'sun' },
          { value: 'dark', title: 'Dark', icon: 'moon' },
        ],
        dynamicTitle: true,
      },
    },
  },
  initialGlobals: {
    colorMode: 'light',
  },
  parameters: {
    controls: {
      matchers: {
        color: /(background|color)$/i,
        date: /Date$/i,
      },
    },
  },
};

export default preview;
