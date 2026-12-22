import FormControlLabel from '@mui/material/FormControlLabel';
import MuiSwitch, { type SwitchProps as MuiSwitchProps } from '@mui/material/Switch';

export interface SwitchProps extends MuiSwitchProps {
  label: string;
}

export function Switch({ label, disabled, ...props }: SwitchProps) {
  return (
    <FormControlLabel label={label} disabled={disabled} control={<MuiSwitch {...props} />} />
  );
}
