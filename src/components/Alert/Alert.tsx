import MuiAlert, { type AlertProps as MuiAlertProps } from '@mui/material/Alert';
import AlertTitle from '@mui/material/AlertTitle';

export interface AlertProps extends MuiAlertProps {
  heading?: string;
}

export function Alert({ heading, children, ...props }: AlertProps) {
  return (
    <MuiAlert {...props}>
      {heading ? <AlertTitle>{heading}</AlertTitle> : null}
      {children}
    </MuiAlert>
  );
}
