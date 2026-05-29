"use client";

import { zodResolver } from "@hookform/resolvers/zod";
import { useRouter, useSearchParams } from "next/navigation";
import { useState } from "react";
import { useForm } from "react-hook-form";
import { toast } from "sonner";
import { z } from "zod";

import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { authClient } from "@/lib/auth-client";
import { signInSchema } from "@/schemas/auth.schema";

type SignInInput = z.infer<typeof signInSchema>;

export function SignInForm() {
  const router = useRouter();
  const searchParams = useSearchParams();
  const [pending, setPending] = useState(false);
  const form = useForm<SignInInput>({ resolver: zodResolver(signInSchema) });

  async function onSubmit(input: SignInInput) {
    setPending(true);
    const result = await authClient.signIn.email({
      email: input.email,
      password: input.password,
    });
    setPending(false);

    if (result.error) {
      toast.error(result.error.message ?? "Unable to sign in.");
      return;
    }

    router.push(searchParams.get("next") ?? "/dashboard");
    router.refresh();
  }

  return (
    <form className="mt-6 grid gap-4" onSubmit={form.handleSubmit(onSubmit)}>
      <label className="grid gap-2 text-sm font-medium">
        Email
        <Input type="email" autoComplete="email" {...form.register("email")} />
      </label>
      <label className="grid gap-2 text-sm font-medium">
        Password
        <Input type="password" autoComplete="current-password" {...form.register("password")} />
      </label>
      <Button type="submit" disabled={pending}>
        {pending ? "Signing in..." : "Sign in"}
      </Button>
    </form>
  );
}
