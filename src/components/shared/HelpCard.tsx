import {
  Card,
  CardHeader,
  CardTitle,
  CardDescription,
  CardFooter,
} from '@/components/ui/card';
import Image from 'next/image';
import BadgeGroup from '@/components/shared/BadgeGroup';
import { formatPrice } from '@/lib/format-price';

interface HelpCardProps {
  title: string;
  description: string;
  image: string | null;
  badges: { id: string; label: string }[];
  priceInGrosze: number | null;
}

export default function HelpCard({
  title,
  description,
  image,
  badges,
  priceInGrosze,
}: HelpCardProps) {
  return (
    <Card className="relative flex cursor-pointer flex-col overflow-hidden shadow-sm transition-shadow hover:shadow-md">
      <CardHeader>
        <div className="relative">
          <CardTitle className="line-clamp-1 text-lg leading-tight font-medium">
            {title}
          </CardTitle>
        </div>
        <div className="relative mt-1">
          <CardDescription className="line-clamp-1 text-base">
            {description}
          </CardDescription>
        </div>
      </CardHeader>
      <div className="bg-secondary h-72">
        {image && (
          <Image
            src={image}
            alt={title}
            width={400}
            height={300}
            className="h-full w-full object-cover"
          />
        )}
      </div>
      <CardFooter className="flex flex-wrap items-center justify-between gap-4 px-4">
        <BadgeGroup badges={badges} />
        {priceInGrosze !== null && (
          <div className="shrink-0 flex-grow text-right">
            <span className="text-lg font-bold">
              {formatPrice(priceInGrosze)}
            </span>
          </div>
        )}
      </CardFooter>
    </Card>
  );
}
