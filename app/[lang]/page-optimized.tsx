import { getDictionary } from './dictionaries';
import { type Locale } from '@/lib/i18n';
import Navigation from '@/components/ui/Navigation';
import HeroSection from '@/components/sections/HeroSection';
import ProjectsSection from '@/components/sections/ProjectsSection';
import SkillsSection from '@/components/sections/SkillsSection';
import ExperienceSection from '@/components/sections/ExperienceSection';
import ContactSection from '@/components/sections/ContactSection';
import Footer from '@/components/ui/Footer';
import { Suspense, lazy } from 'react';

// Lazy load heavy components for better initial load
const AboutSectionOptimized = lazy(() => import('@/components/sections/AboutSectionOptimized'));

// Loading component
function SectionSkeleton() {
  return (
    <div className="py-20 bg-slate-900">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="animate-pulse">
          <div className="h-12 bg-white/10 rounded-lg w-64 mx-auto mb-8" />
          <div className="grid md:grid-cols-2 gap-12">
            <div className="h-96 bg-white/10 rounded-2xl" />
            <div className="space-y-4">
              <div className="h-8 bg-white/10 rounded-lg" />
              <div className="h-8 bg-white/10 rounded-lg w-5/6" />
              <div className="h-8 bg-white/10 rounded-lg w-4/6" />
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}

type PageProps = {
  params: Promise<{ lang: string }>;
};

export default async function Home({ params }: PageProps) {
  const { lang } = await params as { lang: Locale };
  const dictionary = await getDictionary(lang);

  return (
    <main className="relative">
      <Navigation lang={lang} dictionary={dictionary} />
      
      {/* Critical above-the-fold content */}
      <HeroSection dictionary={dictionary} />
      
      {/* Lazy loaded sections */}
      <Suspense fallback={<SectionSkeleton />}>
        <AboutSectionOptimized dictionary={dictionary} />
      </Suspense>
      
      <ProjectsSection dictionary={dictionary} />
      <SkillsSection dictionary={dictionary} />
      <ExperienceSection dictionary={dictionary} />
      <ContactSection dictionary={dictionary} />
      <Footer dictionary={dictionary} />
    </main>
  );
}

// Generate static params for all locales
export async function generateStaticParams() {
  return [
    { lang: 'en' },
    { lang: 'uz' },
    { lang: 'ru' },
  ];
}

// Enable ISR (Incremental Static Regeneration)
export const revalidate = 3600; // Revalidate every hour
