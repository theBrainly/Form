'use server';

import connectDB from '@/lib/db';
import Survey from '@/models/Survey';
import { z } from 'zod';

const surveySchema = z.object({
    name: z.string().min(1, 'Name is required'),
    email: z.string().email('Invalid email'),
    phone: z.string().regex(/^\d{10}$/, 'Phone number must be exactly 10 digits'),
    education: z.string().min(1, 'Education level is required'),
    experience: z.string().min(1, 'Experience is required'),
    courses: z.array(z.string()).min(1, 'Please select at least one course'),
    goals: z.string().min(1, 'Goals are required'),
    jobInterest: z.string().min(1, 'Job interest is required'),
    comments: z.string().optional(),
});

export async function submitSurvey(prevState: unknown, formData: FormData) {
    const rawData = {
        name: formData.get('name') as string,
        email: formData.get('email') as string,
        phone: formData.get('phone') as string,
        education: formData.get('education') as string,
        experience: formData.get('experience') as string,
        courses: formData.getAll('courses') as string[],
        goals: formData.get('goals') as string,
        jobInterest: formData.get('jobInterest') as string,
        comments: formData.get('comments') as string || '',
    };

    console.log('Form Submitted to MongoDB');

    const validatedFields = surveySchema.safeParse(rawData);

    if (!validatedFields.success) {
        const errors = validatedFields.error.flatten().fieldErrors;
        // Construct a single string message or return structure to handle multiple errors
        const firstError = Object.values(errors).flat()[0];
        return { success: false, message: firstError || 'Invalid submission data.' };
    }

    const data = validatedFields.data;

    try {
        await connectDB();

        // Check for duplicate phone number
        const existingSurvey = await Survey.findOne({ phone: data.phone });
        if (existingSurvey) {
            return { success: false, message: 'This phone number has already been registered.' };
        }

        await Survey.create(data);

        return { success: true, message: 'Thank you! Your response has been submitted successfully.' };
    } catch (error) {
        console.error('Error saving survey:', error);
        return { success: false, message: 'Failed to save submission. Please try again.' };
    }
}
