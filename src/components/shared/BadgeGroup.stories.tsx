import type { Meta, StoryObj } from '@storybook/nextjs-vite';
import { expect, screen, userEvent, within } from 'storybook/test';

import BadgeGroup from '@/components/shared/BadgeGroup';
import { NEED_BADGES } from '@/lib/need-badges';

const meta = {
  title: 'Shared/BadgeGroup',
  component: BadgeGroup,
  parameters: {
    layout: 'centered',
  },
  argTypes: {
    charLimit: {
      control: 'number',
    },
  },
} satisfies Meta<typeof BadgeGroup>;

export default meta;

type Story = StoryObj<typeof meta>;

export const SingleBadge: Story = {
  args: {
    badges: [NEED_BADGES.URGENT],
  },
};

export const MultipleBadges: Story = {
  args: {
    badges: [NEED_BADGES.URGENT, NEED_BADGES.NEW, NEED_BADGES.ONGOING],
  },
};

export const OverflowBadges: Story = {
  args: {
    badges: [
      NEED_BADGES.URGENT,
      NEED_BADGES.EXPIRING,
      NEED_BADGES.NEW,
      NEED_BADGES.ONGOING,
    ],
  },
  play: async ({ canvasElement }) => {
    const canvas = within(canvasElement);

    await userEvent.click(canvas.getByRole('button', { name: /^\+\d+$/ }));

    await expect(await screen.findByRole('dialog')).toBeVisible();
  },
};

export const LongLabels: Story = {
  args: {
    badges: [
      { id: 'very-urgent', label: 'Bardzo pilna sprawa' },
      { id: 'attention', label: 'Wymaga natychmiastowej uwagi' },
      NEED_BADGES.NEW,
    ],
    charLimit: 30,
  },
};

export const Empty: Story = {
  args: {
    badges: [],
  },
};
