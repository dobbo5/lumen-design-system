import type { Components, Theme } from '@mui/material/styles';

export const MuiTextField: Components<Theme>['MuiTextField'] = {
  defaultProps: { size: 'small', variant: 'outlined' },
};

export const MuiFormControl: Components<Theme>['MuiFormControl'] = {
  defaultProps: { size: 'small' },
};

export const MuiOutlinedInput: Components<Theme>['MuiOutlinedInput'] = {
  styleOverrides: {
    root: ({ theme }) => ({
      backgroundColor: theme.vars!.palette.background.paper,
      '&:hover:not(.Mui-disabled):not(.Mui-error):not(.Mui-focused) .MuiOutlinedInput-notchedOutline':
        {
          borderColor: theme.vars!.palette.grey[400],
        },
    }),
    notchedOutline: ({ theme }) => ({
      borderColor: theme.vars!.palette.divider,
    }),
  },
};

export const MuiSwitch: Components<Theme>['MuiSwitch'] = {
  styleOverrides: {
    track: { borderRadius: 999 },
    thumb: { boxShadow: 'none' },
  },
};
