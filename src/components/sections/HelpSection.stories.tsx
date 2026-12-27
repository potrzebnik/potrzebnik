import type { Meta, StoryObj } from '@storybook/nextjs-vite';
import { expect, within } from 'storybook/test';

import HelpSection from '@/components/sections/HelpSection';

const meta = {
  title: 'Sections/HelpSection',
  component: HelpSection,
  parameters: {
    layout: 'fullscreen',
  },
} satisfies Meta<typeof HelpSection>;

export default meta;

type Story = StoryObj<typeof meta>;

export const Default: Story = {
  args: {
    now: new Date('2026-03-10T12:00:00Z'),
    needs: [
      {
        id: 1,
        requestedItem: 'Specjalistyczna karma Royal Canin Renal',
        organizationName: 'Schronisko "Promyk" w Gdańsku',
        photo: '/dogs-shelter.jpg',
        priority: 'CRITICAL',
        priceInGrosze: 15000,
        deadline: null,
        createdAt: new Date('2026-01-05T00:00:00Z'),
      },
      {
        id: 2,
        requestedItem: 'Zestaw farb akrylowych i podobrazi',
        organizationName: 'Świetlica Środowiskowa "Przystań"',
        photo: '/art-supplies.jpg',
        priority: 'HIGH',
        priceInGrosze: 7000,
        deadline: '2026-03-14',
        createdAt: new Date('2026-03-08T00:00:00Z'),
      },
      {
        id: 3,
        requestedItem: '5 ciepłych śpiworów',
        organizationName: 'Fundacja "Daj Herbatę"',
        photo: null,
        priority: 'MEDIUM',
        priceInGrosze: null,
        deadline: null,
        createdAt: new Date('2026-02-01T00:00:00Z'),
      },
    ],
  },
};

export const Empty: Story = {
  args: {
    needs: [],
    now: new Date('2026-03-10T12:00:00Z'),
  },
  play: async ({ canvasElement }) => {
    const canvas = within(canvasElement);

    await expect(
      canvas.getByText('Nie ma teraz otwartych potrzeb.'),
    ).toBeVisible();
  },
};
