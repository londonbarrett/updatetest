import { DropdownMenuItem } from "@ui/dropdown-menu"
import clsx from "clsx"
import { Icon } from "@iconify/react/dist/iconify.js"
import { signOut, useSession } from "next-auth/react"
import { redirect } from "next/navigation"
import { memo, useCallback } from "react"

const LoginItem = memo(() => {
  const { data: session } = useSession()

  const isLogin = session?.user?.id

  const clickHandler = useCallback(() => {
    if (isLogin) {
      signOut({ callbackUrl: "/" })
    } else {
      redirect("/login")
    }
  }, [isLogin])

  return (
    <DropdownMenuItem
      className={clsx(
        "flex gap-4 m-3 p-3",
        "cursor-pointer",
      )}
      onClick={clickHandler}
      variant={isLogin ? "destructive" : "gold"}
    >
      {isLogin ? (
        <>
          <Icon icon="codicon:sign-out" />
          <span className="font-medium">Sign out</span>
        </>
      ) : (
        <>
          <Icon icon="solar:login-3-bold" />
          <span className="font-medium">Sign in</span>
        </>
      )}
    </DropdownMenuItem>
  )
})

LoginItem.displayName = "components.user-menu.login-item"

export default LoginItem
