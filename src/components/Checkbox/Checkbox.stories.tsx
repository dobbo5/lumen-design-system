import Stack from '@mui/material/Stack';
import type { Meta, StoryObj } from '@storybook/react-vite';

import { Checkbox } from './Checkbox';

const colors = ['primary', 'secondary', 'error', 'warning', 'info', 'success'] as const;

const meta = {
  title: 'Inputs/Checkbox',
  component: Checkbox,
  tags: ['atom'],
  args: { label: 'Email me updates' },
  argTypes: {
    color: { control: 'select', options: colors },
    size: { control: 'inline-radio', options: ['small', 'medium'] },
    disabled: { control: 'boolean' },
  },
} satisfies Meta<typeof Checkbox>;

export default meta;
type Story = StoryObj<typeof meta>;

export const Playground: Story = {};

export const Colors: Story = {
  render: (args) => (
    <Stack direction="row" spacing={2}>
      {colors.map((color) => (
        <Checkbox {...args} key={color} color={color} label={color} defaultChecked />
      ))}
    </Stack>
  ),
};

export const Sizes: Story = {
  render: (args) => (
    <Stack direction="row" spacing={2}>
      <Checkbox {...args} size="small" label="Small" />
      <Checkbox {...args} size="medium" label="Medium" />
    </Stack>
  ),
};

export const States: Story = {
  tags: ['state'],
  render: (args) => (
    <Stack>
      <Checkbox {...args} label="Unchecked" />
      <Checkbox {...args} label="Checked" defaultChecked />
      <Checkbox {...args} label="Indeterminate" indeterminate />
      <Checkbox {...args} label="Disabled" disabled />
      <Checkbox {...args} label="Disabled and checked" disabled defaultChecked />
    </Stack>
  ),
};

export const Checked: Story = {
  args: { defaultChecked: true },
};

export const Indeterminate: Story = {
  args: { indeterminate: true },
};

export const Disabled: Story = {
  args: { disabled: true },
};
