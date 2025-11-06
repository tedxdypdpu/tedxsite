// app/api/time/route.ts
import { NextResponse } from "next/server";

const targetDate = new Date('2025-09-07T18:00:00');
export async function GET() {
  const now = Date.now(); // server UTC
  const diff = targetDate.getTime() - now;

  if (diff <= 0) {
    return NextResponse.json({
      canReveal: true,
      remaining: 0,
      now:Date.now()
    });
  }

  return NextResponse.json({
    canReveal: false,
    remaining: diff, // ms remaining
    now:Date.now()
  });
}
