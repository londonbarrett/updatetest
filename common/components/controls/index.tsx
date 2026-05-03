import Link from "@components/link"
import { useIsMobile } from "@hooks/use-mobile"
import { useAppSelector } from "@store/hooks"
import {
  getChartIndex,
  getTotalCharts,
} from "@store/selectors/game-session"
import clsx from "clsx"
import config from "@config/general"
import { LogOut } from "lucide-react"
import { useSession } from "next-auth/react"
import { FC, memo, useMemo } from "react"
import ActionButton from "./action-button"
import FeedbackButton from "./feedback-button"
import FullscreenButton from "./fullscreen-button"
import MobileMenu from "./mobile-menu"
import MuteButton from "./mute-button"
import { Progress } from "./progress"
import Score from "./score"
import UtcButton from "./utc-button"

export type ControlsProps = {
  onResume: VoidFunction
}

const Controls: FC<ControlsProps> = memo(({ onResume }) => {
  const { data: session } = useSession()
  const isLogin = session?.user?.id
  const { breakpoint } = useIsMobile()
  const currentChart = useAppSelector(getChartIndex)
  const totalCharts = useAppSelector(getTotalCharts)

  const exitButton = useMemo(
    () => (
      <Link
        href={`/games`}
        icon={<LogOut className="-scale-100" />}
        size={
          breakpoint === "xs" || breakpoint === "sm"
            ? "icon"
            : "default"
        }
        variant="destructive"
      >
        {breakpoint !== "xs" && breakpoint !== "sm" && "Exit"}
      </Link>
    ),
    [breakpoint],
  )

  return (
    <div
      className={clsx(
        "w-full p-2 sm:p-4",
        "relative",
        "flex items-center justify-between",
      )}
    >
      <Progress
        current={currentChart + 1}
        total={totalCharts}
      />
      <div
        className={clsx(
          "gap-2 md:gap-4",
          "flex justify-left",
          breakpoint === "xs" || breakpoint === "sm" ? "flex" : "flex-row-reverse",
        )}
      >
        {breakpoint === "xs" || breakpoint === "sm" ? (
          <MobileMenu />
        ) : (
          <>
            <UtcButton />
            <FullscreenButton />
            <MuteButton />
            {config.features.feedback && isLogin && <FeedbackButton />}
          </>
        )}
        {exitButton}
        <ActionButton
          className="flex sm:hidden"
          onResume={onResume}
        />
      </div>
      <div className={clsx("hidden justify-center sm:flex")}>
        <ActionButton onResume={onResume} />
      </div>
      <div className={clsx("gap-4", "flex justify-right")}>
        <Score />
      </div>
    </div>
  )
})

Controls.displayName = "Controls"

export default Controls
