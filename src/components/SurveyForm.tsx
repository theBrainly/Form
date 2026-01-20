'use client';

import React, { useState, useActionState } from 'react';
import { submitSurvey } from '@/actions/submitSurvey';
import ProgressBar from './ProgressBar';

const initialState = {
    name: '',
    email: '',
    phone: '',
    education: '',
    experience: '',
    courses: [] as string[],
    goals: '',
    jobInterest: '',
    comments: ''
};

export default function SurveyForm() {
    const [formData, setFormData] = useState(initialState);
    const [errors, setErrors] = useState<Record<string, string>>({});

    // Server action state
    const [formState, formAction, isPending] = useActionState(submitSurvey, null);
    const filledCount = [
        formData.name,
        formData.email,
        formData.phone,
        formData.education,
        formData.experience,
        formData.goals,
        formData.jobInterest
    ].filter(val => val.trim()).length + (formData.courses.length > 0 ? 1 : 0);

    // Total fields count matches the previous logic: name, email, phone, education, experience, courses, goals, jobInterest
    const totalFields = 8;
    const progress = (filledCount / totalFields) * 100;

    const handleChange = (e: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement | HTMLSelectElement>) => {
        const { name, value, type } = e.target;

        if (type === 'checkbox') {
            const checked = (e.target as HTMLInputElement).checked;
            setFormData(prev => {
                const currentCourses = prev.courses;
                if (checked) {
                    return { ...prev, courses: [...currentCourses, value] };
                } else {
                    return { ...prev, courses: currentCourses.filter(c => c !== value) };
                }
            });
        } else {
            setFormData(prev => ({ ...prev, [name]: value }));
        }

        // Clear error when user types
        if (errors[name]) {
            setErrors(prev => ({ ...prev, [name]: '' }));
        }
    };

    const clientAction = (payload: FormData) => {
        // Client-side validation before submitting
        const newErrors: Record<string, string> = {};

        if (!formData.name.trim()) newErrors.name = 'Name is required';
        if (!formData.email.trim()) newErrors.email = 'Email is required';
        else if (!formData.email.includes('@')) newErrors.email = 'Please enter a valid email';
        if (!formData.phone.trim()) {
            newErrors.phone = 'Phone number is required';
        } else if (!/^\d{10}$/.test(formData.phone.trim())) {
            newErrors.phone = 'Please enter a valid 10-digit phone number';
        }
        if (!formData.education) newErrors.education = 'Please select education level';
        if (!formData.experience) newErrors.experience = 'Please select your experience level';
        if (formData.courses.length === 0) newErrors.courses = 'Please select at least one course';
        if (!formData.goals.trim()) newErrors.goals = 'Please tell us your learning goals';
        if (!formData.jobInterest) newErrors.jobInterest = 'Please select your job interest';

        if (Object.keys(newErrors).length > 0) {
            setErrors(newErrors);
            return;
        }

        formAction(payload);
    };

    if (formState?.success) {
        return (
            <div className="success-message show" style={{ display: 'block' }}>
                {formState.message}
                <button
                    onClick={() => window.location.reload()}
                    style={{ marginTop: '15px', display: 'block', width: '100%' }}
                    className="btn-submit"
                >
                    Submit Another Response
                </button>
            </div>
        );
    }

    return (
        <>
            <ProgressBar progress={progress} />

            <form action={clientAction}>
                {/* Personal Information */}
                <div className="form-group">
                    <label htmlFor="name">Full Name <span className="required">*</span></label>
                    <input
                        type="text"
                        id="name"
                        name="name"
                        placeholder="Enter your full name"
                        value={formData.name}
                        onChange={handleChange}
                        className={errors.name ? 'error' : ''}
                    />
                    {errors.name && <span className="error-text">{errors.name}</span>}
                </div>

                <div className="form-group">
                    <label htmlFor="email">Email Address <span className="required">*</span></label>
                    <input
                        type="email"
                        id="email"
                        name="email"
                        placeholder="your.email@example.com"
                        value={formData.email}
                        onChange={handleChange}
                        className={errors.email ? 'error' : ''}
                    />
                    {errors.email && <span className="error-text">{errors.email}</span>}
                </div>

                <div className="form-group">
                    <label htmlFor="phone">Phone Number <span className="required">*</span></label>
                    <input
                        type="tel"
                        id="phone"
                        name="phone"
                        placeholder="9876543210"
                        value={formData.phone}
                        onChange={handleChange}
                        className={errors.phone ? 'error' : ''}
                    />
                    {errors.phone && <span className="error-text">{errors.phone}</span>}
                </div>

                {/* Background */}
                <div className="form-group">
                    <label htmlFor="education">Education Level <span className="required">*</span></label>
                    <select
                        id="education"
                        name="education"
                        value={formData.education}
                        onChange={handleChange}
                        className={errors.education ? 'error' : ''}
                    >
                        <option value="">-- Select --</option>
                        <option value="10th">Class 10</option>
                        <option value="12th">Class 12</option>
                        <option value="diploma">Diploma</option>
                        <option value="graduate">Graduate</option>
                        <option value="other">Other</option>
                    </select>
                    {errors.education && <span className="error-text">{errors.education}</span>}
                </div>

                <div className="form-group">
                    <label>Previous Computer Experience <span className="required">*</span></label>
                    <div className="radio-group">
                        {['no', 'beginner', 'intermediate', 'advanced'].map((val) => (
                            <div className="radio-item" key={val}>
                                <input
                                    type="radio"
                                    id={`exp-${val}`}
                                    name="experience"
                                    value={val}
                                    checked={formData.experience === val}
                                    onChange={handleChange}
                                />
                                <label htmlFor={`exp-${val}`}>
                                    {val === 'no' && 'No experience'}
                                    {val === 'beginner' && 'Beginner (basic knowledge)'}
                                    {val === 'intermediate' && 'Intermediate (some experience)'}
                                    {val === 'advanced' && 'Advanced (significant experience)'}
                                </label>
                            </div>
                        ))}
                    </div>
                    {errors.experience && <span className="error-text">{errors.experience}</span>}
                </div>

                {/* Interests */}
                <div className="form-group">
                    <label>Which courses interest you? <span className="required">*</span></label>
                    <div className="checkbox-group">
                        {[
                            { val: 'tally', label: 'Tally' },
                            { val: 'data-entry', label: 'Data Entry' },
                            { val: 'basic-computer', label: 'Basic Computer' },
                            { val: 'excel', label: 'Excel' },
                            { val: 'advance-computer', label: 'Advance Computer' },
                            { val: 'other', label: 'Other' }
                        ].map(({ val, label }) => (
                            <div className="checkbox-item" key={val}>
                                <input
                                    type="checkbox"
                                    id={`course-${val}`}
                                    name="courses"
                                    value={val}
                                    checked={formData.courses.includes(val)}
                                    onChange={handleChange}
                                />
                                <label htmlFor={`course-${val}`}>{label}</label>
                            </div>
                        ))}
                    </div>
                    {errors.courses && <span className="error-text">{errors.courses}</span>}
                </div>

                <div className="form-group">
                    <label htmlFor="goals">What are your learning goals? <span className="required">*</span></label>
                    <textarea
                        id="goals"
                        name="goals"
                        placeholder="Tell us about your learning objectives..."
                        value={formData.goals}
                        onChange={handleChange}
                        className={errors.goals ? 'error' : ''}
                    />
                    {errors.goals && <span className="error-text">{errors.goals}</span>}
                </div>

                <div className="form-group">
                    <label>Are you interested in job placement after course completion? <span className="required">*</span></label>
                    <div className="radio-group">
                        {[
                            { val: 'yes', label: 'Yes - Interested' },
                            { val: 'maybe', label: 'Maybe - Undecided' },
                            { val: 'no', label: 'No - Not Interested' }
                        ].map(({ val, label }) => (
                            <div className="radio-item" key={val}>
                                <input
                                    type="radio"
                                    id={`job-${val}`}
                                    name="jobInterest"
                                    value={val}
                                    checked={formData.jobInterest === val}
                                    onChange={handleChange}
                                />
                                <label htmlFor={`job-${val}`}>{label}</label>
                            </div>
                        ))}
                    </div>
                    {errors.jobInterest && <span className="error-text">{errors.jobInterest}</span>}
                </div>

                <div className="form-group">
                    <label htmlFor="comments">Any additional comments or questions?</label>
                    <textarea
                        id="comments"
                        name="comments"
                        placeholder="Optional - share any other information..."
                        value={formData.comments}
                        onChange={handleChange}
                    />
                </div>

                {/* Buttons */}
                <div className="button-group">
                    <button type="submit" className="btn-submit" disabled={isPending}>
                        {isPending ? 'Submitting...' : 'Submit Form'}
                    </button>
                    <button
                        type="button"
                        className="btn-reset"
                        onClick={() => {
                            setFormData(initialState);
                            setErrors({});
                        }}
                    >
                        Clear
                    </button>
                </div>

                {formState?.success === false && (
                    <div style={{ color: 'red', marginTop: '10px', textAlign: 'center' }}>
                        {formState.message}
                    </div>
                )}
            </form>
        </>
    );
}
