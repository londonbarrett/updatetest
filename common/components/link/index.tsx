import { buttonVariants } from "@ui/button"
import Link from "next/link"
import { memo, ReactNode } from "react"
import Preload from "./preload"

export type LinkProps = {
  children?: ReactNode
  className?: string
  href: string
  icon?: ReactNode
  size?: "default" | "sm" | "lg" | "icon" | null | undefined
  target?: "_blank" | "_self" | "_parent" | "_top" | undefined
  variant?:
  | "default"
  | "destructive"
  | "outline"
  | "secondary"
  | "ghost"
  | "link"
}

export default memo(
  ({
    children,
    className,
    href,
    icon,
    size = "default",
    target,
    variant = "default",
  }: LinkProps) => {
    return (
      <Link
        className={`${buttonVariants({ variant, size })} ${className}`}
        href={href}
        target={target}
      >
        <Preload>{icon}</Preload>
        {children}
      </Link>
    )
  },
)
