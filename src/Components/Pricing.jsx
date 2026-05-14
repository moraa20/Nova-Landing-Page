import { motion } from "framer-motion"
import Reveal from "./Reveal"
function Pricing() {

    const plans = [
        {
            name: "Starter",
            price: "$0",
            desc: "Perfect for individuals getting started.",
            features: [
                "Basic AI tools",
                "Task management",
                "1 workspace",
                "Limited analytics"
            ]
        },

        {
            name: "Pro",
            price: "$29",
            desc: "Best for creators and professionals.",
            features: [
                "Advanced AI assistant",
                "Unlimited tasks",
                "Focus analytics",
                "Workflow automation"
            ],
            popular: true
        },

        {
            name: "Enterprise",
            price: "$99",
            desc: "Powerful tools for growing teams.",
            features: [
                "Team collaboration",
                "Admin dashboard",
                "Advanced reports",
                "Priority support"
            ]
        }
    ]

    return (
        <Reveal>

            <section id="pricing" className="px-8 py-24 max-w-7xl mx-auto">

                <div className="text-center mb-16">

                    <p className="uppercase tracking-[0.3em] text-blue-400 text-sm mb-4">
                        Pricing
                    </p>

                    <h2 className="text-4xl md:text-5xl font-bold">
                        Simple Pricing For Everyone
                    </h2>

                </div>

                <div className="grid grid-cols-1 md:grid-cols-3 gap-8">

                    {plans.map((plan, index) => (

                        <motion.div
                            key={index}
                            initial={{ opacity: 0, scale: 0.9 }}
                            whileInView={{ opacity: 1, scale: 1 }}
                            transition={{ duration: 0.5, delay: index * 0.2 }}
                            viewport={{ once: true }}
                            className={`rounded-3xl p-8 border backdrop-blur-xl transition duration-300 hover:scale-105
            ${plan.popular
                                    ? "bg-gradient-to-b from-blue-500/20 to-purple-500/20 border-blue-500"
                                    : "bg-white/5 border-white/10"
                                }`}
                        >

                            {plan.popular && (
                                <div className="mb-6 inline-block px-4 py-2 rounded-full bg-blue-500 text-sm font-semibold">
                                    Most Popular
                                </div>
                            )}

                            <h3 className="text-3xl font-bold mb-4">
                                {plan.name}
                            </h3>

                            <p className="text-5xl font-black mb-6">
                                {plan.price}
                                <span className="text-lg text-gray-400">/mo</span>
                            </p>

                            <p className="text-gray-400 mb-8">
                                {plan.desc}
                            </p>

                            <div className="space-y-4 mb-10">

                                {plan.features.map((feature, i) => (
                                    <div key={i} className="flex items-center gap-3">

                                        <div className="w-3 h-3 rounded-full bg-blue-400"></div>

                                        <p>{feature}</p>

                                    </div>
                                ))}

                            </div>

                            <button className="w-full py-4 rounded-2xl bg-gradient-to-r from-blue-500 to-purple-600 font-semibold hover:scale-105 active:scale-95 transition duration-300">
                                Choose Plan
                            </button>

                        </motion.div>

                    ))}

                </div>

            </section> </Reveal>
    )
}

export default Pricing