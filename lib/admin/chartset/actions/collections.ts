"use server"

import db from "drizzle/db"
import { collections } from "drizzle/schema"
import { Collection } from "@types"

export const getCollections = async (): Promise<Collection[]> => {
  const result = await db
    .select({
      id: collections.id,
      title: collections.title,
      tier: collections.tier,
    })
    .from(collections)
    .orderBy(collections.title)

  return result
}
