import { Button } from "@common/ui/button"
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@common/ui/card"
import SignOutButton from "./sign-out-button"
import Link from "next/link"

export default function AccessDeniedPage() {
  return (
    <div className="min-h-screen flex items-center justify-center bg-background p-4">
      <Card className="w-full max-w-md">
        <CardHeader className="text-center">
          <CardTitle className="text-2xl font-bold text-destructive">
            Access Denied
          </CardTitle>
          <CardDescription>
            You don't have permission to access the admin area.
          </CardDescription>
        </CardHeader>
        <CardContent className="space-y-4">
          <p className="text-sm text-muted-foreground text-center">
            Only authorized administrators can access this section.
            If you believe this is an error, please contact the system administrator.
          </p>
          <div className="flex flex-col gap-2">
            <Button asChild className="cursor-pointer">
              <Link href="/games">
                Go to Games
              </Link>
            </Button>
            <SignOutButton />
          </div>
        </CardContent>
      </Card>
    </div>
  )
}
