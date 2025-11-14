import Hero from '@/components/Hero'
import WhyBridge from '@/components/WhyBridge'
import CourseDAG from '@/components/CourseDAG'
import StudentWorks from '@/components/StudentWorks'
import Testimonials from '@/components/Testimonials'
import CTA from '@/components/CTA'
import Footer from '@/components/Footer'

export default function Home() {
  return (
    <main className="min-h-screen">
      <Hero />
      <WhyBridge />
      <CourseDAG />
      <StudentWorks />
      <Testimonials />
      <CTA />
      <Footer />
    </main>
  )
}