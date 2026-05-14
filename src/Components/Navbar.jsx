import { useState } from "react"

function Navbar() {
    const [open, setOpen] = useState(false)

    return (
        <header className="flex items-center justify-between px-6 md:px-8 py-6 border-b border-white/10 relative">

            {/* Logo */}
            <h1 className="text-2xl font-bold bg-gradient-to-r from-blue-400 to-purple-500 bg-clip-text text-transparent">
                NovaFlow
            </h1>

            {/* Desktop Links */}
            <nav className="hidden md:flex gap-8 text-gray-300">
                <a href="#features" className="hover:text-white">Features</a>
                <a href="#pricing" className="hover:text-white">Pricing</a>
                <a href="#testimonials" className="hover:text-white">Reviews</a>
            </nav>

            {/* Button */}
            <button className="hidden md:block px-5 py-2 rounded-full bg-gradient-to-r from-blue-500 to-purple-600 hover:scale-105 active:scale-95 transition duration-300"
                onClick={() => {
                    document.getElementById("pricing")?.scrollIntoView({ behavior: "smooth" })
                }}
            >
                Get Started
            </button>

            {/* Mobile Menu Button */}
            <button
                className="md:hidden text-3xl transition duration-300 hover:scale-110 active:scale-90"
                onClick={() => setOpen(!open)}
            >
                ☰
            </button>

            {/* Mobile Menu */}
            {open && (
                <div className="absolute top-full left-0 w-full bg-[#0B0F19]/95 backdrop-blur-xl border-b border-white/10 p-6 flex flex-col gap-5 md:hidden animate-fade-in">

                    <a
                        href="#features"
                        onClick={() => setOpen(false)}
                        className="text-gray-300 hover:text-white transition duration-300 hover:translate-x-2"
                    >
                        Features
                    </a>

                    <a
                        href="#pricing"
                        onClick={() => setOpen(false)}
                        className="text-gray-300 hover:text-white transition duration-300 hover:translate-x-2"
                    >
                        Pricing
                    </a>

                    <a
                        href="#testimonials"
                        onClick={() => setOpen(false)}
                        className="text-gray-300 hover:text-white transition duration-300 hover:translate-x-2"
                    >
                        Reviews
                    </a>

                    <button
                        className="mt-4 px-5 py-3 rounded-full bg-gradient-to-r from-blue-500 to-purple-600 font-semibold transition duration-300 hover:scale-105 active:scale-95 hover:shadow-lg"
                        onClick={() => {
                            setOpen(false)

                            const el = document.getElementById("pricing")
                            if (el) {
                                el.scrollIntoView({ behavior: "smooth" })
                            } else {
                                console.log("Pricing section not found")
                            }
                        }}
                    >
                        Get Started
                    </button>

                </div>
            )}

        </header>
    )
}

export default Navbar