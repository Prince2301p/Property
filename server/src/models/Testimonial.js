import mongoose from 'mongoose';

const testimonialSchema = new mongoose.Schema(
  {
    name: { type: String, required: true, trim: true },
    role: { type: String, default: 'Homebuyer' },
    location: { type: String, default: 'Gandhinagar' },
    rating: { type: Number, min: 1, max: 5, default: 5 },
    comment: { type: String, required: true },
    propertyBought: { type: String, default: '' },
    featured: { type: Boolean, default: true }
  },
  { timestamps: true }
);

export default mongoose.model('Testimonial', testimonialSchema);
