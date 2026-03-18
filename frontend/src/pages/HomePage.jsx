import { Helmet } from 'react-helmet-async'
import HeroSection from '../components/home/HeroSection'
import FeaturedProjects from '../components/home/FeaturedProjects'
import {
  PhilosophySection, StatsSection, ProcessPreview,
  DesignerPreview, TestimonialsSection, CTASection
} from '../components/home/HomeSections'

export default function HomePage() {
  return (
    <>
      <Helmet>
        <title>Luxe Interiors — Crafting Timeless Spaces</title>
        <meta name="description" content="India's premier luxury interior design studio. Residential, commercial and hospitality projects across Mumbai, Delhi and Bengaluru." />
      </Helmet>
      <HeroSection />
      <FeaturedProjects />
      <PhilosophySection />
      <StatsSection />
      <ProcessPreview />
      <DesignerPreview />
      <TestimonialsSection />
      <CTASection />
    </>
  )
}
