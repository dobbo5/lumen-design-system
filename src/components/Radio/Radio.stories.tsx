import Stack from '@mui/material/Stack';
import type { Meta, StoryObj } from '@storybook/react-vite';

import { RadioField } from './Radio';

const options = [
  { value: 'monthly', label: 'Monthly' },
  { value: 'yearly', label: 'Yearly' },
];

const meta = {
  title: 'Inputs/Radio',
  component: RadioField,
  args: { label: 'Billing period', options, defaultValue: 'monthly' },
  argTypes: {
    color: { control: 'select', options: ['primary', 'secondary', 'success'] },
    size: { control: 'inline-radio', options: ['small', 'medium'] },
    row: { control: 'boolean' },
    error: { control: 'boolean' },
    disabled: { control: 'boolean' },
  },
} satisfies Meta<typeof RadioField>;

export default meta;
type Story = StoryObj<typeof meta>;

export const Playground: Story = {};

export const Horizontal: Story = {
  args: { row: true },
};

export const Colors: Story = {
  render: (args) => (
    <Stack direction="row" spacing={4}>
      {(['primary', 'secondary', 'success'] as const).map((color) => (
        <RadioField {...args} key={color} color={color} label={color} />
      ))}
    </Stack>
  ),
};

export const Sizes: Story = {
  render: (args) => (
    <Stack direction="row" spacing={4}>
      <RadioField {...args} size="small" label="Small" />
      <RadioField {...args} size="medium" label="Medium" />
    </Stack>
  ),
};

export const Error: Story = {
  args: { error: true, defaultValue: undefined, helperText: 'Choose a billing period.' },
};

export const Disabled: Story = {
  args: { disabled: true },
};
