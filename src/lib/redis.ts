import { Redis } from "@upstash/redis";

export type TrackEvent = {
  ts: number;
  kind: string;
  question: string;
  answer: string;
};

export const EVENTS_KEY = "jbiy:events";

export function getRedis() {
  const url =
    process.env.KV_REST_API_URL || process.env.UPSTASH_REDIS_REST_URL;
  const token =
    process.env.KV_REST_API_TOKEN || process.env.UPSTASH_REDIS_REST_TOKEN;
  if (!url || !token) return null;
  return new Redis({ url, token });
}
