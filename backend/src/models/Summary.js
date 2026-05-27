import mongoose from 'mongoose';

const summarySchema = new mongoose.Schema(
  {
    user: { type: mongoose.Schema.Types.ObjectId, ref: 'User', required: true },
    title: { type: String, required: true, trim: true },
    sourceText: { type: String, required: true },
    sourceType: { type: String, enum: ['file', 'url', 'text'], required: true },
    sourceUrl: { type: String, default: '' },
    fileName: { type: String, default: '' },
    shortSummary: { type: String, default: '' },
    detailedSummary: { type: String, default: '' },
    bulletSummary: { type: String, default: '' },
  },
  { timestamps: true }
);

export default mongoose.models.Summary || mongoose.model('Summary', summarySchema);
