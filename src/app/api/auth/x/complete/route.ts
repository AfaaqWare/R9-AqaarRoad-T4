
import { NextRequest, NextResponse } from "next/server";

export async function POST(request: NextRequest) {
  const token = request.cookies.get("x_firebase_token")?.value;

  if (!token) {
    return NextResponse.json(
      { error: "Authentication token not found" },
      { status: 401 }
    );
  }

  const response = NextResponse.json(
    { token },
    {
      headers: {
        "Cache-Control": "no-store",
      },
    }
  );

  response.cookies.set("x_firebase_token", "", {
    httpOnly: true,
    secure: process.env.NODE_ENV === "production",
    sameSite: "lax",
    path: "/api/auth/x",
    maxAge: 0,
  });

  return response;
}
