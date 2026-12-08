import mongoose from 'mongoose';

const configurationSchema = new mongoose.Schema(
  {
    type: { type: String, required: true },
    carpetArea: { type: String, default: '' },
    superBuiltUpArea: { type: String, default: '' },
    price: { type: String, required: true },
    priceNumeric: { type: Number, default: 0 },
    floorPlanImage: { type: String, default: '' }
  },
  { _id: false }
);

const floorPlanSchema = new mongoose.Schema(
  {
    title: { type: String, required: true },
    image: { type: String, required: true },
    area: { type: String, default: '' },
    price: { type: String, default: '' }
  },
  { _id: false }
);

const propertySchema = new mongoose.Schema(
  {
    title: { type: String, required: true, trim: true },
    slug: { type: String, required: true, unique: true, lowercase: true, trim: true },
    category: {
      type: String,
      enum: ['Residential', 'Commercial', 'Plot'],
      default: 'Residential'
    },
    propertyType: {
      type: String,
      default: 'Apartment'
    },
    locationName: { type: String, required: true },
    locationSlug: { type: String, required: true, lowercase: true },
    address: { type: String, required: true },
    priceMin: { type: Number, required: true }, // in INR Lakhs for easy range filtering
    priceMax: { type: Number, required: true },
    priceDisplay: { type: String, required: true },
    pricePerSqFt: { type: String, default: '' },
    bhkOptions: [{ type: String }], // e.g., ["2 BHK", "3 BHK"]
    areaDisplay: { type: String, default: '' },
    status: {
      type: String,
      enum: ['Ready to Move', 'Under Construction', 'New Launch'],
      default: 'Under Construction'
    },
    featured: { type: Boolean, default: false },
    isLatest: { type: Boolean, default: true },
    zeroBrokerage: { type: Boolean, default: true },
    reraNumber: { type: String, default: '' },
    possessionDate: { type: String, default: '' },
    developer: {
      name: { type: String, required: true },
      experience: { type: String, default: '15+ Years' },
      completedProjects: { type: Number, default: 10 },
      description: { type: String, default: '' }
    },
    totalTowers: { type: String, default: '' },
    totalUnits: { type: String, default: '' },
    landArea: { type: String, default: '' },
    overview: { type: String, required: true },
    highlights: [{ type: String }],
    configurations: [configurationSchema],
    amenities: [{ type: String }],
    gallery: [{ type: String }],
    floorPlans: [floorPlanSchema],
    lat: { type: Number, default: 23.1925 },
    lng: { type: Number, default: 72.642 },
    nearbyPlaces: [
      {
        name: String,
        distance: String,
        category: String
      }
    ],
    metaTitle: { type: String, default: '' },
    metaDescription: { type: String, default: '' },
    views: { type: Number, default: 0 }
  },
  { timestamps: true }
);

propertySchema.index({ title: 'text', locationName: 'text', address: 'text', 'developer.name': 'text' });

export default mongoose.model('Property', propertySchema);
