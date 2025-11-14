// src/models/Discussion.ts
import mongoose, { Schema, Document, Types } from 'mongoose';

export interface IOperation {
  type: 'add' | 'subtract' | 'multiply' | 'divide';
    _id?: string; // or mongoose.Types.ObjectId

  rightOperand: number;
  result: number;
  userId: Types.ObjectId;
  username: string;
  createdAt: Date;
  children: IOperation[];
}

export interface IDiscussion extends Document {
  startingNumber: number;
  userId: Types.ObjectId;
  username: string;
  operations: IOperation[];
  createdAt: Date;
  updatedAt: Date;
}

// Define operationSchema
const operationSchema = new Schema<IOperation>({
  type: {
    type: String,
    enum: ['add', 'subtract', 'multiply', 'divide'],
    required: true
  },
  rightOperand: { type: Number, required: true },
  result: { type: Number, required: true },
  userId: { type: Schema.Types.ObjectId, ref: 'User', required: true },
  username: { type: String, required: true },
  createdAt: { type: Date, default: Date.now },
  // Recursive children
  children: [{ type: Schema.Types.Mixed, default: [] }]
}, { _id: true });

// Optional: add recursive reference if you want stricter typing
operationSchema.add({ children: [operationSchema] });

// Define discussionSchema
const discussionSchema = new Schema<IDiscussion>({
  startingNumber: { type: Number, required: true },
  userId: { type: Schema.Types.ObjectId, ref: 'User', required: true },
  username: { type: String, required: true },
  operations: [operationSchema],
  createdAt: { type: Date, default: Date.now },
  updatedAt: { type: Date, default: Date.now }
});

// ✅ Export default for ESM
const Discussion = mongoose.model<IDiscussion>('Discussion', discussionSchema);
export default Discussion;
