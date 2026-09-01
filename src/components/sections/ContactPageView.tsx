import Image from 'next/image';
import { ChevronDown, Facebook, Linkedin, Mail } from 'lucide-react';

import { Button } from '@/components/ui/button';
import { Link } from '@/components/ui/link';

const EMAIL = 'potrzebnik@mail.com';

const faqs = [
  {
    question: 'Czy korzystanie z Potrzebnika jest płatne?',
    answer:
      'Nie. Potrzebnik jest i zawsze będzie w 100% darmowym narzędziem dla organizacji pożytku publicznego, fundacji i schronisk. Nie pobieramy żadnych prowizji od darów ani opłat za utrzymanie Twojego profilu.',
  },
  { question: 'W jaki sposób weryfikujecie organizacje na portalu?' },
  { question: 'Kto zajmuje się wysyłką i logistyką darów?' },
  {
    question: 'Jakie przedmioty możemy wystawiać na naszej liście potrzeb?',
  },
  { question: 'Czy zarządzanie listą potrzeb zajmuje dużo czasu?' },
] as const;

function PhotoMosaic() {
  return (
    <div className="relative h-15 overflow-hidden lg:h-46.5" aria-hidden="true">
      <div className="absolute top-0 -left-15.5 flex h-17.5 w-128.75 gap-1 lg:hidden">
        <div className="relative h-full w-42.25 shrink-0 overflow-hidden rounded-md">
          <Image
            src="/family-embrace.png"
            alt=""
            fill
            sizes="169px"
            className="object-cover"
          />
        </div>
        <div className="relative h-full w-42.25 shrink-0 overflow-hidden rounded-md">
          <Image
            src="/senior-hands.png"
            alt=""
            fill
            sizes="169px"
            className="object-cover"
          />
        </div>
        <div className="relative h-full w-42.25 shrink-0 overflow-hidden rounded-md">
          <Image
            src="/family-embrace.png"
            alt=""
            fill
            sizes="169px"
            className="object-cover"
          />
        </div>
      </div>

      <div className="relative mx-auto hidden h-full w-360 lg:block">
        <div className="absolute -top-17.5 -left-11.5 h-28.75 w-147 overflow-hidden rounded-md">
          <Image
            src="/volunteers-aid.png"
            alt=""
            fill
            sizes="588px"
            className="object-cover object-[center_38%]"
          />
        </div>
        <div className="absolute -top-26.75 left-139.5 h-38 w-90.75 overflow-hidden rounded-md">
          <Image
            src="/child-gift.jpg"
            alt=""
            fill
            sizes="363px"
            className="object-cover object-[center_44%]"
          />
        </div>
        <div className="absolute -top-24.5 left-234.75 h-45.5 w-105.75 overflow-hidden rounded-md">
          <Image
            src="/hands-with-flower.png"
            alt=""
            fill
            sizes="423px"
            className="object-cover"
          />
        </div>
        <div className="absolute -top-46.5 left-344 h-67.5 w-80.75 overflow-hidden rounded-md">
          <Image
            src="/child-gift.jpg"
            alt=""
            fill
            sizes="323px"
            className="object-cover object-[center_42%]"
          />
        </div>
        <div className="absolute top-15.5 -left-6 h-31 w-94.5 overflow-hidden rounded-md">
          <Image
            src="/family-embrace.png"
            alt=""
            fill
            sizes="378px"
            className="object-cover"
          />
        </div>
        <div className="absolute top-15.5 left-93 h-31 w-137.25 overflow-hidden rounded-md">
          <Image
            src="/senior-hands.png"
            alt=""
            fill
            sizes="549px"
            className="object-cover"
          />
        </div>
        <div className="absolute top-25 left-234.75 h-21.5 w-47 overflow-hidden rounded-md">
          <Image
            src="/family-embrace.png"
            alt=""
            fill
            sizes="188px"
            className="object-cover"
          />
        </div>
        <div className="absolute top-25 left-285.75 h-21.5 w-139 overflow-hidden rounded-md">
          <Image
            src="/senior-hands.png"
            alt=""
            fill
            sizes="556px"
            className="object-cover"
          />
        </div>
      </div>
    </div>
  );
}

