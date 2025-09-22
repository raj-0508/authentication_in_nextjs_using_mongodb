import mongoose from 'mongoose';

const UserSchema = new mongoose.Schema({
  name: { type: String, required: true, trim: true },
  email: { type: String, required: true, unique: true, lowercase: true, trim: true },
  password: { type: String, required: true },
  dob: { type: Date },
  mobile: { type: String },
  image: { url: String, public_id: String }
}, { timestamps: true });

export default mongoose.models.User || mongoose.model('User', UserSchema);
