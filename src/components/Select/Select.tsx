import FormControl, { type FormControlProps } from '@mui/material/FormControl';
import FormHelperText from '@mui/material/FormHelperText';
import InputLabel from '@mui/material/InputLabel';
import MenuItem from '@mui/material/MenuItem';
import MuiSelect from '@mui/material/Select';
import { useId } from 'react';

export interface SelectOption {
  value: string;
  label: string;
  disabled?: boolean;
}

export interface SelectProps {
  label: string;
  options: SelectOption[];
  value?: string;
  defaultValue?: string;
  onChange?: (value: string) => void;
  helperText?: string;
  size?: FormControlProps['size'];
  color?: FormControlProps['color'];
  error?: boolean;
  disabled?: boolean;
  required?: boolean;
  fullWidth?: boolean;
}

export function Select({
  label,
  options,
  value,
  defaultValue = '',
  onChange,
  helperText,
  ...formControlProps
}: SelectProps) {
  const id = useId();
  const labelId = `${id}-label`;

  return (
    <FormControl sx={{ minWidth: 220 }} {...formControlProps}>
      <InputLabel id={labelId}>{label}</InputLabel>
      <MuiSelect
        id={id}
        labelId={labelId}
        label={label}
        value={value}
        defaultValue={value === undefined ? defaultValue : undefined}
        onChange={(event) => onChange?.(event.target.value as string)}
      >
        {options.map((option) => (
          <MenuItem key={option.value} value={option.value} disabled={option.disabled}>
            {option.label}
          </MenuItem>
        ))}
      </MuiSelect>
      {helperText ? <FormHelperText>{helperText}</FormHelperText> : null}
    </FormControl>
  );
}
