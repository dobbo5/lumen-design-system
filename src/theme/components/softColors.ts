import type { CSSObject, Theme } from '@mui/material/styles';

export const semanticColors = [
  'primary',
  'secondary',
  'error',
  'warning',
  'info',
  'success',
] as const;

export type SemanticColor = (typeof semanticColors)[number];

/** Tinted background with a readable foreground, in both colour schemes. */
export function softStyle(theme: Theme, color: SemanticColor): CSSObject {
  const vars = theme.vars!.palette[color];
  return {
    color: vars.dark,
    backgroundColor: `rgba(${vars.mainChannel} / 0.14)`,
    ...theme.applyStyles('dark', { color: vars.light }),
  };
}
