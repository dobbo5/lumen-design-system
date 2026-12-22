import MuiCard, { type CardProps as MuiCardProps } from '@mui/material/Card';
import CardActions from '@mui/material/CardActions';
import CardContent from '@mui/material/CardContent';
import CardHeader from '@mui/material/CardHeader';
import Skeleton from '@mui/material/Skeleton';
import type { ReactNode } from 'react';

export interface CardProps extends Omit<MuiCardProps, 'title'> {
  title: string;
  subtitle?: string;
  headerAction?: ReactNode;
  actions?: ReactNode;
  loading?: boolean;
}

export function Card({
  title,
  subtitle,
  headerAction,
  actions,
  loading = false,
  children,
  ...props
}: CardProps) {
  return (
    <MuiCard aria-busy={loading} {...props}>
      <CardHeader
        title={loading ? <Skeleton width="60%" /> : title}
        subheader={loading ? <Skeleton width="40%" /> : subtitle}
        action={headerAction}
        slotProps={{ title: { variant: 'h6' }, subheader: { variant: 'body2' } }}
      />
      <CardContent sx={{ pt: 0 }}>
        {loading ? <Skeleton variant="rounded" height={72} /> : children}
      </CardContent>
      {actions ? <CardActions sx={{ px: 2, pb: 2 }}>{actions}</CardActions> : null}
    </MuiCard>
  );
}
