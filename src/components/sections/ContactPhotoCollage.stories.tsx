import type { Meta, StoryObj } from '@storybook/nextjs-vite';

import ContactPhotoCollage from '@/components/sections/ContactPhotoCollage';

const meta = {
  title: 'Sections/ContactPhotoCollage',
  component: ContactPhotoCollage,
  parameters: {
    layout: 'fullscreen',
    viewport: {
      options: {
        desktop: {
          name: 'Desktop source',
          styles: { width: '1745px', height: '600px' },
        },
        mobile: {
          name: 'Mobile source',
          styles: { width: '515px', height: '300px' },
        },
      },
    },
  },
} satisfies Meta<typeof ContactPhotoCollage>;

export default meta;

type Story = StoryObj<typeof meta>;

export const Desktop: Story = {
  globals: { viewport: { value: 'desktop', isRotated: false } },
};

export const Mobile: Story = {
  globals: { viewport: { value: 'mobile', isRotated: false } },
};
