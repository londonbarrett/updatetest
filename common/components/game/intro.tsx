import LogoSmall from "@components/icons/logo-small"
import { memo } from "react"

const Intro = memo(() => {
  return (
    <div className="flex items-center justify-center min-h-screen h-full w-full">
      <div className="flex flex-col items-center justify-center gap-4">
        <LogoSmall spinning />
      </div>
    </div>
  )
})

Intro.displayName = "components.intro"

export default Intro