function ReportIllustration() {
  return (
    <svg
      viewBox="0 0 480 410"
      role="img"
      aria-label="Ilustracja raportu organizacji z potwierdzeniem"
      className="h-full w-full"
      xmlns="http://www.w3.org/2000/svg"
    >
      <g transform="translate(24 45) rotate(14 204 145)">
        <path
          d="M10 9 20 0h354l10 9v251l-11 9H9l-9-10V9Z"
          className="fill-contact-panel stroke-contact-border"
          strokeWidth="1"
        />
        <rect
          x="14"
          y="14"
          width="356"
          height="243"
          className="stroke-contact-border fill-contact-page-mobile"
        />
        <rect
          x="44"
          y="109"
          width="145"
          height="18"
          className="fill-contact-panel stroke-contact-border"
        />
        <rect
          x="44"
          y="141"
          width="145"
          height="18"
          className="fill-contact-panel stroke-contact-border"
        />
        <rect
          x="44"
          y="172"
          width="145"
          height="18"
          className="fill-contact-panel stroke-contact-border"
        />
        <path
          d="M44 212h145v72H57M209 108h145v175H209zM44 92h309"
          fill="none"
          className="stroke-contact-border"
        />
        <circle
          cx="83"
          cy="237"
          r="20"
          className="fill-contact-panel stroke-contact-border"
        />
        <path
          d="M74 237h18M83 228v18M115 224h32M115 238h50M115 252h21"
          className="stroke-contact-border"
        />
        <path
          d="M239 158c10 15 16 21 22 21 7 0 9-27 17-27 8 0 12 28 20 28 8 0 16-11 25-9 5 1 11 6 17 11M236 190h105"
          fill="none"
          className="stroke-contact-border"
        />
        <circle
          cx="276"
          cy="231"
          r="42"
          className="fill-contact-panel stroke-contact-border"
        />
        <path
          d="M276 231h42a42 42 0 0 1-60 38Z"
          className="stroke-contact-border fill-contact-page-mobile"
        />
        <rect
          x="45"
          y="69"
          width="23"
          height="7"
          className="fill-contact-panel stroke-contact-border"
        />
        <path
          d="M84 72h12m15 0h12m15 0h21m15 0h21"
          className="stroke-contact-border"
        />
      </g>

      <g transform="translate(306 34)">
        <circle
          cx="74"
          cy="74"
          r="73"
          className="stroke-contact-border fill-contact-page-mobile"
          strokeWidth="1"
        />
        <circle
          cx="74"
          cy="74"
          r="59"
          className="fill-contact-panel stroke-contact-border"
          strokeWidth="1"
        />
        <path
          d="m45 75 18 20 41-41 10 10-51 51-28-30Z"
          className="stroke-contact-border fill-contact-page-mobile"
          strokeLinejoin="round"
        />
      </g>
    </svg>
  );
}

function ContactCard({ children }: { children: React.ReactNode }) {
  return (
    <div className="border-contact-border bg-contact-panel rounded-contact-card flex border">
      {children}
    </div>
  );
}

