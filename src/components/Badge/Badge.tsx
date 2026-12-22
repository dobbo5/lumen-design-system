import MuiBadge, { type BadgeProps as MuiBadgeProps } from '@mui/material/Badge';

export type BadgeProps = MuiBadgeProps;

export function Badge({ color = 'primary', ...props }: BadgeProps) {
  return <MuiBadge color={color} {...props} />;
}
