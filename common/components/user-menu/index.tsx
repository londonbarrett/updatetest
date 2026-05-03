"use client"

import { Icon } from "@iconify/react"
import { Avatar, AvatarFallback, AvatarImage } from "@ui/avatar"
import { Button } from "@ui/button"
import { Dialog, DialogTrigger } from "@ui/dialog"
import {
  DropdownMenu,
  DropdownMenuContent,
  DropdownMenuSeparator,
  DropdownMenuTrigger,
} from "@ui/dropdown-menu"
import clsx from "clsx"
import { useSession } from "next-auth/react"
import { memo, useState } from "react"
import Feedback from "../feedback"
import Header from "./header"
import Item from "./item"
import LoginItem from "./login-item"

const UserMenu = memo(() => {
  const [dialogOpen, setDialogOpen] = useState(false)
  const { data: session } = useSession()
  const isLogin = session?.user?.id
  return (
    <Dialog open={dialogOpen} onOpenChange={setDialogOpen}>
      <DropdownMenu>
        <DropdownMenuTrigger asChild>
          <Button
            variant="ghost"
            className={clsx(
              "relative h-12 w-12 p-0",
              "rounded-full",
              "focus:ring-amber-400",
              "transition-all duration-300 ease-out",
              "group",
            )}
          >
            <div
              className={clsx(
                "absolute inset-0 p-0.5",
                "rounded-full",
                "bg-gradient-to-br from-amber-400 via-yellow-500 to-orange-500",
                "group-hover:from-amber-300 group-hover:via-yellow-400 group-hover:to-orange-400",
                "transition-all duration-300 ease-out",
              )}
            >
              <div
                className={clsx(
                  "h-full w-full",
                  "flex items-center justify-center",
                  "rounded-full",
                  "bg-slate-900",
                  "transition-colors duration-300",
                )}
              >
                <Avatar className="h-10 w-10">
                  <AvatarImage
                    src={session?.user?.image}
                    alt="User"
                  />
                  <AvatarFallback className="bg-gradient-to-br from-blue-500 to-blue-700 text-white font-semibold">
                    <Icon
                      icon="solar:user-bold"
                      width={24}
                      height={24}
                    />
                  </AvatarFallback>
                </Avatar>
              </div>
            </div>
          </Button>
        </DropdownMenuTrigger>

        <DropdownMenuContent
          className={clsx(
            "w-72 mt-6 p-0",
            "rounded-xl shadow-2xl overflow-hidden",
            "bg-background",
            "border border-slate-700",
            "backdrop-blur-sm user-menu",
          )}
          align="end"
          sideOffset={8}
        >
          <Header />

          <Item
            icon="fluent:document-error-20-filled"
            label="Terms And Conditions"
            href="/terms"
          />

          <Item
            icon="entypo:info-with-circle"
            label="About"
            href="/about"
          />

          <DropdownMenuSeparator className={clsx("bg-slate-700 m-0")} />

          {isLogin && (
            <DialogTrigger className="w-full">
              <Item
                icon="mdi:feedback"
                label="Feedback"
              />
            </DialogTrigger>
          )}

          <DropdownMenuSeparator className={clsx("bg-slate-700 m-0")} />

          <LoginItem />
        </DropdownMenuContent>
      </DropdownMenu>
      <Feedback onSuccess={() => setDialogOpen(false)} />
    </Dialog>
  )
})

UserMenu.displayName = "components.user-menu"

export default UserMenu
