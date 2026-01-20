'use client';

import { useActionState } from 'react';
import { loginAdmin } from '@/actions/adminAuth';
import Image from 'next/image';
import Link from 'next/link';
import { MdPerson, MdLock, MdEmail } from 'react-icons/md';
import { FaFacebookF, FaTwitter, FaGoogle } from 'react-icons/fa';

export default function AdminLogin() {
    const [state, formAction, isPending] = useActionState(loginAdmin, null);

    return (
        <div className="auth-main">
            <section className="sign-in">
                <div className="auth-container">
                    <div className="signin-content auth-content">
                        <div className="signin-image">
                            <figure>
                                <Image
                                    src="/images/signin-image.jpg"
                                    alt="sign in image"
                                    width={300}
                                    height={300}
                                    style={{ width: '100%', height: 'auto' }}
                                />
                            </figure>
                            <Link href="/admin/signup" className="signup-image-link">Create an account</Link>
                        </div>

                        <div className="signin-form">
                            <h2 className="form-title">Sign in</h2>
                            <form action={formAction} className="register-form" id="login-form">
                                <div className="auth-form-group">
                                    <label htmlFor="email" className="auth-label"><MdEmail style={{ fontSize: '18px' }} /></label>
                                    <input type="email" name="email" id="email" placeholder="Your Email" className="auth-input" required />
                                </div>
                                <div className="auth-form-group">
                                    <label htmlFor="your_pass" className="auth-label"><MdLock style={{ fontSize: '18px' }} /></label>
                                    <input type="password" name="your_pass" id="your_pass" placeholder="Password" className="auth-input" required />
                                </div>
                                <div className="auth-form-group">
                                    <input type="checkbox" name="remember-me" id="remember-me" className="agree-term" style={{ display: 'inline-block', width: 'auto' }} />
                                    <label htmlFor="remember-me" className="label-agree-term" style={{ position: 'relative', transform: 'none', display: 'inline-block', marginLeft: '5px' }}>
                                        Remember me
                                    </label>
                                </div>
                                {state?.success === false && (
                                    <p style={{ color: 'red', marginTop: '10px' }}>{state.message}</p>
                                )}
                                <div className="form-group form-button">
                                    <button type="submit" className="form-submit" disabled={isPending}>
                                        {isPending ? 'Logging in...' : 'Log in'}
                                    </button>
                                </div>
                            </form>
                            <div className="social-login">
                                <span className="social-label">Or login with</span>
                                <ul className="socials">
                                    <li><a href="#" style={{ background: '#3b5998', display: 'block', borderRadius: '5px' }}><FaFacebookF /></a></li>
                                    <li><a href="#" style={{ background: '#1da0f2', display: 'block', borderRadius: '5px' }}><FaTwitter /></a></li>
                                    <li><a href="#" style={{ background: '#e72734', display: 'block', borderRadius: '5px' }}><FaGoogle /></a></li>
                                </ul>
                            </div>
                        </div>
                    </div>
                </div>
            </section>
        </div>
    );
}
