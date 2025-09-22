import dbConnect from "@/lib/dbConnect";
import User from "@/models/user";
import cloudinary from "@/utils/cloudinary";
import bcrypt from "bcryptjs";
import { Readable } from "node:stream";

export const runtime = "nodejs";
export const dynamic = "force-dynamic";

export async function POST(req) {
  try {
    const form = await req.formData();
    const name = form.get("name");
    const email = form.get("email");
    const password = form.get("password");
    const dob = form.get("dob");
    const mobile = form.get("mobile");
    const imageFile = form.get("image");

    if (!name || !email || !password) {
      return new Response(JSON.stringify({ message: "name, email and password are required" }), { status: 400, headers: { "Content-Type": "application/json" } });
    }

    await dbConnect();

    const exists = await User.findOne({ email });
    if (exists) {
      return new Response(JSON.stringify({ message: "Email already registered" }), { status: 400, headers: { "Content-Type": "application/json" } });
    }

    let imageObj = {};
    if (imageFile && typeof imageFile === "object" && imageFile.size > 0 && process.env.CLOUDINARY_CLOUD_NAME) {
      const arrayBuffer = await imageFile.arrayBuffer();
      const buffer = Buffer.from(arrayBuffer);
      const stream = Readable.from(buffer);
      const upload = await new Promise((resolve, reject) => {
        const uploader = cloudinary.uploader.upload_stream(
          {
            folder: "users",
            transformation: [{ width: 256, height: 256, crop: "fill", gravity: "auto" }],
          },
          (err, result) => (err ? reject(err) : resolve(result))
        );
        stream.pipe(uploader);
      });
      imageObj = { url: upload.secure_url, public_id: upload.public_id };
    }

    const hashed = await bcrypt.hash(password, 10);
    const user = await User.create({ name, email: String(email).toLowerCase(), password: hashed, dob, mobile, image: imageObj });

    return new Response(JSON.stringify({ message: "User created", user: { id: user._id, name: user.name, email: user.email } }), { status: 201, headers: { "Content-Type": "application/json" } });
  } catch (err) {
    console.error("/api/auth/register error:", err);
    return new Response(JSON.stringify({ message: "Server error", error: err.message }), { status: 500, headers: { "Content-Type": "application/json" } });
  }
}
