import Reveal from "./Reveal"
function CTA() {
  return (
    <Reveal>

      <section id="cta" className="px-8 py-24">

        <div className="max-w-6xl mx-auto rounded-[40px] bg-gradient-to-r from-blue-500/20 to-purple-500/20 border border-white/10 p-16 text-center backdrop-blur-xl">

          <p className="uppercase tracking-[0.3em] text-blue-400 text-sm mb-5">
            Get Started
          </p>

          <h2 className="text-4xl md:text-6xl font-black max-w-4xl mx-auto leading-tight">
            Boost Your Productivity With AI Today
          </h2>

          <p className="text-gray-300 mt-8 max-w-2xl mx-auto text-lg">
            Join thousands of creators, freelancers, and teams using NovaFlow to work smarter every day.
          </p>

          <button className="mt-10 px-10 py-5 rounded-2xl bg-gradient-to-r from-blue-500 to-purple-600 font-semibold text-lg hover:scale-105 active:scale-95 transition duration-300">
            Start Free Trial
          </button>

        </div>

      </section> </Reveal>
  )
}

export default CTA