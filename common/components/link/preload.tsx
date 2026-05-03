import { Loader } from "lucide-react"
import { useLinkStatus } from "next/link"
import { ReactNode } from "react"

export default ({ children }: { children: ReactNode }) => {
  const { pending } = useLinkStatus()
  return pending ? (
    <Loader className="animate-spin" />
  ) : (
    children
  )
}
