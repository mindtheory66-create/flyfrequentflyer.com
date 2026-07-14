import { NextResponse } from "next/server";

export async function POST(request: Request) {
  try {
    const body = await request.json();
    const { email } = body;

    if (!email || typeof email !== "string" || !email.includes("@")) {
      return NextResponse.json({ message: "Valid email is required" }, { status: 400 });
    }

    // Placeholder: integrate with ConvertKit/Mailchimp here
    // const result = await addToEmailList(email);

    return NextResponse.json(
      {
        message: "Thanks for subscribing! Check your inbox for a confirmation.",
        email,
      },
      { status: 200 }
    );
  } catch {
    return NextResponse.json({ message: "Invalid request" }, { status: 400 });
  }
}
