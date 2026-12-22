import type { Meta, StoryObj } from '@storybook/react-vite';
import { useState } from 'react';

import { Button } from '../Button';
import { Snackbar, type SnackbarProps } from './Snackbar';

function SnackbarDemo(props: SnackbarProps) {
  const [open, setOpen] = useState(props.open);

  return (
    <>
      <Button onClick={() => setOpen(true)}>Show message</Button>
      <Snackbar {...props} open={open} onClose={() => setOpen(false)} />
    </>
  );
}

const meta = {
  title: 'Feedback/Snackbar',
  component: Snackbar,
  args: { open: false, message: 'Changes saved', onClose: () => {}, autoHideDuration: null },
  argTypes: {
    severity: { control: 'select', options: [undefined, 'success', 'info', 'warning', 'error'] },
    variant: { control: 'inline-radio', options: ['filled', 'standard', 'outlined'] },
  },
  parameters: {
    docs: { story: { inline: false, iframeHeight: 160 } },
  },
  render: (args) => <SnackbarDemo {...args} />,
} satisfies Meta<typeof Snackbar>;

export default meta;
type Story = StoryObj<typeof meta>;

export const Playground: Story = {};

export const Open: Story = {
  args: { open: true },
};

export const Success: Story = {
  args: { open: true, severity: 'success' },
};

export const Error: Story = {
  args: { open: true, severity: 'error', message: 'Could not save your changes' },
};

export const WithAction: Story = {
  args: {
    open: true,
    message: 'Message archived',
    action: (
      <Button size="small" color="secondary" variant="text">
        Undo
      </Button>
    ),
  },
};

export const Info: Story = {
  args: { open: true, severity: 'info' },
};

export const Warning: Story = {
  args: { open: true, severity: 'warning' },
};

export const Standard: Story = {
  args: { open: true, severity: 'success', variant: 'standard' },
};

export const Outlined: Story = {
  args: { open: true, severity: 'success', variant: 'outlined' },
};
