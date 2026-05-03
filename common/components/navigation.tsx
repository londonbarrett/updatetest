import UserMenu from "@components/user-menu"
import clsx from "clsx"
import Link from "next/link"
import { memo, ReactNode } from "react"
import LogoSmall from "./icons/logo-small"

export type NavigationProps = {
  children: ReactNode
}

const Navigation = memo(({ children }: NavigationProps) => (
  <section className="flex flex-col p-8 w-dvw h-full">
    <div className="flex flex-col gap-8 mt-20">
      {children}
    </div>
    <div className="fixed top-0 left-0 right-0">
      <div
        className={clsx(
          "flex",
          "p-4",
          "bg-background/80 backdrop-blur-md border-b-1 border-slate-600",
          "justify-between items-center",
        )}
      >
        <Link href="/">
          <LogoSmall />
        </Link>
        <UserMenu />
      </div>
    </div>
  </section>
))

Navigation.displayName = "components.navigation"

export default Navigation
