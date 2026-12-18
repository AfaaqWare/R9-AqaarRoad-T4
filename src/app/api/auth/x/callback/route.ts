
import { NextRequest, NextResponse } from "next/server";
import { adminAuth } from "@/lib/firebase/admin";

export async function GET(request: NextRequest) {
  const { searchParams } = new URL(request.url);

  const code = searchParams.get("code");
  const returnedState = searchParams.get("state");
  const error = searchParams.get("error");

  const savedState = request.cookies.get("x_oauth_state")?.value;
  const codeVerifier = request.cookies.get("x_code_verifier")?.value;

  const redirectUri = process.env.X_REDIRECT_URI!;
  const clientId = process.env.X_CLIENT_ID!;
  const clientSecret = process.env.X_CLIENT_SECRET!;

  const fail = () =>
    NextResponse.redirect(new URL("/?authError=x_failed", request.url));

  if (error || !code || !returnedState || !savedState || !codeVerifier) {
    return fail();
  }

  if (returnedState !== savedState) {
    return fail();
  }

  try {
    // Exchange authorization code for access token
    const credentials = Buffer.from(
      `${encodeURIComponent(clientId)}:${encodeURIComponent(clientSecret)}`
    ).toString("base64");

    const tokenResponse = await fetch(
      "https://api.x.com/2/oauth2/token",
      {
        method: "POST",
        headers: {
          Authorization: `Basic ${credentials}`,
          "Content-Type": "application/x-www-form-urlencoded",
        },
        body: new URLSearchParams({
          code,
          grant_type: "authorization_code",
          redirect_uri: redirectUri,
          code_verifier: codeVerifier,
        }),
        cache: "no-store",
      }
    );

    if (!tokenResponse.ok) {
      console.error("X token exchange failed:", tokenResponse.status);
      return fail();
    }

    const tokenData = await tokenResponse.json();

    // Get authenticated X user
    const userResponse = await fetch(
      "https://api.x.com/2/users/me?user.fields=profile_image_url,name,username",
      {
        headers: {
          Authorization: `Bearer ${tokenData.access_token}`,
        },
        cache: "no-store",
      }
    );

    if (!userResponse.ok) {
      console.error("X user request failed:", userResponse.status);
      return fail();
    }

    const { data: xUser } = await userResponse.json();

    if (!xUser?.id) {
      return fail();
    }

    // Create Firebase custom token
    const firebaseToken = await adminAuth.createCustomToken(
      `x_${xUser.id}`,
      {
        provider: "x",
        xUsername: xUser.username,
        xName: xUser.name,
      }
    );

    const response = NextResponse.redirect(
new URL("/x/complete", request.url)    );

    response.cookies.set("x_firebase_token", firebaseToken, {
      httpOnly: true,
      secure: process.env.NODE_ENV === "production",
      sameSite: "lax",
      path: "/api/auth/x",
      maxAge: 60,
    });

    response.cookies.delete("x_oauth_state");
    response.cookies.delete("x_code_verifier");

    return response;
  } catch (error) {
    console.error("X authentication failed:", error);
    return fail();
  }
}
