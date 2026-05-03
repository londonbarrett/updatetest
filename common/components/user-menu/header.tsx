import { Icon } from "@iconify/react"
import { Avatar, AvatarFallback, AvatarImage } from "@ui/avatar"
import clsx from "clsx"
import { Crown } from "lucide-react"
import { useSession } from "next-auth/react"
import { memo } from "react"

const Header = memo(() => {
  const { data: session } = useSession()
  const isLogin = session?.user?.id

  return (
    <div
      className={clsx(
        "relative",
        "overflow-hidden rounded-t-xl",
        "bg-gradient-to-br from-amber-400 via-yellow-500 to-amber-600",
      )}
    >
      <div
        className={clsx(
          "relative px-6 py-4",
          "flex items-center space-x-4",
        )}
      >
        <div className="relative">
          <Avatar
            className={clsx(
              "h-14 w-14",
              "ring-3 ring-slate-900/20",
              "shadow-lg",
            )}
          >
            <AvatarImage
              src={session?.user?.image}
              alt="User"
            />
            <AvatarFallback
              className={clsx(
                "bg-slate-900 text-white",
                "font-bold text-lg",
              )}
            >
              <Icon
                className="text-foreground"
                icon="solar:user-bold"
                width={24}
                height={24}
              />
            </AvatarFallback>
          </Avatar>
          {session?.user?.emailVerified && (
            <div
              className={clsx(
                "absolute -top-1 -right-1 p-1",
                "rounded-full",
                "bg-slate-900",
              )}
            >
              <Crown className="h-3 w-3 text-amber-400" />
            </div>
          )}
        </div>
        <div className={clsx("flex-1 min-w-0")}>
          <p
            className={clsx(
              "text-lg font-bold truncate",
              "text-slate-900",
            )}
          >
            {isLogin ? session?.user?.name : "Guest User"}
          </p>
          <p className={clsx("text-sm truncate", "text-slate-800/80")}>
            {session?.user?.email}
          </p>
          {session?.user?.emailVerified && (
            <div className={clsx("mt-1", "flex items-center")}>
              <div
                className={clsx(
                  "h-2 w-2 mr-2",
                  "rounded-full",
                  "bg-emerald-600",
                )}
              />
              <span
                className={clsx(
                  "text-xs font-medium",
                  "text-slate-800/70",
                )}
              >
                Premium Member
              </span>
            </div>
          )}
        </div>
      </div>
    </div>
  )
})

Header.displayName = "components.user-menu.header"

export default Header
