import { buttonVariants } from "@common/ui/button"
import { Icon } from "@iconify/react/dist/iconify.js"
import Link from "next/link"
import { memo } from "react"

type AboutProps = {
  onStart?: () => void
}

const About = memo(({ onStart }: AboutProps) => {
  return (
    <>
      <article>

        <h3 className="text-lg font-semibold mb-3 text-white">
          What is Games Of Trades?
        </h3>

        <p className="text-slate-300 leading-relaxed">
          Games of Trades is an innovative trading simulation platform
          designed to sharpen your skills through realistic market
          scenarios. We combine education with hands-on practice in a
          risk-free arena, so you can learn, experiment, and refine your
          edge without burning capital.
        </p>
      </article>



      <div>
        <h3 className="text-lg font-semibold mb-3 text-white">
          Key Features
        </h3>
        <ul className="text-slate-300 space-y-2">
          <li className="flex items-center gap-2">
            ⚔️ A training ground with real market scenarios.
          </li>
          <li className="flex items-center gap-2">
            ⚡️ Instant shareable results. No waiting, no delays.
          </li>
          <li className="flex items-center gap-2">
            🛡️ Risk-free practice that feels like the real thing.
          </li>
          <li className="flex items-center gap-2">
            📊 Performance analytics & tracking to measure your growth.
          </li>
          <li className="flex items-center gap-2">
            🎯 Focus on risk management and strategy execution.
          </li>
        </ul>
      </div>

      <div>
        <h3 className="text-lg font-semibold mb-3 text-white">
          How You Benefit
        </h3>
        <ul className="text-slate-300 space-y-2">
          <li className="flex items-center gap-2">
            💪 Sharpen Your Edge – train with realistic charts and build repeatable strategies.
          </li>
          <li className="flex items-center gap-2">
            🎓 Master Risk Management – practice protecting your capital until it becomes second nature.
          </li>
          <li className="flex items-center gap-2">
            💯 Boost Confidence – make decisions under pressure without fear of losses.
          </li>
          <li className="flex items-center gap-2">
            📈 Track Progress – see measurable growth and identify what truly works for you.
          </li>
          <li className="flex items-center gap-2">
            🚀 Level Up Faster – turn mistakes into lessons without paying tuition to the market.
          </li>
        </ul>
      </div>

      <div className="flex justify-center">
        {onStart ? (
          <button
            className={`${buttonVariants({ variant: "default", size: "lg" })} cursor-pointer`}
            onClick={onStart}
          >
            Let's Start!
          </button>
        ) : (
          <Link
            className={`${buttonVariants({ variant: "default", size: "lg" })} cursor-pointer`}
            href="/games"
          >
            Let's Start!
          </Link>
        )}
      </div>

      <div className="flex items-center justify-between pt-6 border-t border-slate-600">
        <div className="flex items-center gap-4 text-sm text-slate-400">
          <span className="flex items-center gap-1">
            <Icon
              icon="mdi:heart"
              className="h-4 w-4 text-red-500"
            />
            Made with love
          </span>
        </div>
        <div className="text-sm text-slate-400">
          by
          <Link
            className={buttonVariants({
              variant: "link",
              size: "default",
              className: "px-1!",
            })}
            href="https://www.linkedin.com/in/londonbarrett"
            target="_blank"
          >
            Andrés Londoño
          </Link>
        </div>
      </div>

    </>
  )
})

About.displayName = "components.about"

export default About
