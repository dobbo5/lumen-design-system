import Stack from '@mui/material/Stack';
import type { Meta, StoryObj } from '@storybook/react-vite';

import { Select } from './Select';

const options = [
  { value: 'admin', label: 'Admin' },
  { value: 'editor', label: 'Editor' },
  { value: 'viewer', label: 'Viewer' },
  { value: 'owner', label: 'Owner', disabled: true },
];

const meta = {
  title: 'Inputs/Select',
  component: Select,
  tags: ['atom'],
  args: { label: 'Role', options },
  argTypes: {
    size: { control: 'inline-radio', options: ['small', 'medium'] },
    color: { control: 'select', options: ['primary', 'secondary', 'success'] },
    error: { control: 'boolean' },
    disabled: { control: 'boolean' },
  },
} satisfies Meta<typeof Select>;

export default meta;
type Story = StoryObj<typeof meta>;

export const Playground: Story = {};

export const Sizes: Story = {
  render: (args) => (
    <Stack direction="row" spacing={2} sx={{ alignItems: 'center' }}>
      <Select {...args} size="small" label="Small" />
      <Select {...args} size="medium" label="Medium" />
    </Stack>
  ),
};

export const Selected: Story = {
  args: { defaultValue: 'editor' },
};

export const Error: Story = {
  args: { error: true, required: true, helperText: 'Choose a role.' },
};

export const Disabled: Story = {
  args: { disabled: true, defaultValue: 'viewer' },
};
