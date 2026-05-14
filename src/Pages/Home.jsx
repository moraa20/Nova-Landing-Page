import Navbar from "../Components/Navbar"
import Hero from "../Components/Hero"
import Features from "../Components/Features"
import DashboardPreview from "../Components/Dashboardpreview"
import Pricing from "../Components/Pricing"
import Testimonials from "../Components/Testimonials"
import CTA from "../Components/CTA"
import Footer from "../Components/Footer"

function Home() {
  return (

    <div className="relative bg-[#0B0F19] min-h-screen text-white overflow-hidden">

      {/* Background Glow Effects */}

      <div className="absolute top-0 left-[-10%] w-[500px] h-[500px] bg-blue-500/20 blur-[120px] rounded-full"></div>

      <div className="absolute top-[40%] right-[-10%] w-[500px] h-[500px] bg-purple-500/20 blur-[120px] rounded-full"></div>

      <div className="absolute bottom-0 left-[30%] w-[400px] h-[400px] bg-cyan-500/10 blur-[120px] rounded-full"></div>
      

      <div className="relative z-10">

        <Navbar />
        <Hero />
        <Features />
        <DashboardPreview />
        <Pricing />
        <Testimonials />
        <CTA />
        <Footer />

      </div>

    </div>
  )
}

export default Home