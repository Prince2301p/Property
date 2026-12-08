import mongoose from 'mongoose';

const followUpNoteSchema = new mongoose.Schema(
  {
    note: { type: String, required: true },
    addedBy: { type: String, default: 'Admin' },
    createdAt: { type: Date, default: Date.now }
  },
  { _id: false }
);

const leadSchema = new mongoose.Schema(
  {
    name: { type: String, required: true, trim: true },
    phone: { type: String, required: true, trim: true },
    email: { type: String, trim: true, default: '' },
    source: {
      type: String,
      enum: ['Project Enquiry', 'Request Callback', 'Contact Form', 'Location Page', 'Compare Enquiry'],
      default: 'Project Enquiry'
    },
    propertyId: { type: mongoose.Schema.Types.ObjectId, ref: 'Property', default: null },
    propertyTitle: { type: String, default: '' },
    locationInterest: { type: String, default: '' },
    preferredConfig: { type: String, default: '' },
    budget: { type: String, default: '' },
    message: { type: String, default: '' },
    status: {
      type: String,
      enum: ['New', 'Contacted', 'Site Visit Scheduled', 'Negotiation', 'Closed Won', 'Lost'],
      default: 'New'
    },
    isPhoneVerified: { type: Boolean, default: false },
    followUpDate: { type: Date, default: null },
    followUpNotes: [followUpNoteSchema],
    assignedTo: { type: String, default: 'Vinayak Advisory Desk' }
  },
  { timestamps: true }
);

export default mongoose.model('Lead', leadSchema);
