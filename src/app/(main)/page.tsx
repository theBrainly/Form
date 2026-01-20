import SurveyForm from '@/components/SurveyForm';

export default function Home() {
  return (
    <div className="container">
      <div className="form-header">
        <h1>Welcome to Secret of Happiness Trust</h1>
        <p>Please fill this form to help us understand your background and interests</p>
      </div>

      <SurveyForm />
    </div>
  );
}
