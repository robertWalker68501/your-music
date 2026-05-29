import Link from "next/link";
import { Suspense } from "react";

import { SignInForm } from "@/components/forms/sign-in-form";

export const metadata = { title: "Sign In" };

export default function SignInPage() {
  return (
    <main className="mx-auto flex min-h-[70vh] w-full max-w-md flex-col justify-center px-4 py-12">
      <h1 className="text-3xl font-semibold">Sign in</h1>
      <p className="mt-2 text-sm text-muted-foreground">Welcome back to Your Music.</p>
      <Suspense fallback={<div className="mt-6 rounded-lg border bg-card p-5 text-sm text-muted-foreground">Loading sign in form...</div>}>
        <SignInForm />
      </Suspense>
      <p className="mt-6 text-sm text-muted-foreground">
        New here?{" "}
        <Link href="/sign-up" className="font-medium text-primary">
          Create an account
        </Link>
      </p>
    </main>
  );
}
