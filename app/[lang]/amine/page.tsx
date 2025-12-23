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

// Add CSS for modal if not present (in a global CSS or component styles)
.modal-overlay {
  position: fixed;
  top: 0;
  left: 0;
  width: 100%;
  height: 100%;
  background: rgba(0, 0, 0, 0.5);
  display: flex;
  align-items: center;
  justify-content: center;
  z-index: 1000;
}

.modal-content {
  background: white;
  padding: 20px;
  border-radius: 8px;
  max-width: 500px;
  width: 90%;
}
