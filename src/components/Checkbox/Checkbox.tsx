import MuiCheckbox, { type CheckboxProps as MuiCheckboxProps } from '@mui/material/Checkbox';
import FormControlLabel from '@mui/material/FormControlLabel';

export interface CheckboxProps extends MuiCheckboxProps {
  label: string;
}

export function Checkbox({ label, disabled, ...props }: CheckboxProps) {
  return (
    <FormControlLabel
      label={label}
      disabled={disabled}
      control={<MuiCheckbox {...props} />}
    />
  );
}
