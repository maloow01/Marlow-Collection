import SignUpForm from './components/SignUpForm';

export default function SignUpPage() {
  return (
    <div className="flex flex-col items-center justify-center min-h-[calc(100vh-200px)] py-12">
      <div className="w-full max-w-md">
        <h1 className="text-4xl font-headline font-bold mb-8 text-center text-primary">
          Create Your Account
        </h1>
        <SignUpForm />
      </div>
    </div>
  );
}
