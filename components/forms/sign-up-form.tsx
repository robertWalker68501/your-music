"use client";

import { zodResolver } from "@hookform/resolvers/zod";
import { Eye, EyeOff } from "lucide-react";
import { useRouter } from "next/navigation";
import { useState } from "react";
import { useForm } from "react-hook-form";
import { toast } from "sonner";
import { z } from "zod";

import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { authClient } from "@/lib/auth-client";
import { signUpSchema } from "@/schemas/auth.schema";

type SignUpInput = z.infer<typeof signUpSchema>;

export function SignUpForm() {
  const router = useRouter();
  const [pending, setPending] = useState(false);
  const [showPassword, setShowPassword] = useState(false);
  const form = useForm<SignUpInput>({ resolver: zodResolver(signUpSchema) });

  async function onSubmit(input: SignUpInput) {
    setPending(true);
    const result = await authClient.signUp.email({
      email: input.email,
      password: input.password,
      name: input.name,
    });
    setPending(false);

    if (result.error) {
      toast.error(result.error.message ?? "Unable to create account.");
      return;
    }

    router.push("/dashboard");
    router.refresh();
  }

  return (
    <form className="mt-6 grid gap-4" onSubmit={form.handleSubmit(onSubmit)}>
      <label className="grid gap-2 text-sm font-medium">
        Name
        <Input autoComplete="name" {...form.register("name")} />
      </label>
      <label className="grid gap-2 text-sm font-medium">
        Username
        <Input autoComplete="username" {...form.register("username")} />
      </label>
      <label className="grid gap-2 text-sm font-medium">
        Email
        <Input type="email" autoComplete="email" {...form.register("email")} />
      </label>
      <label className="grid gap-2 text-sm font-medium">
        Password
        <span className="relative">
          <Input
            className="pr-11"
            type={showPassword ? "text" : "password"}
            autoComplete="new-password"
            {...form.register("password")}
          />
          <button
            type="button"
            className="absolute right-2 top-1/2 inline-flex size-8 -translate-y-1/2 items-center justify-center rounded-md text-muted-foreground hover:bg-muted hover:text-foreground focus-visible:outline-2 focus-visible:outline-offset-2"
            aria-label={showPassword ? "Hide password" : "Show password"}
            onClick={() => setShowPassword((value) => !value)}
          >
            {showPassword ? <EyeOff className="size-4" aria-hidden="true" /> : <Eye className="size-4" aria-hidden="true" />}
          </button>
        </span>
      </label>
      <Button type="submit" disabled={pending}>
        {pending ? "Creating account..." : "Create account"}
      </Button>
    </form>
  );
}
