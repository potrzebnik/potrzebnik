import type { Meta, StoryObj } from '@storybook/nextjs-vite';
import { expect, within } from 'storybook/test';

import { ContactSection } from '@/components/sections/ContactSection';

const meta = {
  title: 'Sections/ContactSection',
  component: ContactSection,
  parameters: {
    layout: 'fullscreen',
  },
  play: async ({ canvasElement, step }) => {
    const canvas = within(canvasElement);

    await step('Visitors can contact Potrzebnik by email', async () => {
      await expect(
        canvas.getByRole('link', { name: 'potrzebnik@mail.com' }),
      ).toHaveAttribute('href', 'mailto:potrzebnik@mail.com');
    });

    await step(
      'Visitors can open each social channel in a new tab',
      async () => {
        for (const [name, href] of [
          ['LinkedIn', 'https://www.linkedin.com'],
          ['Facebook', 'https://www.facebook.com'],
        ]) {
          const link = canvas.getByRole('link', { name });
          await expect(link).toHaveAttribute('href', href);
          await expect(link).toHaveAttribute('target', '_blank');
          await expect(link).toHaveAttribute('rel', 'noopener noreferrer');
        }
      },
    );
  },
} satisfies Meta<typeof ContactSection>;

export default meta;

type Story = StoryObj<typeof meta>;

export const Desktop: Story = {
  globals: { viewport: { value: '1440-900' } },
};

export const Mobile: Story = {
  globals: { viewport: { value: '390-844' } },
};

export const SmallTablet: Story = {
  globals: { viewport: { value: '600-1024' } },
};

export const Tablet: Story = {
  globals: { viewport: { value: '768-1024' } },
};

export const NarrowMobile: Story = {
  globals: { viewport: { value: '320-1000' } },
};

export const SmallDesktop: Story = {
  globals: { viewport: { value: '1024-900' } },
};
