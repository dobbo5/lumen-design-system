import Stack from '@mui/material/Stack';
import type { Meta, StoryObj } from '@storybook/react-vite';

import { Button } from './Button';

const colors = ['primary', 'secondary', 'error', 'warning', 'info', 'success'] as const;
const variants = ['contained', 'soft', 'outlined', 'text'] as const;
const sizes = ['small', 'medium', 'large'] as const;

const meta = {
  title: 'Actions/Button',
  component: Button,
  tags: ['atom'],
  args: { children: 'Button' },
  argTypes: {
    variant: { control: 'inline-radio', options: variants },
    color: { control: 'select', options: colors },
    size: { control: 'inline-radio', options: sizes },
    disabled: { control: 'boolean' },
    loading: { control: 'boolean' },
  },
} satisfies Meta<typeof Button>;

export default meta;
type Story = StoryObj<typeof meta>;

export const Playground: Story = {};

export const Variants: Story = {
  render: (args) => (
    <Stack direction="row" spacing={2}>
      {variants.map((variant) => (
        <Button {...args} key={variant} variant={variant}>
          {variant}
        </Button>
      ))}
    </Stack>
  ),
};

export const Colors: Story = {
  render: (args) => (
    <Stack spacing={2}>
      {variants.map((variant) => (
        <Stack direction="row" spacing={2} key={variant}>
          {colors.map((color) => (
            <Button {...args} key={color} variant={variant} color={color}>
              {color}
            </Button>
          ))}
        </Stack>
      ))}
    </Stack>
  ),
};

export const Sizes: Story = {
  render: (args) => (
    <Stack direction="row" spacing={2} sx={{ alignItems: 'center' }}>
      {sizes.map((size) => (
        <Button {...args} key={size} size={size}>
          {size}
        </Button>
      ))}
    </Stack>
  ),
};

export const Disabled: Story = {
  args: { disabled: true },
  render: Variants.render,
};

export const Loading: Story = {
  args: { loading: true },
  render: Variants.render,
};

export const LoadingAtStart: Story = {
  args: { loading: true, loadingPosition: 'start', children: 'Saving' },
};
