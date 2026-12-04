import ContactPhotoBanner from '@/components/sections/ContactPhotoBanner';
import { ContactSection } from '@/components/sections/ContactSection';

export default function ContactPage() {
  return (
    <>
      <ContactPhotoBanner />
      <ContactSection className="mt-1.25 mb-24 lg:mt-24.5" />
    </>
  );
}
