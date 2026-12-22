# Lumen Design System

React components and theme for Lumen products, built on [Material UI](https://mui.com/material-ui/).

**Storybook:** https://dobbo5.github.io/lumen-design-system/

## Usage

```tsx
import '@fontsource-variable/inter';
import CssBaseline from '@mui/material/CssBaseline';
import { ThemeProvider } from '@mui/material/styles';
import { Button, theme } from '@lumen/design-system';

export function App() {
  return (
    <ThemeProvider theme={theme}>
      <CssBaseline enableColorScheme />
      <Button>Save changes</Button>
    </ThemeProvider>
  );
}
```

To switch between light and dark, use MUI's `useColorScheme` hook.

## Components

Alert, Badge, Button, Card, Checkbox, Chip, Dialog, Pagination, RadioField, Select, Snackbar,
Switch, Table, Tabs, TextField.

## Theme

| File | Holds |
| --- | --- |
| `src/theme/palette.ts` | Brand ramps, light and dark palettes |
| `src/theme/typography.ts` | Font family and type scale |
| `src/theme/shape.ts`, `spacing.ts` | Corner radius and spacing unit |
| `src/theme/components/` | Component default props, style overrides and variants |
| `src/theme/index.ts` | `createTheme`, with CSS variables prefixed `--lumen-` |

## Development

```sh
pnpm install
pnpm storybook        # http://localhost:6006
pnpm typecheck
pnpm build            # library in dist/
pnpm build-storybook  # static site in storybook-static/
```

Pushing to `main` deploys the Storybook to GitHub Pages.

## License

MIT. See [LICENSE](LICENSE) and [NOTICE](NOTICE).
