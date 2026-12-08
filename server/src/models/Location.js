import mongoose from 'mongoose';

const locationSchema = new mongoose.Schema(
  {
    name: { type: String, required: true, trim: true },
    slug: { type: String, required: true, unique: true, lowercase: true, trim: true },
    tagline: { type: String, default: '' },
    description: { type: String, required: true },
    avgPricePerSqFt: { type: String, default: '' },
    growthRate: { type: String, default: '' },
    image: { type: String, default: '' },
    highlights: [{ type: String }],
    nearbyLandmarks: [{ name: String, distance: String }],
    lat: { type: Number, default: 23.2156 },
    lng: { type: Number, default: 72.6369 },
    featured: { type: Boolean, default: true },
    metaTitle: { type: String, default: '' },
    metaDescription: { type: String, default: '' }
  },
  { timestamps: true }
);

export default mongoose.model('Location', locationSchema);
