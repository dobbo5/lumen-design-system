import Button from '@mui/material/Button';
import Stack from '@mui/material/Stack';
import type { Meta, StoryObj } from '@storybook/react-vite';

import { Alert } from './Alert';

const severities = ['success', 'info', 'warning', 'error'] as const;
const variants = ['standard', 'filled', 'outlined'] as const;

const meta = {
  title: 'Feedback/Alert',
  component: Alert,
  tags: ['atom'],
  args: { severity: 'info', children: 'Your plan renews on the first of the month.' },
  argTypes: {
    severity: { control: 'inline-radio', options: severities },
    variant: { control: 'inline-radio', options: variants },
  },
} satisfies Meta<typeof Alert>;

export default meta;
type Story = StoryObj<typeof meta>;

export const Playground: Story = {};

export const Severities: Story = {
  render: (args) => (
    <Stack spacing={3}>
      {variants.map((variant) => (
        <Stack spacing={1} key={variant}>
          {severities.map((severity) => (
            <Alert {...args} key={severity} severity={severity} variant={variant}>
              {`${variant} ${severity} alert`}
            </Alert>
          ))}
        </Stack>
      ))}
    </Stack>
  ),
};

export const WithHeading: Story = {
  args: { severity: 'warning', heading: 'Storage almost full' },
};

export const Dismissible: Story = {
  args: { severity: 'success', children: 'Changes saved.', onClose: () => {} },
};

export const WithAction: Story = {
  args: {
    severity: 'error',
    children: 'The payment failed.',
    action: (
      <Button color="inherit" size="small" variant="text">
        Retry
      </Button>
    ),
  },
};
