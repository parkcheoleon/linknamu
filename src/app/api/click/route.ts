import { NextResponse } from "next/server";
import { getMongoClient } from "@/lib/mongodb";
import { profile } from "@/data/profile";

const validIds = new Set(profile.links.map((l) => l.id));

export async function POST(req: Request) {
  let linkId: unknown;
  try {
    ({ linkId } = await req.json());
  } catch {
    return NextResponse.json({ error: "invalid body" }, { status: 400 });
  }

  if (typeof linkId !== "string" || !validIds.has(linkId)) {
    return NextResponse.json({ error: "unknown link" }, { status: 400 });
  }

  const clientPromise = getMongoClient();
  if (!clientPromise) {
    // DB 설정 전에도 페이지는 정상 동작하도록 조용히 넘어갑니다.
    return NextResponse.json({ ok: true, stored: false });
  }

  try {
    const client = await clientPromise;
    await client
      .db(process.env.MONGODB_DB || "linknamu")
      .collection("clicks")
      .updateOne(
        { linkId },
        { $inc: { count: 1 }, $set: { updatedAt: new Date() } },
        { upsert: true },
      );
    return NextResponse.json({ ok: true, stored: true });
  } catch (err) {
    console.error("click save failed", err);
    return NextResponse.json({ error: "db error" }, { status: 500 });
  }
}
