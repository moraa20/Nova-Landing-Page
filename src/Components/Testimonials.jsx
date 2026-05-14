import Reveal from "./Reveal"
function Testimonials() {

  const testimonials = [
    {
      name: "Sarah Johnson",
      role: "UI Designer",
      text: "NovaFlow completely transformed how I manage projects and deadlines."
    },

    {
      name: "Michael Lee",
      role: "Startup Founder",
      text: "The AI automation tools save our team hours every single week."
    },

    {
      name: "David Kim",
      role: "Freelancer",
      text: "The clean interface and productivity insights are absolutely incredible."
    }
  ]

  return (
    <Reveal>

      <section id="testimonials" className="px-8 py-24 max-w-7xl mx-auto">

        <div className="text-center mb-16">

          <p className="uppercase tracking-[0.3em] text-purple-400 text-sm mb-4">
            Testimonials
          </p>

          <h2 className="text-4xl md:text-5xl font-bold">
            Loved By Thousands Of Users
          </h2>

        </div>

        <div className="grid grid-cols-1 md:grid-cols-3 gap-8">

          {testimonials.map((item, index) => (

            <div
              key={index}
              className="bg-white/5 border border-white/10 rounded-3xl p-8 backdrop-blur-xl"
            >

              <div className="flex gap-1 mb-6">
                ⭐⭐⭐⭐⭐
              </div>

              <p className="text-gray-300 leading-relaxed mb-8">
                {item.text}
              </p>

              <div>

                <h3 className="font-semibold text-xl">
                  {item.name}
                </h3>

                <p className="text-gray-400">
                  {item.role}
                </p>

              </div>

            </div>

          ))}

        </div>

      </section> </Reveal>
  )
}

export default Testimonials