import generalConfig from "@common/config/general"

export const isAdmin = (email: string) => {
  return generalConfig.adminEmails.includes(email)
}

export const isLoggedIn = (email: string) => {
  return !!email
}
