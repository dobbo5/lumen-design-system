import Stack from '@mui/material/Stack';
import type { Meta, StoryObj } from '@storybook/react-vite';

import { Switch } from './Switch';

const colors = ['primary', 'secondary', 'error', 'warning', 'info', 'success'] as const;

const meta = {
  title: 'Inputs/Switch',
  component: Switch,
  tags: ['atom'],
  args: { label: 'Notifications' },
  argTypes: {
    color: { control: 'select', options: colors },
    size: { control: 'inline-radio', options: ['small', 'medium'] },
    disabled: { control: 'boolean' },
  },
} satisfies Meta<typeof Switch>;

export default meta;
type Story = StoryObj<typeof meta>;

export const Playground: Story = {};

export const Colors: Story = {
  render: (args) => (
    <Stack direction="row" spacing={2}>
      {colors.map((color) => (
        <Switch {...args} key={color} color={color} label={color} defaultChecked />
      ))}
    </Stack>
  ),
};

export const Sizes: Story = {
  render: (args) => (
    <Stack direction="row" spacing={2}>
      <Switch {...args} size="small" label="Small" />
      <Switch {...args} size="medium" label="Medium" />
    </Stack>
  ),
};

export const Disabled: Story = {
  render: (args) => (
    <Stack>
      <Switch {...args} label="Off" disabled />
      <Switch {...args} label="On" disabled defaultChecked />
    </Stack>
  ),
};

export const Checked: Story = {
  args: { defaultChecked: true },
};
