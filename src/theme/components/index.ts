import type { Components, Theme } from '@mui/material/styles';

import { MuiButton, MuiButtonBase } from './button';
import { MuiBadge, MuiChip, MuiTab, MuiTableCell, MuiTabs } from './dataDisplay';
import { MuiFormControl, MuiOutlinedInput, MuiSwitch, MuiTextField } from './inputs';
import { MuiAlert, MuiCard, MuiDialog, MuiPaper } from './surfaces';

export const components: Components<Theme> = {
  MuiAlert,
  MuiBadge,
  MuiButton,
  MuiButtonBase,
  MuiCard,
  MuiChip,
  MuiDialog,
  MuiFormControl,
  MuiOutlinedInput,
  MuiPaper,
  MuiSwitch,
  MuiTab,
  MuiTableCell,
  MuiTabs,
  MuiTextField,
};
