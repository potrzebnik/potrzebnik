import type { Meta, StoryObj } from '@storybook/nextjs-vite';
import HelpCard from '@/components/shared/HelpCard';
import { NEED_BADGES } from '@/lib/need-badges';

const meta = {
  title: 'Shared/HelpCard',
  component: HelpCard,
  parameters: {
    layout: 'centered',
  },
} satisfies Meta<typeof HelpCard>;

export default meta;

type Story = StoryObj<typeof meta>;

export const KarmaRenal: Story = {
  args: {
    title: 'Specjalistyczna karma Royal Canin Renal',
    description: 'Schronisko "Promyk" w Gdańsku',
    image: '/dogs-shelter.jpg',
    badges: [NEED_BADGES.URGENT],
    priceInGrosze: 15000,
  },
};

export const ArtSupplies: Story = {
  args: {
    title: 'Zestaw farb akrylowych i podobrazi',
    description: 'Świetlica Środowiskowa "Przystań"',
    image: '/art-supplies.jpg',
    badges: [NEED_BADGES.EXPIRING, NEED_BADGES.NEW],
    priceInGrosze: 7000,
  },
};

export const SleepingBags: Story = {
  args: {
    title: '5 ciepłych śpiworów',
    description: 'Fundacja "Daj Herbatę"',
    image: '/sleeping-bags.jpg',
    badges: [
      NEED_BADGES.URGENT,
      NEED_BADGES.EXPIRING,
      NEED_BADGES.NEW,
      NEED_BADGES.ONGOING,
    ],
    priceInGrosze: 300000,
  },
};

export const ManyBadges: Story = {
  args: {
    title: 'Zestaw artykułów szkolnych',
    description: 'Szkoła Podstawowa nr 7 w Krakowie',
    image: '/children.jpg',
    badges: [
      NEED_BADGES.URGENT,
      NEED_BADGES.EXPIRING,
      NEED_BADGES.NEW,
      NEED_BADGES.ONGOING,
    ],
    priceInGrosze: 45000,
  },
};

export const WithoutPhotoAndPrice: Story = {
  args: {
    title: 'Pomoc w remoncie świetlicy',
    description: 'Świetlica Środowiskowa "Przystań"',
    image: null,
    badges: [NEED_BADGES.ONGOING],
    priceInGrosze: null,
  },
};
