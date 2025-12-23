import { getDictionary } from './dictionaries';
import { type Locale } from '@/lib/i18n';
import dynamic from 'next/dynamic';

// Import critical above-the-fold components directly
const Navigation = dynamic(() => import('@/components/ui/Navigation'));
const HeroSection = dynamic(() => import('@/components/sections/HeroSection'));
const AboutSection = dynamic(() => import('@/components/sections/AboutSection'));
const ProjectsSection = dynamic(() => import('@/components/sections/ProjectsSection'));
const RealisticSnow = dynamic(() => import('@/components/ui/RealisticSnow'));

// Client-only components loaded dynamically (below the fold)
const SkillsSection = dynamic(() => import('@/components/sections/SkillsSection'), {
  loading: () => <div className="min-h-screen bg-slate-800/50 animate-pulse" />,
});

const ExperienceSection = dynamic(() => import('@/components/sections/ExperienceSection'), {
  loading: () => <div className="min-h-screen bg-slate-900/50 animate-pulse" />,
});

const ContactSection = dynamic(() => import('@/components/sections/ContactSection'), {
  loading: () => <div className="min-h-screen bg-slate-800/50 animate-pulse" />,
});

const Footer = dynamic(() => import('@/components/ui/Footer'), {
  loading: () => <div className="h-20 bg-slate-950" />,
});

const PerformanceMonitor = dynamic(() => import('@/components/PerformanceMonitor'));

type PageProps = {
  params: Promise<{ lang: string }>;
};

export default async function Home({ params }: PageProps) {
  const { lang } = await params as { lang: Locale };
  const dictionary = await getDictionary(lang);

  return (
    <>
      {/* Haqiqiy qor animatsiyasi */}
      <RealisticSnow />

      {/* <PerformanceMonitor /> */}
      <Navigation lang={lang} dictionary={dictionary} />
      {/* Main content */}
      <main className="relative">
        <HeroSection dictionary={dictionary} />
        <AboutSection dictionary={dictionary} />
        <ProjectsSection dictionary={dictionary} />
        <SkillsSection dictionary={dictionary} />
        <ExperienceSection dictionary={dictionary} />
        <ContactSection dictionary={dictionary} />
        <Footer dictionary={dictionary} />
      </main>
    </>
  );
}
