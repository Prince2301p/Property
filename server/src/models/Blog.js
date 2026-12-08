import mongoose from 'mongoose';

const blogSchema = new mongoose.Schema(
  {
    title: { type: String, required: true, trim: true },
    slug: { type: String, required: true, unique: true, lowercase: true, trim: true },
    category: { type: String, default: 'Market Insights' },
    excerpt: { type: String, required: true },
    content: { type: String, required: true },
    coverImage: { type: String, default: '' },
    author: { type: String, default: 'Property Research Team' },
    readTime: { type: String, default: '5 min read' },
    tags: [{ type: String }],
    published: { type: Boolean, default: true },
    metaTitle: { type: String, default: '' },
    metaDescription: { type: String, default: '' },
    views: { type: Number, default: 0 }
  },
  { timestamps: true }
);

export default mongoose.model('Blog', blogSchema);
