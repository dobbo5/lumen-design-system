import type { AlertProps } from '@mui/material/Alert';
import MuiSnackbar, { type SnackbarProps as MuiSnackbarProps } from '@mui/material/Snackbar';
import type { ReactNode } from 'react';

import { Alert } from '../Alert';

export interface SnackbarProps extends Omit<MuiSnackbarProps, 'children' | 'onClose'> {
  message: string;
  /** Renders the message inside an alert of this severity. */
  severity?: AlertProps['severity'];
  variant?: AlertProps['variant'];
  action?: ReactNode;
  onClose: () => void;
}

export function Snackbar({
  message,
  severity,
  variant = 'filled',
  action,
  onClose,
  autoHideDuration = 5000,
  ...props
}: SnackbarProps) {
  return (
    <MuiSnackbar
      autoHideDuration={autoHideDuration}
      onClose={(_, reason) => {
        if (reason !== 'clickaway') onClose();
      }}
      message={severity ? undefined : message}
      action={severity ? undefined : action}
      {...props}
    >
      {severity ? (
        <Alert
          severity={severity}
          variant={variant}
          action={action}
          onClose={action ? undefined : onClose}
        >
          {message}
        </Alert>
      ) : undefined}
    </MuiSnackbar>
  );
}
