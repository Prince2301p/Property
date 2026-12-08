import mongoose from 'mongoose';

const otpSchema = new mongoose.Schema(
  {
    identifier: { type: String, required: true, index: true }, // phone or email
    code: { type: String, required: true },
    verified: { type: Boolean, default: false },
    expiresAt: { type: Date, required: true }
  },
  { timestamps: true }
);

otpSchema.index({ expiresAt: 1 }, { expireAfterSeconds: 0 });

export default mongoose.model('OtpVerification', otpSchema);
