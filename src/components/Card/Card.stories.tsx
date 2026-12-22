import Stack from '@mui/material/Stack';
import Typography from '@mui/material/Typography';
import type { Meta, StoryObj } from '@storybook/react-vite';

import { Button } from '../Button';
import { Chip } from '../Chip';
import { Card } from './Card';

const meta = {
  title: 'Surfaces/Card',
  component: Card,
  tags: ['organism'],
  args: {
    title: 'Team plan',
    subtitle: 'Billed yearly',
    children: <Typography variant="body2">Unlimited projects and up to 20 members.</Typography>,
    sx: { maxWidth: 360 },
  },
  argTypes: {
    variant: { control: 'inline-radio', options: ['outlined', 'elevation'] },
    loading: { control: 'boolean' },
  },
} satisfies Meta<typeof Card>;

export default meta;
type Story = StoryObj<typeof meta>;

export const Playground: Story = {};

export const Variants: Story = {
  render: (args) => (
    <Stack direction="row" spacing={2}>
      <Card {...args} variant="outlined" title="Outlined" />
      <Card {...args} variant="elevation" title="Elevated" />
    </Stack>
  ),
};

export const WithActions: Story = {
  args: {
    headerAction: <Chip label="Current" color="success" variant="soft" size="small" />,
    actions: (
      <>
        <Button size="small">Upgrade</Button>
        <Button size="small" variant="text">
          Compare plans
        </Button>
      </>
    ),
  },
};

export const Loading: Story = {
  args: { loading: true },
};
