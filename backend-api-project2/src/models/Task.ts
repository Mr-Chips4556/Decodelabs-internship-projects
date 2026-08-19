import mongoose, { Schema, Document } from 'mongoose';

// Interface for TypeScript
export interface ITask extends Document {
    title: string;
    completed: boolean;
    createdAt: Date;
    updatedAt: Date;
}

// Mongoose Schema
const TaskSchema = new Schema<ITask>(
    {
        title: {
            type: String,
            required: [true, 'Task title is required'],
            trim: true,
            minlength: [1, 'Task title cannot be empty'],
            maxlength: [500, 'Task title cannot exceed 500 characters']
        },
        completed: {
            type: Boolean,
            default: false
        }
    },
    {
        timestamps: true, // Automatically creates createdAt and updatedAt fields
        toJSON: {
            transform: (_doc, ret) => {
                // Transform _id to id for frontend compatibility
                (ret as any).id = ret._id.toString();
                delete (ret as any)._id;
                delete (ret as any).__v;
                return ret;
            }
        }
    }
);

// Create indexes for better query performance
TaskSchema.index({ createdAt: -1 });
TaskSchema.index({ completed: 1 });

export const Task = mongoose.model<ITask>('Task', TaskSchema);
