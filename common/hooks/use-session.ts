import { useSession as useNextSession } from "next-auth/react"
import generalConfig from "@common/config/general"

const useSession = () => {
  const { data: session } = useNextSession()
  const isAdmin = () => {
    return generalConfig.adminEmails.includes(session?.user?.email)
  }
  return { isAdmin, ...session }
}

export default useSession
