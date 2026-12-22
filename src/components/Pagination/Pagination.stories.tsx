import Stack from '@mui/material/Stack';
import type { Meta, StoryObj } from '@storybook/react-vite';

import { Pagination } from './Pagination';

const meta = {
  title: 'Navigation/Pagination',
  component: Pagination,
  args: { count: 10 },
  argTypes: {
    variant: { control: 'inline-radio', options: ['text', 'outlined'] },
    shape: { control: 'inline-radio', options: ['rounded', 'circular'] },
    color: { control: 'inline-radio', options: ['primary', 'secondary', 'standard'] },
    size: { control: 'inline-radio', options: ['small', 'medium', 'large'] },
    disabled: { control: 'boolean' },
  },
} satisfies Meta<typeof Pagination>;

export default meta;
type Story = StoryObj<typeof meta>;

export const Playground: Story = {};

export const Variants: Story = {
  render: (args) => (
    <Stack spacing={2}>
      <Pagination {...args} variant="text" />
      <Pagination {...args} variant="outlined" />
      <Pagination {...args} shape="circular" />
    </Stack>
  ),
};

export const Colors: Story = {
  render: (args) => (
    <Stack spacing={2}>
      {(['primary', 'secondary', 'standard'] as const).map((color) => (
        <Pagination {...args} key={color} color={color} defaultPage={2} />
      ))}
    </Stack>
  ),
};

export const Sizes: Story = {
  render: (args) => (
    <Stack spacing={2}>
      {(['small', 'medium', 'large'] as const).map((size) => (
        <Pagination {...args} key={size} size={size} />
      ))}
    </Stack>
  ),
};

export const Disabled: Story = {
  args: { disabled: true },
};
