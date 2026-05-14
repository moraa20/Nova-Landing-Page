function DashboardPreview() {
  return (

    <section className="px-8 py-24">

      <div className="text-center mb-16">

        <p className="uppercase tracking-[0.3em] text-purple-400 text-sm mb-4">
          Dashboard
        </p>

        <h2 className="text-4xl md:text-5xl font-bold">
          Powerful Productivity Insights
        </h2>

      </div>

      <div className="max-w-6xl mx-auto bg-white/5 border border-white/10 rounded-[40px] p-8 backdrop-blur-xl shadow-2xl">

        <div className="grid grid-cols-1 md:grid-cols-3 gap-8">

          {/* Card 1 */}
          <div className="bg-[#131A2A] rounded-3xl p-8 border border-white/5">

            <h3 className="text-xl font-semibold mb-5">
              Tasks Completed
            </h3>

            <p className="text-5xl font-black text-blue-400">
              84%
            </p>

            <div className="w-full h-3 bg-white/10 rounded-full mt-6 overflow-hidden">

              <div className="w-[84%] h-full bg-gradient-to-r from-blue-500 to-purple-600 rounded-full"></div>

            </div>

          </div>

          {/* Card 2 */}
          <div className="bg-[#131A2A] rounded-3xl p-8 border border-white/5">

            <h3 className="text-xl font-semibold mb-6">
              AI Automation
            </h3>

            <div className="space-y-5">

              <div className="flex justify-between">
                <span className="text-gray-400">Emails</span>
                <span>92%</span>
              </div>

              <div className="flex justify-between">
                <span className="text-gray-400">Scheduling</span>
                <span>78%</span>
              </div>

              <div className="flex justify-between">
                <span className="text-gray-400">Reports</span>
                <span>96%</span>
              </div>

            </div>

          </div>

          {/* Card 3 */}
          <div className="bg-[#131A2A] rounded-3xl p-8 border border-white/5">

            <h3 className="text-xl font-semibold mb-5">
              Focus Time
            </h3>

            <p className="text-5xl font-black text-purple-400">
              6.4h
            </p>

            <p className="text-gray-400 mt-5 leading-relaxed">
              Average focused work sessions powered by NovaFlow AI insights.
            </p>

          </div>

        </div>

      </div>

    </section>
  )
}

export default DashboardPreview