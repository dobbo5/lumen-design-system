import Stack from '@mui/material/Stack';
import type { Meta, StoryObj } from '@storybook/react-vite';

import { Chip } from './Chip';

const colors = ['default', 'primary', 'secondary', 'error', 'warning', 'info', 'success'] as const;
const variants = ['filled', 'soft', 'outlined'] as const;

const meta = {
  title: 'Data display/Chip',
  component: Chip,
  tags: ['atom'],
  args: { label: 'Chip' },
  argTypes: {
    variant: { control: 'inline-radio', options: variants },
    color: { control: 'select', options: colors },
    size: { control: 'inline-radio', options: ['small', 'medium'] },
    disabled: { control: 'boolean' },
  },
} satisfies Meta<typeof Chip>;

export default meta;
type Story = StoryObj<typeof meta>;

export const Playground: Story = {};

export const Colors: Story = {
  render: (args) => (
    <Stack spacing={2}>
      {variants.map((variant) => (
        <Stack direction="row" spacing={1} key={variant}>
          {colors.map((color) => (
            <Chip {...args} key={color} variant={variant} color={color} label={color} />
          ))}
        </Stack>
      ))}
    </Stack>
  ),
};

export const Sizes: Story = {
  render: (args) => (
    <Stack direction="row" spacing={1} sx={{ alignItems: 'center' }}>
      <Chip {...args} size="small" label="Small" />
      <Chip {...args} size="medium" label="Medium" />
    </Stack>
  ),
};

export const Deletable: Story = {
  args: { variant: 'soft', color: 'primary', onDelete: () => {} },
};

export const Clickable: Story = {
  args: { onClick: () => {} },
};

export const Disabled: Story = {
  args: { disabled: true, color: 'primary' },
};