function ContactSection() {
  return (
    <section
      aria-labelledby="contact-heading"
      className="mx-5 mt-9.25 lg:mx-auto lg:mt-32.5 lg:h-117.75 lg:w-full lg:max-w-310"
    >
      <div className="lg:grid lg:w-338.75 lg:grid-cols-[818px_513px] lg:gap-6">
        <div className="lg:pt-4.75">
          <h1
            id="contact-heading"
            className="text-[30px] leading-[36px] font-semibold tracking-[-0.7px] lg:text-[48px] lg:leading-[54px] lg:tracking-[-1.5px]"
          >
            Skontaktuj się z nami
          </h1>
          <h2 className="mt-4 text-[20px] leading-6 font-semibold lg:mt-8">
            Jesteśmy tu, aby wspierać Twoją misję
          </h2>
          <p className="mt-4 max-w-158 text-[16px] leading-6 font-normal lg:mt-3 lg:font-medium">
            Masz pytania dotyczące działania Potrzebnika? Chcesz dowiedzieć się,
            jak lepiej zarządzać potrzebami swojej organizacji? Skontaktuj się z
            nami lub znajdź odpowiedź w sekcji najczęściej zadawanych pytań.
          </p>

          <div className="mt-10 grid gap-4.25 lg:mt-18.25 lg:grid-cols-2 lg:gap-6">
            <ContactCard>
              <div className="flex min-h-34 w-full flex-col justify-center px-11.25 py-6 lg:h-44.75 lg:px-20.25">
                <h3 className="text-[20px] leading-6 font-semibold">E-mail</h3>
                <Link
                  href={`mailto:${EMAIL}`}
                  className="mt-4 inline-flex items-center gap-3 text-[18px] leading-[27px] font-medium hover:underline focus-visible:rounded-sm focus-visible:outline-2 focus-visible:outline-offset-4 lg:font-normal"
                >
                  <Mail
                    aria-hidden="true"
                    className="size-6"
                    strokeWidth={1.5}
                  />
                  {EMAIL}
                </Link>
              </div>
            </ContactCard>

            <ContactCard>
              <div className="flex min-h-38.5 w-full flex-col justify-center px-11.25 py-6 lg:h-44.75 lg:px-20.25">
                <h3 className="text-[20px] leading-6 font-semibold">
                  Social media
                </h3>
                <Link
                  href="https://www.linkedin.com"
                  target="_blank"
                  rel="noopener noreferrer"
                  className="mt-4 inline-flex items-center gap-3 text-[18px] leading-[27px] hover:underline focus-visible:rounded-sm focus-visible:outline-2 focus-visible:outline-offset-4"
                >
                  <Linkedin
                    aria-hidden="true"
                    className="size-6"
                    strokeWidth={1.5}
                  />
                  LinkedIn
                </Link>
                <Link
                  href="https://www.facebook.com"
                  target="_blank"
                  rel="noopener noreferrer"
                  className="mt-3 inline-flex items-center gap-3 text-[18px] leading-[27px] hover:underline focus-visible:rounded-sm focus-visible:outline-2 focus-visible:outline-offset-4"
                >
                  <Facebook
                    aria-hidden="true"
                    className="size-6"
                    strokeWidth={1.5}
                  />
                  Facebook
                </Link>
              </div>
            </ContactCard>
          </div>
        </div>

        <div className="relative mt-4.25 h-46.75 overflow-hidden rounded-md lg:mt-0 lg:h-117.75">
          <Image
            src="/volunteers-aid.png"
            alt="Wolontariusze pakujący pomoc rzeczową"
            fill
            priority
            sizes="(min-width: 1024px) 513px, calc(100vw - 40px)"
            className="-scale-x-100 object-cover object-center"
          />
        </div>
      </div>
    </section>
  );
}

function OrganizationCta() {
  return (
    <section
      aria-labelledby="organization-heading"
      className="mx-5 mt-22.25 lg:mx-auto lg:mt-44.5 lg:h-102.5 lg:w-full lg:max-w-310"
    >
      <div className="flex flex-col lg:ml-26.25 lg:grid lg:w-284.5 lg:grid-cols-[586px_480px] lg:gap-18">
        <div className="order-2 mt-15 text-center lg:order-1 lg:mt-0 lg:pt-20.75 lg:text-left">
          <h2
            id="organization-heading"
            className="text-[30px] leading-[36px] font-semibold tracking-[-0.7px] lg:text-[54px] lg:leading-[54px] lg:tracking-[-1.5px]"
          >
            Zgłoś organizację
          </h2>
          <h3 className="mt-4 text-[20px] leading-6 font-semibold lg:mt-8">
            Jesteśmy tu, aby wspierać Twoją misję
          </h3>
          <p className="mt-4 text-[16px] leading-6 lg:mt-3">
            Masz pytania dotyczące działania Potrzebnika? Chcesz dowiedzieć się,
            jak lepiej zarządzać potrzebami swojej organizacji? Skontaktuj się z
            nami lub znajdź odpowiedź w sekcji najczęściej zadawanych pytań.
          </p>
          <Button
            asChild
            className="border-contact-border bg-contact-cta text-contact-fg hover:bg-contact-cta-hover mt-10.5 h-11.75 w-full rounded-md border px-6 text-[14px] leading-5 font-medium lg:mt-6 lg:w-auto"
          >
            <Link href="/contact">Zgłoś organizację</Link>
          </Button>
        </div>

        <div className="order-1 mx-auto h-54 w-66 lg:order-2 lg:h-102.5 lg:w-120">
          <ReportIllustration />
        </div>
      </div>
    </section>
  );
}

