"use client"

import { Button } from "@common/ui/button"
import { Icon } from "@iconify/react/dist/iconify.js"
import { signOut } from "next-auth/react"

export default function SignOutButton() {
  const handleSignOut = () => {
    signOut({ callbackUrl: "/games" })
  }

  return (
    <Button
      variant="outline"
      onClick={handleSignOut}
      className="cursor-pointer w-full"
    >
      <Icon icon="codicon:sign-out" />
      Sign Out
    </Button>
  )
}
