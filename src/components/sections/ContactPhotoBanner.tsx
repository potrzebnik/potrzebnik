import type { CSSProperties } from 'react';

import ContactPhotoCollage from '@/components/sections/ContactPhotoCollage';
import { Link } from '@/components/ui/link';

export default function ContactPhotoBanner() {
  return (
    <div
      className="bg-background"
      style={
        {
          '--banner-width': '1745px',
          '--banner-left': 'calc(50% - 766px)',
          '--banner-container-width': '1440px',
        } as CSSProperties
      }
    >
      <div className="md:relative md:h-46.5 md:overflow-hidden">
        <div className="md:absolute md:-top-68 md:left-(--banner-left) md:w-(--banner-width)">
          <ContactPhotoCollage />
        </div>
      </div>
      <nav
        aria-label="Ścieżka nawigacji"
        className="text-header-fg-strong mx-auto mt-2.5 max-w-(--banner-container-width) px-5 pb-8 md:mt-6.75 md:px-25"
      >
        <ol className="flex items-center gap-5 text-sm leading-4 md:text-base md:leading-6">
          <li>
            <Link
              href="/"
              className="hover:underline focus-visible:rounded-sm focus-visible:outline-2 focus-visible:outline-offset-4"
            >
              Strona główna
            </Link>
          </li>
          <li aria-hidden="true">&gt;</li>
          <li className="text-xs leading-4 font-semibold md:text-base md:leading-6">
            <span aria-current="page">Kontakt</span>
          </li>
        </ol>
      </nav>
    </div>
  );
}
