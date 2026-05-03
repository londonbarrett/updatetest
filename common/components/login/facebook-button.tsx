"use client"

import { Icon } from "@iconify/react"
import { Button } from "@ui/button"
import { signIn } from "next-auth/react"
import { memo } from "react"

const FacebookButton = memo(() => (
  <Button
    className="w-full"
    onClick={() => signIn("facebook")}
    variant="outline"
  >
    <Icon icon="mdi:facebook" />
    Log in with Facebook
  </Button>
))

FacebookButton.displayName = "components.facebook-button"

export default FacebookButton