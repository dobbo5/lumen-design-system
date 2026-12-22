import NotificationsIcon from '@mui/icons-material/Notifications';
import Stack from '@mui/material/Stack';
import type { Meta, StoryObj } from '@storybook/react-vite';

import { Badge } from './Badge';

const colors = ['primary', 'secondary', 'error', 'warning', 'info', 'success'] as const;

const meta = {
  title: 'Data display/Badge',
  component: Badge,
  tags: ['atom'],
  args: { badgeContent: 4, children: <NotificationsIcon aria-label="Notifications" /> },
  argTypes: {
    color: { control: 'select', options: colors },
    variant: { control: 'inline-radio', options: ['standard', 'dot'] },
    invisible: { control: 'boolean' },
  },
} satisfies Meta<typeof Badge>;

export default meta;
type Story = StoryObj<typeof meta>;

export const Playground: Story = {};

export const Colors: Story = {
  render: (args) => (
    <Stack direction="row" spacing={4}>
      {colors.map((color) => (
        <Badge {...args} key={color} color={color} />
      ))}
    </Stack>
  ),
};

export const Dot: Story = {
  args: { variant: 'dot' },
};

export const Overflow: Story = {
  args: { badgeContent: 1200, max: 99 },
};

export const Zero: Story = {
  args: { badgeContent: 0, showZero: true },
};

export const Invisible: Story = {
  args: { invisible: true },
};
