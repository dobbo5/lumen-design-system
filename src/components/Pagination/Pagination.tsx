import MuiPagination, {
  type PaginationProps as MuiPaginationProps,
} from '@mui/material/Pagination';

export type PaginationProps = MuiPaginationProps;

export function Pagination({ color = 'primary', shape = 'rounded', ...props }: PaginationProps) {
  return <MuiPagination color={color} shape={shape} {...props} />;
}
