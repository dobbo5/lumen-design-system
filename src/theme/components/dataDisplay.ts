import type { Components, Theme } from '@mui/material/styles';

import { semanticColors, softStyle } from './softColors';

export const MuiChip: Components<Theme>['MuiChip'] = {
  styleOverrides: {
    root: ({ theme }) => ({
      fontWeight: 500,
      variants: semanticColors.map((color) => ({
        props: { variant: 'soft' as const, color },
        style: {
          ...softStyle(theme, color),
          '& .MuiChip-deleteIcon': { color: 'inherit', opacity: 0.7 },
        },
      })),
    }),
  },
};

export const MuiBadge: Components<Theme>['MuiBadge'] = {
  styleOverrides: {
    badge: { fontWeight: 600 },
  },
};

export const MuiTableCell: Components<Theme>['MuiTableCell'] = {
  styleOverrides: {
    root: ({ theme }) => ({
      borderBottomColor: theme.vars!.palette.divider,
    }),
    head: ({ theme }) => ({
      fontWeight: 600,
      color: theme.vars!.palette.text.secondary,
      backgroundColor: theme.vars!.palette.background.default,
    }),
  },
};

export const MuiTab: Components<Theme>['MuiTab'] = {
  styleOverrides: {
    root: { minHeight: 44, minWidth: 72 },
  },
};

export const MuiTabs: Components<Theme>['MuiTabs'] = {
  styleOverrides: {
    root: { minHeight: 44 },
    indicator: { height: 3, borderRadius: '3px 3px 0 0' },
  },
};