function FeedbackArrow() {
  return (
    <svg
      aria-hidden="true"
      viewBox="0 0 160 180"
      className="h-full w-full overflow-visible"
      xmlns="http://www.w3.org/2000/svg"
    >
      <path
        d="M120 0c2 60-25 105-82 125"
        fill="none"
        stroke="white"
        strokeWidth="20"
        strokeLinecap="butt"
      />
      <path
        d="m54 99-37 34 47 25"
        fill="white"
        stroke="white"
        strokeWidth="20"
        strokeLinejoin="miter"
      />
      <path
        d="M120 0c2 60-25 105-82 125M54 99l-37 34 47 25"
        fill="none"
        className="stroke-contact-border"
        strokeWidth="1"
      />
    </svg>
  );
}

function FeedbackSection() {
  return (
    <section
      aria-labelledby="feedback-heading"
      className="relative mt-23 h-176.5 lg:mt-49.75 lg:h-151.25"
    >
      <svg
        aria-hidden="true"
        viewBox="0 0 626 536"
        preserveAspectRatio="none"
        className="absolute top-0 -left-41.25 h-134 w-156.5 lg:hidden"
        xmlns="http://www.w3.org/2000/svg"
      >
        <path
          d="M51.3927 20C51.3927 8.95429 60.347 0 71.3927 0H606C617.046 0 626 8.9543 626 20V140.8C626 151.846 617.046 160.8 606 160.8H601.23C590.095 160.8 581.104 169.894 581.231 181.029L584.769 490.271C584.896 501.406 575.905 510.5 564.77 510.5H294.378C287.336 510.5 281.628 516.208 281.628 523.25C281.628 530.292 275.919 536 268.878 536H20C8.95429 536 0 527.046 0 516V373.937C0 362.891 8.95431 353.937 20 353.937H31.3927C42.4384 353.937 51.3927 344.983 51.3927 333.937V20Z"
          className="fill-contact-panel stroke-contact-border"
          strokeWidth="0.5"
          vectorEffect="non-scaling-stroke"
        />
      </svg>

      <svg
        aria-hidden="true"
        viewBox="0 0 1517 605"
        preserveAspectRatio="none"
        className="absolute top-0 -right-13 -left-6.25 hidden h-151.25 lg:block"
        xmlns="http://www.w3.org/2000/svg"
      >
        <path
          d="M124.541 20C124.541 8.95431 133.495 0 144.541 0H1497C1508.05 0 1517 8.9543 1517 20V161.5C1517 172.546 1508.05 181.5 1497 181.5H1384.95C1373.9 181.5 1364.95 190.454 1364.95 201.5V585C1364.95 596.046 1356 605 1344.95 605H20C8.9543 605 0 596.046 0 585V419.5C0 408.454 8.95431 399.5 20 399.5H104.541C115.587 399.5 124.541 390.546 124.541 379.5V20Z"
          className="fill-contact-panel stroke-contact-border"
          strokeWidth="0.5"
          vectorEffect="non-scaling-stroke"
        />
      </svg>

      <div className="relative z-10 mx-5 pt-13.75 lg:mx-auto lg:grid lg:h-full lg:w-full lg:max-w-310 lg:grid-cols-[633px_559px] lg:gap-17.75 lg:pt-0 lg:pl-20.5">
        <div className="lg:pt-18.75">
          <h2
            id="feedback-heading"
            className="text-[30px] leading-[36px] font-semibold tracking-[-0.7px] lg:text-[48px] lg:leading-[54px] lg:tracking-[-1.5px]"
          >
            Chcesz pomóc nam ulepszyć Potrzebnik?
          </h2>
          <p className="mt-4 text-[16px] leading-6 lg:mt-6 lg:text-[18px] lg:leading-[27px]">
            Twoja opinia jest dla nas bezcenna. Jako osoba działająca wewnątrz
            organizacji najlepiej wiesz, jakich narzędzi potrzebujecie.
            Zapraszamy do krótkiej rozmowy online lub testowania naszego
            narzędzia.
          </p>
          <p className="mt-2 text-[16px] leading-6 lg:mt-3 lg:text-[18px] lg:leading-[27px]">
            Razem stwórzmy rozwiązanie, które realnie odciąży fundacje w całej
            Polsce.
          </p>

          <div className="mt-8.75 lg:mt-14.75">
            <h3 className="text-[24px] leading-[29px] font-semibold">
              Napisz do nas na maila:
            </h3>
            <Link
              href={`mailto:${EMAIL}`}
              className="mt-6 inline-flex items-center gap-3 text-[18px] leading-[27px] hover:underline focus-visible:rounded-sm focus-visible:outline-2 focus-visible:outline-offset-4 lg:mt-6"
            >
              <Mail aria-hidden="true" className="size-6" strokeWidth={1.5} />
              {EMAIL}
            </Link>
          </div>
        </div>

        <div className="relative mt-15 hidden h-114.25 overflow-hidden rounded-md lg:block">
          <Image
            src="/hands-with-flower.png"
            alt="Dłonie trzymające żółty kwiat"
            fill
            sizes="559px"
            className="object-fill"
          />
        </div>
      </div>

      <div className="absolute top-82.5 -right-px z-20 h-32 w-29.5 lg:top-88.5 lg:right-auto lg:left-140 lg:h-45 lg:w-40">
        <FeedbackArrow />
      </div>

      <div className="absolute top-122 -left-2 z-10 h-54.5 w-101.25 overflow-hidden lg:hidden">
        <Image
          src="/hands-with-flower.png"
          alt="Dłonie trzymające żółty kwiat"
          fill
          sizes="405px"
          className="object-cover"
        />
      </div>
    </section>
  );
}

