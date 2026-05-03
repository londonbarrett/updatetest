"use client"

import { Icon } from "@iconify/react"
import { Button } from "@ui/button"
import { signIn } from "next-auth/react"
import { memo } from "react"

const GoogleButton = memo(() => (
  <Button
    className="w-full"
    onClick={() => signIn("google")}
    variant="outline"
  >
    <Icon icon="mdi:google" />
    Log in with Google
  </Button>
))

GoogleButton.displayName = "components.google-button"

export default GoogleButton