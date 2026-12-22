import type { Meta, StoryObj } from '@storybook/react-vite';

import { Tabs } from './Tabs';

const items = [
  { value: 'overview', label: 'Overview', content: 'Project overview.' },
  { value: 'members', label: 'Members', content: 'People with access.' },
  { value: 'billing', label: 'Billing', content: 'Invoices and payment.' },
];

const meta = {
  title: 'Navigation/Tabs',
  component: Tabs,
  tags: ['organism'],
  args: { items, 'aria-label': 'Project sections' },
  argTypes: {
    color: { control: 'inline-radio', options: ['primary', 'secondary'] },
    variant: { control: 'inline-radio', options: ['standard', 'fullWidth', 'scrollable'] },
  },
} satisfies Meta<typeof Tabs>;

export default meta;
type Story = StoryObj<typeof meta>;

export const Playground: Story = {};

export const Secondary: Story = {
  args: { color: 'secondary' },
};

export const FullWidth: Story = {
  args: { variant: 'fullWidth' },
};

export const Disabled: Story = {
  args: {
    items: items.map((item) => (item.value === 'billing' ? { ...item, disabled: true } : item)),
  },
};

export const Scrollable: Story = {
  args: {
    variant: 'scrollable',
    items: Array.from({ length: 12 }, (_, index) => ({
      value: `section-${index}`,
      label: `Section ${index + 1}`,
      content: `Content of section ${index + 1}.`,
    })),
  },
};
