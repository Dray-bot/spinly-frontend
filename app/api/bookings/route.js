import { NextResponse } from "next/server";

export async function POST(req) {
  try {
    const booking = await req.json();

    // Send booking to Express backend
    const response = await fetch("http://localhost:5000/api/bookings", {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify(booking),
    });

    const data = await response.json();

    if (!response.ok) {
      return NextResponse.json({ error: data.error || "Failed to save booking" }, { status: response.status });
    }

    return NextResponse.json({ message: "Booking submitted successfully" }, { status: 201 });
  } catch (err) {
    console.error(err);
    return NextResponse.json({ error: "Internal server error" }, { status: 500 });
  }
}
