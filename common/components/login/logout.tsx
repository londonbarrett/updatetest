"use client"

import { Icon } from "@iconify/react"
import { Button } from "@ui/button"
import { Session } from "next-auth"
import { signOut } from "next-auth/react"
import Image from "next/image"
import { memo } from "react"

const Logout = memo(({ session }: { session: Session | null }) => (
  <>
    <Image
      src={session?.user?.image as string}
      alt="profile picture"
      height={50}
      width={50}
    />
    <p>Welcome, {session?.user?.name}!</p>
    <Button
      variant="destructive"
      onClick={() => signOut()}
    >
      <Icon icon="mdi:logout" />
      Sign Out
    </Button>
  </>

))

Logout.displayName = "components.login.logout"

export default Logout