function FaqSection() {
  return (
    <section
      aria-labelledby="faq-heading"
      className="mx-5.25 mt-23 max-w-87 lg:mx-auto lg:mt-42.75 lg:w-full lg:max-w-204.5"
    >
      <h2
        id="faq-heading"
        className="text-center text-[30px] leading-[36px] font-semibold tracking-[-0.7px] lg:text-[48px] lg:leading-[54px] lg:tracking-[-1.5px]"
      >
        Najczęściej zadawane pytania
      </h2>

      <div className="mt-10 flex flex-col gap-4 lg:mt-16 lg:gap-6">
        {faqs.map((faq, index) => (
          <details
            key={faq.question}
            open={index === 0}
            className="group border-contact-border bg-contact-accordion rounded-md border"
          >
            <summary className="flex min-h-21 cursor-pointer list-none items-center py-3.75 pr-2 pl-2 text-[18px] leading-[27px] font-medium marker:hidden focus-visible:rounded-md focus-visible:outline-2 focus-visible:outline-offset-2 lg:min-h-14.75 lg:px-6 lg:py-4 [&::-webkit-details-marker]:hidden">
              <span className="w-6.75 shrink-0 self-start lg:w-auto lg:self-auto">
                {index + 1}.
              </span>
              <span className="max-w-65.25 flex-1 lg:ml-1 lg:max-w-none">
                {faq.question}
              </span>
              <ChevronDown
                aria-hidden="true"
                className="ml-1 size-4 shrink-0 transition-transform group-open:rotate-180"
                strokeWidth={1.5}
              />
            </summary>
            {'answer' in faq ? (
              <p className="px-7.75 pt-3 text-[16px] leading-6 lg:px-6 lg:pt-5 lg:pb-5.75 lg:text-[14px]">
                {faq.answer}
              </p>
            ) : null}
          </details>
        ))}
      </div>
    </section>
  );
}

export function ContactPageView() {
  return (
    <div className="bg-contact-page-mobile text-contact-fg lg:bg-contact-page overflow-hidden pb-23 lg:pb-42.75">
      <PhotoMosaic />

      <nav
        aria-label="Okruszki"
        className="mx-5 mt-2.5 flex h-4 items-center gap-5 text-[14px] leading-4 lg:mx-auto lg:mt-6.75 lg:h-6 lg:w-full lg:max-w-310 lg:text-[16px] lg:leading-6"
      >
        <Link href="/" className="hover:underline">
          Strona główna
        </Link>
        <span aria-hidden="true">&gt;</span>
        <span className="text-[12px] font-semibold lg:text-[16px]">
          Kontakt
        </span>
      </nav>

      <ContactSection />
      <OrganizationCta />
      <FeedbackSection />
      <FaqSection />
    </div>
  );
}
