import type { Meta, StoryObj } from '@storybook/nextjs-vite';

import { PublicFooter } from '@/components/features/PublicFooter';

const meta = {
  title: 'Features/PublicFooter',
  component: PublicFooter,
  parameters: {
    layout: 'fullscreen',
  },
} satisfies Meta<typeof PublicFooter>;

export default meta;

type Story = StoryObj<typeof meta>;

export const Default: Story = {
  globals: {
    viewport: { value: '1280-800' },
  },
};

export const Mobile: Story = {
  globals: {
    viewport: { value: '390-844' },
  },
};
