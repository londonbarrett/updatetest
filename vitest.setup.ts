import { config } from "dotenv"
import { resolve } from "path"

// Load environment variables from .env file with explicit path
config({ path: resolve(process.cwd(), ".env") })

// Ensure DATABASE_URL is available
if (!process.env.DATABASE_URL) {
  console.warn("DATABASE_URL not found in environment variables")
}
