import mongoose, { Document, Schema } from 'mongoose'

export interface IEnquiry extends Document {
  name: string
  email: string
  phone: string
  age: number
  workshopId: string
  status: 'pending' | 'contacted' | 'enrolled'
  createdAt: Date
}

const EnquirySchema = new Schema<IEnquiry>({
  name:       { type: String, required: true, trim: true, minlength: 2 },
  email:      { type: String, required: true, lowercase: true, trim: true },
  phone:      { type: String, required: true },
  age:        { type: Number, required: true, min: 8, max: 14 },
  workshopId: { type: String, default: 'ai-robotics-summer-2026' },
  status:     { type: String, enum: ['pending', 'contacted', 'enrolled'], default: 'pending' },
}, { timestamps: true })

export const Enquiry = mongoose.model<IEnquiry>('Enquiry', EnquirySchema)
