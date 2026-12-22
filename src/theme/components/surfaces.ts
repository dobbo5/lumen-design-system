import type { Components, Theme } from '@mui/material/styles';

export const MuiPaper: Components<Theme>['MuiPaper'] = {
  styleOverrides: {
    // MUI lightens dark surfaces with a gradient by default; Lumen keeps them flat.
    root: { backgroundImage: 'none' },
  },
};

export const MuiCard: Components<Theme>['MuiCard'] = {
  defaultProps: { variant: 'outlined' },
  styleOverrides: {
    root: ({ theme }) => ({
      borderRadius: Number(theme.shape.borderRadius) * 1.5,
    }),
  },
};

export const MuiDialog: Components<Theme>['MuiDialog'] = {
  styleOverrides: {
    paper: ({ theme }) => ({
      borderRadius: Number(theme.shape.borderRadius) * 2,
    }),
  },
};

export const MuiAlert: Components<Theme>['MuiAlert'] = {
  styleOverrides: {
    root: { alignItems: 'center' },
  },
};
