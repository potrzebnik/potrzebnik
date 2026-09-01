import type { Meta, StoryObj } from '@storybook/nextjs-vite';

import { PublicFooter } from '@/components/features/public-footer';
import { PublicHeader } from '@/components/features/public-header';
import { ContactPageView } from '@/components/sections/ContactPageView';

function ContactPageStory() {
  return (
    <>
      <PublicHeader />
      <main>
        <ContactPageView />
      </main>
      <PublicFooter />
    </>
  );
}

const meta = {
  title: 'Sections/ContactPageView',
  component: ContactPageStory,
  parameters: {
    layout: 'fullscreen',
  },
} satisfies Meta<typeof ContactPageStory>;

export default meta;

type Story = StoryObj<typeof meta>;

export const Desktop: Story = {
  globals: {
    viewport: { value: '1440-900' },
  },
};

export const Mobile: Story = {
  globals: {
    viewport: { value: '390-844' },
  },
};
