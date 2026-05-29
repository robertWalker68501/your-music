import Link from "next/link";

import { SignUpForm } from "@/components/forms/sign-up-form";

export const metadata = { title: "Sign Up" };

export default function SignUpPage() {
  return (
    <main className="mx-auto flex min-h-[70vh] w-full max-w-md flex-col justify-center px-4 py-12">
      <h1 className="text-3xl font-semibold">Create your account</h1>
      <p className="mt-2 text-sm text-muted-foreground">Start with a listener account, then upgrade your profile as a musician or band admin.</p>
      <SignUpForm />
      <p className="mt-6 text-sm text-muted-foreground">
        Already have an account?{" "}
        <Link href="/sign-in" className="font-medium text-primary">
          Sign in
        </Link>
      </p>
    </main>
  );
}
