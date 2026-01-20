'use client';

import { useActionState } from 'react';
import { signupAdmin } from '@/actions/adminAuth';
import Image from 'next/image';
import Link from 'next/link';
import { MdPerson, MdEmail, MdLock, MdLockOutline } from 'react-icons/md'; // Material Design Icons

export default function SignupPage() {
    const [state, formAction, isPending] = useActionState(signupAdmin, null);

    return (
        <div className="auth-main">
            <section className="signup">
                <div className="auth-container">
                    <div className="signup-content auth-content">
                        <div className="signup-form">
                            <h2 className="form-title">Sign up</h2>
                            <form action={formAction} className="register-form" id="register-form">
                                <div className="auth-form-group">
                                    <label htmlFor="name" className="auth-label"><MdPerson style={{ fontSize: '18px' }} /></label>
                                    <input type="text" name="name" id="name" placeholder="Your Name" className="auth-input" required />
                                </div>
                                <div className="auth-form-group">
                                    <label htmlFor="email" className="auth-label"><MdEmail style={{ fontSize: '18px' }} /></label>
                                    <input type="email" name="email" id="email" placeholder="Your Email" className="auth-input" required />
                                </div>
                                <div className="auth-form-group">
                                    <label htmlFor="pass" className="auth-label"><MdLock style={{ fontSize: '18px' }} /></label>
                                    <input type="password" name="pass" id="pass" placeholder="Password" className="auth-input" required minLength={6} />
                                </div>
                                <div className="auth-form-group">
                                    <label htmlFor="re_pass" className="auth-label"><MdLockOutline style={{ fontSize: '18px' }} /></label>
                                    <input type="password" name="re_pass" id="re_pass" placeholder="Repeat your password" className="auth-input" required minLength={6} />
                                </div>
                                <div className="auth-form-group">
                                    <input type="checkbox" name="agree-term" id="agree-term" className="agree-term" style={{ display: 'inline-block', width: 'auto' }} />
                                    <label htmlFor="agree-term" className="label-agree-term" style={{ position: 'relative', transform: 'none', display: 'inline-block', marginLeft: '5px' }}>
                                        I agree all statements in  <a href="#" className="term-service">Terms of service</a>
                                    </label>
                                </div>
                                {state?.success === false && (
                                    <p style={{ color: 'red', marginTop: '10px' }}>{state.message}</p>
                                )}
                                {state?.success === true && (
                                    <p style={{ color: 'green', marginTop: '10px' }}>{state.message}</p>
                                )}
                                <div className="form-group form-button">
                                    <button type="submit" className="form-submit" disabled={isPending}>
                                        {isPending ? 'Registering...' : 'Register'}
                                    </button>
                                </div>
                            </form>
                        </div>
                        <div className="signup-image">
                            <figure>
                                <Image
                                    src="/images/signup-image.jpg"
                                    alt="sign up image"
                                    width={300}
                                    height={300}
                                    style={{ width: '100%', height: 'auto' }}
                                />
                            </figure>
                            <Link href="/login" className="signup-image-link">I am already member</Link>
                        </div>
                    </div>
                </div>
            </section>
        </div>
    );
}
