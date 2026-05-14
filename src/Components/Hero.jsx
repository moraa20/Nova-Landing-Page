import { motion } from "framer-motion"
function Hero() {
    return (
        <motion.section
            initial={{ opacity: 0, y: 80 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 1 }}

            className="flex flex-col items-center justify-center text-center px-6 py-28">

            <p className="uppercase tracking-[0.3em] text-sm text-blue-400 mb-5">
                AI Productivity Platform
            </p>

            <h1 className="text-5xl md:text-7xl font-black max-w-5xl leading-tight">
                Work Smarter With
                <span className="bg-gradient-to-r from-blue-400 to-purple-500 bg-clip-text text-transparent">
                    {" "}AI Powered Productivity
                </span>
            </h1>

            <p className="mt-8 text-lg text-gray-400 max-w-2xl">
                NovaFlow helps creators, students, and teams manage tasks,
                automate workflows, and stay focused using intelligent AI tools.
            </p>

            <div className="flex gap-5 mt-10">
                <button className="px-8 py-4 rounded-2xl bg-gradient-to-r from-blue-500 to-purple-600 hover:scale-105 active:scale-95 transition duration-300">
                    Start Free Trial
                </button>

                <button className="px-8 py-4 rounded-2xl border border-white/20 hover:scale-105 active:scale-95 transition duration-300">
                    Watch Demo
                </button>
            </div>

        </motion.section>
    )
}

export default Hero