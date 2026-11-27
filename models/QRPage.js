import mongoose from 'mongoose';
const QRPageSchema = new mongoose.Schema({
  bookSlug: { type: String, required: true, trim: true, lowercase: true },
  pageSlug: { type: String, required: true, trim: true, lowercase: true },
  pageNumber: { type: Number }, topic: { type: String, default: '' },
  videoUrl: { type: String, default: '' }, active: { type: Boolean, default: true },
  scanCount: { type: Number, default: 0 }
}, { timestamps: true });
QRPageSchema.index({ bookSlug: 1, pageSlug: 1 }, { unique: true });
export default mongoose.models.QRPage || mongoose.model('QRPage', QRPageSchema);
