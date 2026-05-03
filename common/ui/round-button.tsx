import React from "react"
import { cn } from "@common/util/shadcn"

type RoundButtonProps = React.ButtonHTMLAttributes<HTMLButtonElement> & {
  icon: React.ReactNode
  "aria-label"?: string
  className?: string
}

const RoundButton: React.FC<RoundButtonProps> = ({
  icon,
  className,
  "aria-label": ariaLabel,
  ...rest
}) => {
  return (
    <button
      type="button"
      aria-label={ariaLabel}
      className={cn(
        "inline-flex items-center justify-center rounded-full p-2 bg-secondary text-secondary-foreground hover:bg-secondary/80 focus:outline-none focus:ring-2 focus:ring-secondary/50 transition-colors disabled:opacity-50 disabled:pointer-events-none",
        className
      )}
      {...rest}
    >
      {icon}
    </button>
  )
}

export default RoundButton