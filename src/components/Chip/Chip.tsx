import MuiChip, { type ChipProps as MuiChipProps } from '@mui/material/Chip';

export type ChipProps = MuiChipProps;

export function Chip(props: ChipProps) {
  return <MuiChip {...props} />;
}
