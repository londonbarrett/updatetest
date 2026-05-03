import About from "@components/about"
import Navigation from "@components/navigation"

export default async function AboutPage() {
  return (
    <Navigation>
      <div className="flex items-center justify-center mt-6">
        <div className="bg-slate-800 rounded-lg shadow-2xl max-w-2xl mx-4 p-8 border border-slate-700 space-y-8">
          <div className="text-center">
            <h1 className="text-3xl font-bold text-white mb-2 flex items-center justify-center gap-3">
              Wellcome To Games Of Trades
            </h1>
            <p className="text-slate-300">
              The ultimate trading game!
            </p>
          </div>
          <About />
        </div>
      </div>
    </Navigation>
  )
}
