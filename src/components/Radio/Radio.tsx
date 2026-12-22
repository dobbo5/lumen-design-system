import FormControl from '@mui/material/FormControl';
import FormControlLabel from '@mui/material/FormControlLabel';
import FormHelperText from '@mui/material/FormHelperText';
import FormLabel from '@mui/material/FormLabel';
import MuiRadio, { type RadioProps } from '@mui/material/Radio';
import RadioGroup from '@mui/material/RadioGroup';
import { useId } from 'react';

export interface RadioOption {
  value: string;
  label: string;
  disabled?: boolean;
}

export interface RadioFieldProps {
  label: string;
  options: RadioOption[];
  value?: string;
  defaultValue?: string;
  onChange?: (value: string) => void;
  helperText?: string;
  color?: RadioProps['color'];
  size?: RadioProps['size'];
  row?: boolean;
  error?: boolean;
  disabled?: boolean;
}

export function RadioField({
  label,
  options,
  value,
  defaultValue,
  onChange,
  helperText,
  color,
  size,
  row,
  error,
  disabled,
}: RadioFieldProps) {
  const labelId = useId();

  return (
    <FormControl error={error} disabled={disabled}>
      <FormLabel id={labelId}>{label}</FormLabel>
      <RadioGroup
        aria-labelledby={labelId}
        row={row}
        value={value}
        defaultValue={defaultValue}
        onChange={(_, next) => onChange?.(next)}
      >
        {options.map((option) => (
          <FormControlLabel
            key={option.value}
            value={option.value}
            label={option.label}
            disabled={option.disabled}
            control={<MuiRadio color={color} size={size} />}
          />
        ))}
      </RadioGroup>
      {helperText ? <FormHelperText>{helperText}</FormHelperText> : null}
    </FormControl>
  );
}
