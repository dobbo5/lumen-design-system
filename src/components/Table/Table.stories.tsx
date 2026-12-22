import type { Meta, StoryObj } from '@storybook/react-vite';

import { Chip } from '../Chip';
import { Table, type Column, type TableProps } from './Table';

interface Invoice {
  id: string;
  number: string;
  status: 'Paid' | 'Due' | 'Overdue';
  amount: number;
}

const statusColor = { Paid: 'success', Due: 'info', Overdue: 'error' } as const;

const columns: Column<Invoice>[] = [
  { key: 'number', header: 'Invoice', render: (row) => row.number },
  {
    key: 'status',
    header: 'Status',
    render: (row) => (
      <Chip label={row.status} color={statusColor[row.status]} variant="soft" size="small" />
    ),
  },
  { key: 'amount', header: 'Amount', align: 'right', render: (row) => `$${row.amount.toFixed(2)}` },
];

const rows: Invoice[] = [
  { id: '1', number: 'LM-1041', status: 'Paid', amount: 120 },
  { id: '2', number: 'LM-1042', status: 'Due', amount: 480.5 },
  { id: '3', number: 'LM-1043', status: 'Overdue', amount: 75 },
];

const meta = {
  title: 'Data display/Table',
  component: Table,
  tags: ['organism'],
  args: { columns, rows, getRowId: (row: Invoice) => row.id, 'aria-label': 'Invoices' },
  argTypes: {
    size: { control: 'inline-radio', options: ['small', 'medium'] },
    loading: { control: 'boolean' },
  },
} satisfies Meta<TableProps<Invoice>>;

export default meta;
type Story = StoryObj<typeof meta>;

export const Playground: Story = {};

export const Dense: Story = {
  args: { size: 'small' },
};

export const Loading: Story = {
  args: { loading: true },
};

export const Empty: Story = {
  args: { rows: [], emptyMessage: 'No invoices yet' },
};
