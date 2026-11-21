import "server-only";
import { MongoClient } from "mongodb";
import type { WeddingSide } from "./wedding";

export type WishRecord = {
  _id: string;
  name: string;
  message: string;
  side: WeddingSide;
  createdAt: Date;
  updatedAt?: Date;
};

export type RsvpRecord = {
  _id: string;
  name: string;
  attending: boolean;
  guestCount: number;
  side: WeddingSide;
  travelWithParty: boolean;
  pickupLocation: string | null;
  createdAt: Date;
};

type RateRecord = { _id: string; count: number; expiresAt: Date };
const globalMongo = globalThis as typeof globalThis & {
  weddingMongo?: Promise<MongoClient>;
  weddingIndexes?: Promise<unknown>;
};

export class ServiceError extends Error {
  constructor(
    public status: number,
    message: string,
  ) {
    super(message);
  }
}

export async function database() {
  const uri = process.env.MONGODB_URI?.trim();
  if (!uri)
    throw new ServiceError(
      503,
      "Hệ thống lưu lời chúc và xác nhận tham dự hiện chưa mở. Bạn vui lòng quay lại sau nhé.",
    );
  if (!globalMongo.weddingMongo) {
    const client = new MongoClient(uri, {
      maxPoolSize: 5,
      serverSelectionTimeoutMS: 5000,
      connectTimeoutMS: 5000,
    });
    globalMongo.weddingMongo = client.connect().catch((error) => {
      globalMongo.weddingMongo = undefined;
      throw error;
    });
  }
  const client = await globalMongo.weddingMongo;
  const db = client.db(process.env.MONGODB_DB || "wedding");
  if (!globalMongo.weddingIndexes) {
    globalMongo.weddingIndexes = Promise.all([
      db.collection("wishes").createIndex({ createdAt: -1, _id: -1 }),
      db.collection("rsvps").createIndex({ side: 1, createdAt: -1 }),
      db
        .collection("wishRateLimits")
        .createIndex({ expiresAt: 1 }, { expireAfterSeconds: 0 }),
    ]).catch((error) => {
      globalMongo.weddingIndexes = undefined;
      throw error;
    });
  }
  await globalMongo.weddingIndexes;
  return {
    wishes: db.collection<WishRecord>("wishes"),
    rsvps: db.collection<RsvpRecord>("rsvps"),
    rateLimits: db.collection<RateRecord>("wishRateLimits"),
  };
}
