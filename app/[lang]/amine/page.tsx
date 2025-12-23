import { getAmineDictionary } from '../dictionaries';
import { type Locale } from '@/lib/i18n';
import AmineHeroSection from '@/components/sections/AmineHeroSection';
import AmineFeaturedWork from '@/components/sections/AmineFeaturedWork';
import AmineContactSection from '@/components/sections/AmineContactSection';
import AmineFooter from '@/components/sections/AmineFooter';

export default async function AminePage({
  params,
}: {
  params: Promise<{ lang: Locale }>;
}) {
  const { lang } = await params;
  const dictionary = await getAmineDictionary(lang);

  return (
    <main className="relative scroll-smooth">
      {/* Hero Section */}
      <AmineHeroSection dictionary={dictionary} />

      {/* Featured Work Section */}
      <AmineFeaturedWork dictionary={dictionary} />

      {/* Contact Section */}
      <AmineContactSection dictionary={dictionary} />

      {/* Footer */}
      <AmineFooter dictionary={dictionary} />
    </main>
  );
}
