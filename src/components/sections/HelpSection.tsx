import HelpCard from '@/components/shared/HelpCard';
import SectionHeading from '@/components/shared/SectionHeading';
import SectionShell from '@/components/shared/SectionShell';
import { Button } from '@/components/ui/button';
import type { ActiveNeed } from '@/db/queries/list-active-needs';
import { getNeedBadges } from '@/lib/need-badges';

interface HelpSectionProps {
  needs: ActiveNeed[];
  now: Date;
}

export default function HelpSection({ needs, now }: HelpSectionProps) {
  return (
    <SectionShell>
      <SectionHeading align="center" spacing="loose">
        Zobacz jak możesz pomóc
      </SectionHeading>
      {needs.length === 0 ? (
        <p className="mb-10 text-center md:mb-18">
          Nie ma teraz otwartych potrzeb.
        </p>
      ) : (
        <div className="mb-10 grid grid-cols-1 gap-8 md:mb-18 md:grid-cols-2 xl:grid-cols-3">
          {needs.map((need) => (
            <HelpCard
              key={need.id}
              title={need.requestedItem}
              description={need.organizationName}
              image={need.photo}
              badges={getNeedBadges({ ...need, status: 'ACTIVE' }, now)}
              priceInGrosze={need.priceInGrosze}
            />
          ))}
        </div>
      )}
      <div className="flex justify-end">
        <Button className="bg-help-section-btn-bg hover:bg-help-section-btn-bg-hover border-help-section-btn-fg text-help-section-btn-fg cursor-pointer rounded-md border px-6 py-5 font-medium transition-colors">
          Zobacz wszystkie potrzeby
        </Button>
      </div>
    </SectionShell>
  );
}
