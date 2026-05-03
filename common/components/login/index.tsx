import LogoSmall from "@common/components/icons/logo-small"
import { Session } from "next-auth"
import FacebookButton from "./facebook-button"
import GoogleButton from "./google-button"
import Logout from "./logout"

const Login = ({
  session,
  callbackUrl,
}: {
  session: Session | null
  callbackUrl: string
}) => (
  <div className="flex min-h-screen flex-col items-center justify-center">
    <div className="flex flex-col text-center gap-4">
      <div className="flex flex-col gap-4 items-center">
        <LogoSmall />
        {session?.user ? (
          <Logout session={session} />
        ) : (
          <>
            <h1>Wellcome!</h1>
            {callbackUrl && (
              <p className="text-sm text-muted-foreground mb-2">
                Please log in to continue to your destination
              </p>
            )}
            <GoogleButton />
            <FacebookButton />
          </>
        )}
      </div>
    </div>
  </div>
)

Login.displayName = "components.login"

export default Login
