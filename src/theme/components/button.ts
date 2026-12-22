import type { Components, Theme } from '@mui/material/styles';

import { semanticColors, softStyle } from './softColors';

export const MuiButtonBase: Components<Theme>['MuiButtonBase'] = {
  styleOverrides: {
    root: ({ theme }) => ({
      '&.Mui-focusVisible': {
        outline: `2px solid ${theme.vars!.palette.primary.main}`,
        outlineOffset: 2,
      },
    }),
  },
};

export const MuiButton: Components<Theme>['MuiButton'] = {
  defaultProps: {
    variant: 'contained',
    disableElevation: true,
  },
  styleOverrides: {
    root: ({ theme }) => ({
      variants: [
        { props: { size: 'small' }, style: { minHeight: 32, paddingInline: theme.spacing(1.5) } },
        { props: { size: 'medium' }, style: { minHeight: 40, paddingInline: theme.spacing(2) } },
        { props: { size: 'large' }, style: { minHeight: 48, paddingInline: theme.spacing(3) } },
        ...semanticColors.map((color) => ({
          props: { variant: 'soft' as const, color },
          style: {
            ...softStyle(theme, color),
            '&:hover': {
              backgroundColor: `rgba(${theme.vars!.palette[color].mainChannel} / 0.24)`,
            },
            '&.Mui-disabled': {
              color: theme.vars!.palette.action.disabled,
              backgroundColor: theme.vars!.palette.action.disabledBackground,
            },
          },
        })),
      ],
    }),
  },
};
