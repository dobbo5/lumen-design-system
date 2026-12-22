import type { Meta, StoryObj } from '@storybook/react-vite';
import { useState } from 'react';

import { Button } from '../Button';
import { TextField } from '../TextField';
import { Dialog, type DialogProps } from './Dialog';

function DialogDemo(props: DialogProps) {
  const [open, setOpen] = useState(props.open);

  return (
    <>
      <Button onClick={() => setOpen(true)}>Open dialog</Button>
      <Dialog
        {...props}
        open={open}
        onClose={() => setOpen(false)}
        onConfirm={() => setOpen(false)}
      />
    </>
  );
}

const meta = {
  title: 'Feedback/Dialog',
  component: Dialog,
  tags: ['organism'],
  args: {
    open: false,
    title: 'Publish changes?',
    description: 'Everyone in the workspace will see the new version.',
    onConfirm: () => {},
    onClose: () => {},
  },
  argTypes: {
    maxWidth: { control: 'inline-radio', options: ['xs', 'sm', 'md'] },
    confirmColor: { control: 'select', options: ['primary', 'error', 'warning'] },
    loading: { control: 'boolean' },
  },
  parameters: {
    docs: { story: { inline: false, iframeHeight: 360 } },
  },
  render: (args) => <DialogDemo {...args} />,
} satisfies Meta<typeof Dialog>;

export default meta;
type Story = StoryObj<typeof meta>;

export const Playground: Story = {};

export const Open: Story = {
  args: { open: true },
};

export const Destructive: Story = {
  args: {
    open: true,
    title: 'Delete project?',
    description: 'This cannot be undone.',
    confirmLabel: 'Delete',
    confirmColor: 'error',
  },
};

export const Loading: Story = {
  args: { open: true, loading: true },
};

export const WithForm: Story = {
  args: {
    open: true,
    title: 'Rename project',
    description: undefined,
    confirmLabel: 'Rename',
    children: <TextField label="Name" defaultValue="Website" fullWidth margin="dense" />,
  },
};
