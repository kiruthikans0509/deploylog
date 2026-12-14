import mongoose from 'mongoose';

const deploymentSchema = new mongoose.Schema(
  {
    service: { type: String, required: true, trim: true, maxlength: 60 },
    version: { type: String, required: true, trim: true, maxlength: 30 },
    environment: { type: String, required: true, enum: ['dev', 'staging', 'production'] },
    status: { type: String, enum: ['success', 'failed', 'rolled_back'], default: 'success' },
  },
  { timestamps: true }
);

export default mongoose.model('Deployment', deploymentSchema);
