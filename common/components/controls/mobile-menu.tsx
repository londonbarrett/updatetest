import { Button } from "@ui/button"
import {
  DropdownMenu,
  DropdownMenuContent,
  DropdownMenuItem,
  DropdownMenuSeparator,
  DropdownMenuTrigger
} from "@ui/dropdown-menu"
import config from "@common/config/general"
import { MoreHorizontal } from "lucide-react"
import { useSession } from "next-auth/react"
import { memo } from "react"
import FeedbackButton from "./feedback-button"
import FullscreenButton from "./fullscreen-button"
import MuteButton from "./mute-button"
import UtcMenu from "./utc-menu"

const MobileMenu = memo(() => {
  const { data: session } = useSession()
  const isLogin = session?.user?.id
  return (
    <DropdownMenu>
      <DropdownMenuTrigger asChild>
        <Button
          variant="outline"
          size="icon"
        >
          <MoreHorizontal className="h-4 w-4" />
        </Button>
      </DropdownMenuTrigger>
      <DropdownMenuContent
        className="bg-slate-900 border-gray-600 w-56 p-2 mobile-controls overflow-hidden"
        align="start"
        sideOffset={16}
      >
        <div className="flex flex-col gap-1">
          <DropdownMenuItem asChild>
            <FullscreenButton showLabel />
          </DropdownMenuItem>
          <DropdownMenuItem asChild>
            <MuteButton showLabel />
          </DropdownMenuItem>
          {config.features.feedback && isLogin && (
            <DropdownMenuItem asChild>
              <FeedbackButton showLabel />
            </DropdownMenuItem>
          )}
          <DropdownMenuSeparator className="m-1" />
          <UtcMenu />
        </div>
      </DropdownMenuContent>
    </DropdownMenu>
  )
})

MobileMenu.displayName = "components.controls.mobile-menu"

export default MobileMenu
