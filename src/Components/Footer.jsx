function Footer() {
  return (

    <footer className="border-t border-white/10 px-8 py-10 mt-10">

      <div className="max-w-7xl mx-auto flex flex-col md:flex-row justify-between gap-10">

        <div>

          <h2 className="text-3xl font-black bg-gradient-to-r from-blue-400 to-purple-500 bg-clip-text text-transparent">
            NovaFlow
          </h2>

          <p className="text-gray-400 mt-4 max-w-sm">
            AI powered productivity tools for modern creators and teams.
          </p>

        </div>

        <div className="flex gap-10">

          <div>
            <h3 className="font-semibold mb-4">Product</h3>

            <div className="space-y-2 text-gray-400">
              <p>Features</p>
              <p>Pricing</p>
              <p>Analytics</p>
            </div>
          </div>

          <div>
            <h3 className="font-semibold mb-4">Company</h3>

            <div className="space-y-2 text-gray-400">
              <p>About</p>
              <p>Careers</p>
              <p>Contact</p>
            </div>
          </div>

        </div>

      </div>

    </footer>
  )
}

export default Footer