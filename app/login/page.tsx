import { auth } from "@auth/config"
import Login from "@components/login"

export default async function LoginPage({
  searchParams,
}: {
  searchParams: Promise<{ callbackUrl?: string }>
}) {
  const session = await auth()
  const { callbackUrl } = await searchParams

  return (
    <Login session={session} callbackUrl={callbackUrl ?? ""} />
  )
}
