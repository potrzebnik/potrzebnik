import type { Meta, StoryObj } from '@storybook/nextjs-vite';

import ContactPhotoBanner from '@/components/sections/ContactPhotoBanner';

const meta = {
  title: 'Sections/ContactPhotoBanner',
  component: ContactPhotoBanner,
  parameters: {
    layout: 'fullscreen',
    viewport: {
      options: {
        desktop: {
          name: 'Desktop page',
          styles: { width: '1440px', height: '600px' },
        },
        mobile: {
          name: 'Mobile page',
          styles: { width: '390px', height: '300px' },
        },
        wideMobile: {
          name: 'Wide mobile page',
          styles: { width: '673px', height: '300px' },
        },
      },
    },
  },
} satisfies Meta<typeof ContactPhotoBanner>;

export default meta;

type Story = StoryObj<typeof meta>;

export const Desktop: Story = {
  globals: { viewport: { value: 'desktop', isRotated: false } },
};

export const Mobile: Story = {
  globals: { viewport: { value: 'mobile', isRotated: false } },
};

export const WideMobile: Story = {
  globals: { viewport: { value: 'wideMobile', isRotated: false } },
};
