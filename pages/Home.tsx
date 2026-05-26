"use client";
import Blogs from '@/components/home/Blogs'
import Approach from '@/components/home/Approach'
import Hero from '@/components/home/Hero'
import Portfolio from '@/components/home/Portfolio'
import Services from '@/components/home/Services'
import Testimonials from '@/components/home/Testimonials'
import CaseStudies from '@/components/home/CaseStudies'
import DesignGallery from '@/components/home/DesignGallery'

export default function Home() {
  return (
    <div className='grid relative'>
      <Hero />
      <Portfolio />
      <Services />
      <Approach />
      <CaseStudies />
      <DesignGallery />
      <Blogs />
      <Testimonials />
    </div>
  )
}
