import { useLanguage } from '../i18n/LanguageContext'
import { usePageMeta } from '../hooks/usePageMeta'
import { Hero } from '../components/home/Hero'
import { TrustStrip } from '../components/home/TrustStrip'
import { CategoryGrid } from '../components/home/CategoryGrid'
import { ProductShowcase } from '../components/home/ProductShowcase'
import { WhySection } from '../components/home/WhySection'
import { StorySection } from '../components/home/StorySection'
import { GallerySection } from '../components/home/GallerySection'
import { BlogPreview } from '../components/home/BlogPreview'
import { CtaBand } from '../components/home/CtaBand'

export default function HomePage() {
  const { t } = useLanguage()

  usePageMeta({
    title: t('seo.homeTitle'),
    description: t('seo.homeDescription'),
    image: '/images/sections/hero-honey.jpg',
    path: '/',
  })

  return (
    <>
      <Hero />
      <TrustStrip />
      <CategoryGrid />
      <ProductShowcase />
      <WhySection />
      <StorySection />
      <GallerySection />
      <BlogPreview />
      <CtaBand />
    </>
  )
}
