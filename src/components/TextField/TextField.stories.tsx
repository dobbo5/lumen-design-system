import Stack from '@mui/material/Stack';
import type { Meta, StoryObj } from '@storybook/react-vite';

import { TextField } from './TextField';

const meta = {
  title: 'Inputs/TextField',
  component: TextField,
  tags: ['atom'],
  args: { label: 'Email', placeholder: 'you@example.com' },
  argTypes: {
    size: { control: 'inline-radio', options: ['small', 'medium'] },
    variant: { control: 'inline-radio', options: ['outlined', 'filled', 'standard'] },
    color: { control: 'select', options: ['primary', 'secondary', 'error', 'success'] },
    error: { control: 'boolean' },
    disabled: { control: 'boolean' },
  },
} satisfies Meta<typeof TextField>;

export default meta;
type Story = StoryObj<typeof meta>;

export const Playground: Story = {};

export const Variants: Story = {
  render: (args) => (
    <Stack direction="row" spacing={2}>
      {(['outlined', 'filled', 'standard'] as const).map((variant) => (
        <TextField {...args} key={variant} variant={variant} label={variant} />
      ))}
    </Stack>
  ),
};

export const Sizes: Story = {
  render: (args) => (
    <Stack direction="row" spacing={2} sx={{ alignItems: 'center' }}>
      <TextField {...args} size="small" label="Small" />
      <TextField {...args} size="medium" label="Medium" />
    </Stack>
  ),
};

export const Colors: Story = {
  render: (args) => (
    <Stack direction="row" spacing={2}>
      {(['primary', 'secondary', 'success'] as const).map((color) => (
        <TextField {...args} key={color} color={color} label={color} focused />
      ))}
    </Stack>
  ),
};

export const WithHelperText: Story = {
  args: { helperText: 'We only use it to sign you in.' },
};

export const Error: Story = {
  args: { error: true, defaultValue: 'not-an-email', helperText: 'Enter a valid email address.' },
};

export const Disabled: Story = {
  args: { disabled: true, defaultValue: 'you@example.com' },
};

export const Multiline: Story = {
  args: { label: 'Notes', multiline: true, minRows: 3, placeholder: 'Add a note' },
};
