import { model, Schema } from 'mongoose';

// Create an interface representing a course document
interface ICourse {
    image: string;
    title: string;
    description: string;
    slug: string;
}

// Create a Schema corresponding to the ICourse interface
const courseSchema = new Schema<ICourse>({
    image: { type: String, required: true },
    title: { type: String, required: true },
    description: { type: String, required: true },
    slug: { type: String, required: true, unique: true },
}, {
    timestamps: true, // Auto add createdAt và updatedAt
});


// Create a Model
const Course = model<ICourse>('Course', courseSchema);

export { Course, ICourse };