
import { motion } from "framer-motion"
import Reveal from "./Reveal"
function Features() {

  const features = [
    {
      title: "AI Task Assistant",
      desc: "Automatically organize tasks and prioritize your workflow using smart AI suggestions."
    },

    {
      title: "Smart Scheduling",
      desc: "Optimize your calendar and plan productive work sessions effortlessly."
    },

    {
      title: "Focus Analytics",
      desc: "Track focus time, productivity trends, and performance insights in real time."
    },

    {
      title: "Workflow Automation",
      desc: "Automate repetitive work and save hours every week."
    },

    {
      title: "Team Collaboration",
      desc: "Manage projects, assign tasks, and collaborate with your team seamlessly."
    },

    {
      title: "Cloud Sync",
      desc: "Access your productivity dashboard anywhere across all devices."
    }
  ]

  return (
    <Reveal>
      <section id="features" className="px-8 py-24 max-w-7xl mx-auto">

        <div className="text-center mb-16">

          <p className="uppercase tracking-[0.3em] text-blue-400 text-sm mb-4">
            Features
          </p>

          <h2 className="text-4xl md:text-5xl font-bold">
            Everything You Need To Stay Productive
          </h2>

        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">

          {features.map((feature, index) => (

            <motion.div
              key={index}
              initial={{ opacity: 0, y: 50 }}
              whileInView={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.6, delay: index * 0.1 }}
              viewport={{ once: true }}
              className="bg-white/5 border border-white/10 rounded-3xl p-8 backdrop-blur-xl hover:scale-105 hover: -translate-y-2 transition duration-300"
            >

              <div className="w-14 h-14 rounded-2xl bg-gradient-to-r from-blue-500 to-purple-600 mb-6"></div>

              <h3 className="text-2xl font-semibold mb-4">
                {feature.title}
              </h3>

              <p className="text-gray-400 leading-relaxed">
                {feature.desc}
              </p>

            </motion.div>

          ))}

        </div>

      </section></Reveal>
  )
}

export default Features