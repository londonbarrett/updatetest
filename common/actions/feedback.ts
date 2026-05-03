"use server"

import { auth } from "@auth/config"
import { z } from "zod"

const feedbackSchema = z.object({
  subject: z.string().min(3, {
    message: "Subject must be at least 3 characters.",
  }),
  message: z.string().min(15, {
    message: "Message must be at least 15 characters.",
  }),
})

export async function sendFeedback(
  data: z.infer<typeof feedbackSchema>,
) {
  try {
    // Get the current user session
    const session = await auth()

    if (!session?.user?.email) {
      return {
        success: false,
        message: "You must be logged in to send feedback.",
      }
    }

    // Validate the data
    const validatedData = feedbackSchema.parse(data)

    // Create the full message with user email
    const fullMessage = `From: ${session.user.email}\n\n${validatedData.message}`

    // Here you would integrate with your email service
    // For now, we'll log the data and return success
    console.log("Sending feedback email:", {
      to: "contact@gamesoftrades.com",
      subject: validatedData.subject,
      message: fullMessage,
      userEmail: session.user.email,
    })

    // TODO: Replace with actual email service integration
    // Example with a service like Resend, SendGrid, or Nodemailer:
    // await sendEmail({
    //   to: "contact@gamesoftrades.com",
    //   subject: `Feedback: ${validatedData.subject}`,
    //   text: fullMessage,
    //   html: `<p><strong>From:</strong> ${session.user.email}</p><p>${validatedData.message}</p>`,
    // })

    return {
      success: true,
      message: "Feedback sent successfully!",
    }
  } catch (error) {
    console.error("Error sending feedback:", error)
    return {
      success: false,
      message: "Failed to send feedback. Please try again.",
    }
  }
}
