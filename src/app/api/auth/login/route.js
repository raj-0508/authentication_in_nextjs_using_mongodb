import dbConnect from "@/lib/dbConnect";
import User from "@/models/user";
import bcrypt from "bcryptjs";
import jwt from "jsonwebtoken";
import cookie from "cookie";

export const runtime = "nodejs";
export const dynamic = "force-dynamic";

export async function POST(req) {
  try {
    const { email, password } = await req.json();
    if (!email || !password) {
      return new Response(
        JSON.stringify({ message: "email and password are required" }),
        { status: 400, headers: { "Content-Type": "application/json" } }
      );
    }
    await dbConnect();

    const user = await User.findOne({ email: String(email).toLowerCase() });
    if (!user)
      return new Response(JSON.stringify({ message: "Invalid credentials" }), {
        status: 401,
        headers: { "Content-Type": "application/json" },
      });

    const valid = await bcrypt.compare(password, user.password);
    if (!valid)
      return new Response(JSON.stringify({ message: "Invalid credentials" }), {
        status: 401,
      });

    if (!process.env.JWT_SECRET) throw new Error("JWT secret missing");
    const token = jwt.sign({ userId: user._id }, process.env.JWT_SECRET, {
      expiresIn: "7d",
    });

    return new Response(JSON.stringify({ message: "Logged in" }), {
      status: 200,
      headers: {
        "Content-Type": "application/json",
        "Cache-Control": "no-store",
        "Set-Cookie": cookie.serialize("token", token, {
          httpOnly: true,
          secure: process.env.NODE_ENV === "production",
          sameSite: "lax",
          path: "/",
          maxAge: 60 * 60 * 24 * 7,
        }),
      },
    });
  } catch (err) {
    console.error("/api/auth/login error:", err);
    return new Response(
      JSON.stringify({ message: "Server error", error: err.message }),
      { status: 500, headers: { "Content-Type": "application/json" } }
    );
  }
}
