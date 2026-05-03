import { Icon } from "@iconify/react"
import { DropdownMenuItem } from "@ui/dropdown-menu"
import clsx from "clsx"
import Link from "next/link"
import { memo } from "react"

type ItemProps = {
  icon: string
  label: string
  href?: string
  onClick?: VoidFunction
}

const Item = memo(({ icon, label, href, onClick }: ItemProps) => {
  const baseClasses = clsx(
    "flex gap-4 m-3 p-3",
    "text-foreground",
    "hover:bg-gradient-to-r hover:from-slate-800 hover:to-slate-700 hover:text-white",
    "cursor-pointer",
  )

  if (href) {
    return (
      <Link href={href}>
        <DropdownMenuItem className={baseClasses}>
          <Icon icon={icon} />
          <span className="font-medium">{label}</span>
        </DropdownMenuItem>
      </Link>
    )
  }

  return (
    <DropdownMenuItem
      className={baseClasses}
      onClick={onClick}
    >
      <Icon icon={icon} />
      <span className="font-medium">{label}</span>
    </DropdownMenuItem>
  )
})

Item.displayName = "components.user-menu.item"

export default Item
