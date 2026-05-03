import db from "../../drizzle/db"
import { users, collections, chartsets } from "../../drizzle/schema"
import { eq } from "drizzle-orm"

// Add environment check
if (!process.env.DATABASE_URL) {
  throw new Error(
    "DATABASE_URL environment variable is required for tests",
  )
}

// Shared test data IDs
export const TEST_USER_ID = "00000000-0000-0000-0000-000000000001"
export const TEST_COLLECTION_ID = "00000000-0000-0000-0000-000000000002"
export const TEST_CHARTSET_ID = "00000000-0000-0000-0000-000000000003"

// Test user data
export const TEST_USER = {
  id: TEST_USER_ID,
  name: "Test User",
  email: "test@example.com",
}

// Test collection data
export const TEST_COLLECTION = {
  id: TEST_COLLECTION_ID,
  title: "Test Collection",
  tier: "basic",
}

// Test chartset data
export const TEST_CHARTSET = {
  id: TEST_CHARTSET_ID,
  difficulty: "EASY" as const,
  type: "test",
  charts: [],
  title: "Test Chartset",
  totalCharts: 2,
  enabled: true,
  collectionId: TEST_COLLECTION_ID,
  symbols: ["AAPL", "GOOG"],
  intervals: ["1D", "1H"],
  category: "test-category",
  createdAt: new Date().toISOString(),
}

// Setup function to create test data
export async function setupTestData() {
  // Create test user
  await db.insert(users).values(TEST_USER).onConflictDoNothing()

  // Create test collection
  await db
    .insert(collections)
    .values(TEST_COLLECTION)
    .onConflictDoNothing()

  // Create test chartset
  await db.insert(chartsets).values(TEST_CHARTSET).onConflictDoNothing()
}

// Cleanup function to remove test data
export async function cleanupTestData() {
  await db.delete(chartsets).where(eq(chartsets.id, TEST_CHARTSET_ID))
  await db
    .delete(collections)
    .where(eq(collections.id, TEST_COLLECTION_ID))
  await db.delete(users).where(eq(users.id, TEST_USER_ID))
}

// Helper function to get or create test user
export async function getOrCreateTestUser() {
  const existingUser = await db
    .select()
    .from(users)
    .where(eq(users.id, TEST_USER_ID))
  if (existingUser.length === 0) {
    await db.insert(users).values(TEST_USER)
  }
  return TEST_USER
}

// Helper function to get or create test chartset
export async function getOrCreateTestChartset() {
  const existingChartset = await db
    .select()
    .from(chartsets)
    .where(eq(chartsets.id, TEST_CHARTSET_ID))
  if (existingChartset.length === 0) {
    // Ensure collection exists first
    await db
      .insert(collections)
      .values(TEST_COLLECTION)
      .onConflictDoNothing()
    await db.insert(chartsets).values(TEST_CHARTSET)
  }
  return TEST_CHARTSET
}
