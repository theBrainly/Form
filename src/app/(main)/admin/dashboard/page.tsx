import { cookies } from 'next/headers';
import { redirect } from 'next/navigation';
import connectDB from '@/lib/db';
import Survey, { ISurvey } from '@/models/Survey';
import { logoutAdmin } from '@/actions/adminAuth';

async function getSurveys() {
    await connectDB();
    const surveys = await Survey.find().sort({ createdAt: -1 });
    return surveys;
}

export default async function AdminDashboard() {
    const cookieStore = await cookies();
    const accessToken = cookieStore.get('accessToken')?.value;

    // Middleware protects this route, but for type safety/data fetching context:
    if (!accessToken) {
        redirect('/admin/login');
    }

    // Optional: Verify token to get user data if needed
    // const user = await verifyToken(accessToken);


    const surveys = await getSurveys();

    return (
        <div className="dashboard-container">
            <div className="dashboard-header">
                <h1>Admin Dashboard</h1>
                <form action={logoutAdmin}>
                    <button type="submit" className="btn-reset">Logout</button>
                </form>
            </div>

            <div className="dashboard-content">
                <h2 style={{ marginBottom: '20px', padding: '0 12px' }}>Survey Responses ({surveys.length})</h2>

                <table className="dashboard-table">
                    <thead>
                        <tr>
                            <th>Date</th>
                            <th>Name</th>
                            <th>Phone</th>
                            <th>Education</th>
                            <th>Courses</th>
                            <th>Job Interest</th>
                        </tr>
                    </thead>
                    <tbody>
                        {surveys.map((survey: ISurvey) => (
                            <tr key={survey._id.toString()}>
                                <td>{new Date(survey.createdAt).toLocaleDateString()}</td>
                                <td style={{ fontWeight: '500' }}>{survey.name}</td>
                                <td>{survey.phone}</td>
                                <td>{survey.education}</td>
                                <td>{survey.courses.join(', ')}</td>
                                <td>
                                    <span className={`status-badge ${survey.jobInterest === 'yes' ? 'status-yes' :
                                        survey.jobInterest === 'maybe' ? 'status-maybe' : 'status-no'
                                        }`}>
                                        {survey.jobInterest.toUpperCase()}
                                    </span>
                                </td>
                            </tr>
                        ))}
                        {surveys.length === 0 && (
                            <tr>
                                <td colSpan={6} style={{ padding: '20px', textAlign: 'center', color: 'var(--text-light)' }}>
                                    No responses yet.
                                </td>
                            </tr>
                        )}
                    </tbody>
                </table>
            </div>
        </div>
    );
}
