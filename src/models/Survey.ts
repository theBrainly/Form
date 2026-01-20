import mongoose, { Schema, Document, Model } from 'mongoose';

export interface ISurvey extends Document {
    name: string;
    email: string;
    phone: string;
    education: string;
    experience: string;
    courses: string[];
    goals: string;
    jobInterest: string;
    comments?: string;
    createdAt: Date;
}

const SurveySchema: Schema = new Schema({
    name: { type: String, required: true },
    email: { type: String, required: true },
    phone: { type: String, required: true },
    education: { type: String, required: true },
    experience: { type: String, required: true },
    courses: { type: [String], required: true },
    goals: { type: String, required: true },
    jobInterest: { type: String, required: true },
    comments: { type: String },
}, {
    timestamps: true,
});

// Prevent overwrite model error
const Survey: Model<ISurvey> = mongoose.models.Survey || mongoose.model<ISurvey>('Survey', SurveySchema);

export default Survey;
