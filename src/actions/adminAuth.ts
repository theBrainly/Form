'use server';

import { cookies } from 'next/headers';
import { redirect } from 'next/navigation';
import bcrypt from 'bcryptjs';
import connectDB from '@/lib/db';
import Admin from '@/models/Admin';
import { z } from 'zod';
import { signAccessToken, signRefreshToken } from '@/lib/auth';

const loginSchema = z.object({
    email: z.string().email('Invalid email address'),
    password: z.string().min(1, 'Password is required'),
});

const signupSchema = z.object({
    username: z.string().min(3, 'Username must be at least 3 characters'),
    email: z.string().email('Invalid email address'),
    password: z.string().min(6, 'Password must be at least 6 characters'),
    rePass: z.string(),
}).refine((data) => data.password === data.rePass, {
    message: "Passwords don't match",
    path: ["rePass"],
});

export async function loginAdmin(prevState: unknown, formData: FormData) {
    // Design uses 'your_name' and 'your_pass' ... updating to 'email'
    const rawData = {
        email: formData.get('email') as string,
        password: formData.get('your_pass') as string,
    };

    const validatedFields = loginSchema.safeParse(rawData);

    if (!validatedFields.success) {
        return { success: false, message: validatedFields.error.flatten().fieldErrors.email?.[0] || validatedFields.error.flatten().fieldErrors.password?.[0] || 'Invalid input' };
    }

    const { email, password } = validatedFields.data;

    try {
        await connectDB();
        const admin = await Admin.findOne({ email });

        if (!admin) {
            return { success: false, message: 'Invalid credentials' };
        }

        const isMatch = await bcrypt.compare(password, admin.password!);
        if (!isMatch) {
            return { success: false, message: 'Invalid credentials' };
        }

        // Generate Tokens
        // For mongoDB, _id is an object, convert to string
        const userId = admin._id.toString();
        const accessToken = await signAccessToken({ sub: userId, username: admin.username });
        const refreshToken = await signRefreshToken({ sub: userId, username: admin.username });

        // Set cookies
        const cookieStore = await cookies();

        cookieStore.set('accessToken', accessToken, {
            httpOnly: true,
            secure: process.env.NODE_ENV === 'production',
            maxAge: 60 * 15, // 15 mins
            path: '/',
        });

        cookieStore.set('refreshToken', refreshToken, {
            httpOnly: true,
            secure: process.env.NODE_ENV === 'production',
            maxAge: 60 * 60 * 24 * 7, // 7 days
            path: '/',
        });

        // Remove old simple session if exists
        cookieStore.delete('admin_session');

    } catch (error) {
        console.error('Login error:', error);
        return { success: false, message: 'Something went wrong. Please try again.' };
    }

    redirect('/admin/dashboard');
}

export async function signupAdmin(prevState: unknown, formData: FormData) {
    const rawData = {
        email: formData.get('email') as string,
        // Map 'name' from the form to 'username'
        username: formData.get('name') as string,
        password: formData.get('pass') as string, // Design uses 'pass'
        rePass: formData.get('re_pass') as string,
    };

    const validatedFields = signupSchema.safeParse(rawData);

    if (!validatedFields.success) {
        // Return the first error message found
        const errors = validatedFields.error.flatten().fieldErrors;
        const firstError = Object.values(errors).flat()[0] || 'Invalid input';
        return { success: false, message: firstError };
    }

    const { username, email, password } = validatedFields.data;

    try {
        await connectDB();

        const existingAdmin = await Admin.findOne({
            $or: [{ username }, { email }]
        });

        if (existingAdmin) {
            return { success: false, message: 'Username or Email already taken' };
        }

        const hashedPassword = await bcrypt.hash(password, 10);

        const newAdmin = await Admin.create({
            username,
            name: username, // using username as name for now
            email,
            password: hashedPassword
        });

        // Auto login: Generate tokens
        const userId = newAdmin._id.toString();
        const accessToken = await signAccessToken({ sub: userId, username: newAdmin.username });
        const refreshToken = await signRefreshToken({ sub: userId, username: newAdmin.username });

        // Set cookies
        const cookieStore = await cookies();

        cookieStore.set('accessToken', accessToken, {
            httpOnly: true,
            secure: process.env.NODE_ENV === 'production',
            maxAge: 60 * 15, // 15 mins
            path: '/',
        });

        cookieStore.set('refreshToken', refreshToken, {
            httpOnly: true,
            secure: process.env.NODE_ENV === 'production',
            maxAge: 60 * 60 * 24 * 7, // 7 days
            path: '/',
        });

        return { success: true, message: 'Registration successful.' };

    } catch (error) {
        console.error("Signup error", error);
        return { success: false, message: 'Registration failed.' };
    }
}

export async function logoutAdmin() {
    const cookieStore = await cookies();
    cookieStore.delete('accessToken');
    cookieStore.delete('refreshToken');
    cookieStore.delete('admin_session');
    redirect('/admin/login');
}
