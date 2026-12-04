import Image from 'next/image';
import { Facebook, Linkedin, Mail } from 'lucide-react';

import { Card } from '@/components/ui/card';
import { Link } from '@/components/ui/link';
import { cn } from '@/lib/utils';

const EMAIL = 'potrzebnik@mail.com';

const contactLinkClassName =
  'inline-flex w-fit items-center gap-3 text-lg leading-6.75 hover:underline focus-visible:rounded-sm focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-contact-section-fg';

export function ContactSection({ className }: { className?: string }) {
  return (
    <section
      aria-labelledby="contact-heading"
      className={cn(
        'text-contact-section-fg lg:text-contact-section-fg-desktop mx-auto w-full max-w-360 px-5 lg:pr-10.75 lg:pl-24.75',
        className,
      )}
    >
      <div className="lg:grid lg:grid-cols-[minmax(0,820fr)_minmax(0,454fr)] lg:gap-6">
        <div className="min-w-0 lg:pt-4.75">
          <div className="max-w-158">
            <h1
              id="contact-heading"
              className="text-3xl leading-9 font-semibold tracking-[-1.5px] lg:text-5xl lg:leading-13.5"
            >
              Skontaktuj się z nami
            </h1>
            <p className="mt-4 text-xl leading-6 font-semibold lg:mt-8">
              Jesteśmy tu, aby wspierać Twoją misję
            </p>
            <p className="mt-4 text-base leading-6 font-normal lg:mt-3 lg:font-medium">
              Masz pytania dotyczące działania Potrzebnika? Chcesz dowiedzieć
              się, jak lepiej zarządzać potrzebami swojej organizacji?
              Skontaktuj się z nami lub znajdź odpowiedź w sekcji najczęściej
              zadawanych pytań.
            </p>
          </div>

          <div className="mt-10 grid gap-4.25 lg:mt-19.25 lg:grid-cols-2 lg:gap-6">
            <Card className="border-contact-section-border bg-contact-section-panel-mobile text-contact-section-fg rounded-contact-section-card lg:bg-contact-section-panel lg:text-contact-section-fg-desktop min-h-34.5 items-center justify-center gap-0 border-[0.5px] p-6 shadow-none lg:min-h-45.25">
              <div className="flex w-full max-w-64.5 flex-col gap-4 lg:max-w-58.5">
                <h2 className="text-xl leading-6 font-semibold">E-mail</h2>
                <Link
                  href={`mailto:${EMAIL}`}
                  className={cn(
                    contactLinkClassName,
                    'font-medium lg:font-normal',
                  )}
                >
                  <Mail
                    aria-hidden="true"
                    className="size-6 shrink-0"
                    strokeWidth={1.5}
                  />
                  {EMAIL}
                </Link>
              </div>
            </Card>

            <Card className="border-contact-section-border bg-contact-section-panel-mobile text-contact-section-fg rounded-contact-section-card lg:bg-contact-section-panel lg:text-contact-section-fg-desktop min-h-39 items-center justify-center gap-0 border-[0.5px] p-6 shadow-none lg:min-h-45.25">
              <div className="flex w-full max-w-64.5 flex-col gap-4 lg:max-w-58.5">
                <h2 className="text-xl leading-6 font-semibold">
                  Social media
                </h2>
                <div className="flex flex-col gap-3">
                  <Link
                    href="https://www.linkedin.com"
                    target="_blank"
                    rel="noopener noreferrer"
                    className={contactLinkClassName}
                  >
                    <Linkedin
                      aria-hidden="true"
                      className="size-6 shrink-0"
                      strokeWidth={1.5}
                    />
                    LinkedIn
                  </Link>
                  <Link
                    href="https://www.facebook.com"
                    target="_blank"
                    rel="noopener noreferrer"
                    className={contactLinkClassName}
                  >
                    <Facebook
                      aria-hidden="true"
                      className="size-6 shrink-0"
                      strokeWidth={1.5}
                    />
                    Facebook
                  </Link>
                </div>
              </div>
            </Card>
          </div>
        </div>

        <div className="relative mt-4.25 h-46.75 overflow-hidden rounded-md lg:mt-0 lg:h-auto lg:min-h-117.75">
          <div className="absolute inset-0 -scale-x-100">
            {/* Figma uses separate image-space crops for the two layouts. */}
            <div className="top-contact-section-photo-top left-contact-section-photo-left h-contact-section-photo-height w-contact-section-photo-width lg:top-contact-section-photo-top-desktop lg:left-contact-section-photo-left-desktop lg:h-contact-section-photo-height-desktop lg:w-contact-section-photo-width-desktop absolute">
              <Image
                src="/volunteers-aid.png"
                alt="Wolontariusze pakujący pomoc rzeczową do kartonu"
                fill
                priority
                sizes="(min-width: 1440px) 777px, (min-width: 1024px) calc(61vw - 101px), calc(114vw - 46px)"
                className="object-cover object-top min-[600px]:object-[center_65%] lg:object-top"
              />
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
