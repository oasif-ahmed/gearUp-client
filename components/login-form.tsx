"use client";

import Link from "next/link";
import { useActionState, useRef } from "react";
import { loginUser } from "@/services/auth.service";

import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import {
  Card,
  CardContent,
  CardDescription,
  CardFooter,
  CardHeader,
  CardTitle,
} from "@/components/ui/card";
import { Checkbox } from "@/components/ui/checkbox";
import Spinner from "./shared/Spinner";

const initialState = {
  success: false,
  statusCode: 0,
  message: "",
};

const LoginForm = () => {
  const [state, action, pending] = useActionState(loginUser, initialState);
  const emailRef = useRef<HTMLInputElement>(null);
  const passwordRef = useRef<HTMLInputElement>(null);

  const fillCredentials = (email: string, pass: string) => {
    if (emailRef.current && passwordRef.current) {
      emailRef.current.value = email;
      passwordRef.current.value = pass;
    }
  };

  {
    state && state.message && !state.success && (
      <div className="p-2.5 bg-destructive/10 border border-destructive/25 text-destructive text-xs font-medium">
        {state.message}
      </div>
    );
  }

  return (
    <div className="w-full max-w-md mx-auto relative z-10">
      <Card className="bg-card border border-border rounded-[28px] shadow-none text-foreground">
        <CardHeader className="space-y-1.5 border-b border-border pb-6">
          <CardTitle className="text-2xl text-foreground text-center">
            Login to Your Account
          </CardTitle>
          <CardDescription className="text-xs text-muted-foreground text-center">
            Enter your credentials to access your dashboard
          </CardDescription>
        </CardHeader>

        <CardContent className="pt-6">
          {/* Explicitly ensure form action and proper pointer interactivity */}
          <form action={action} className="space-y-4 relative">
            {state && state.message && !state.success && (
              <div className="p-3 bg-destructive/10 border border-destructive/25 text-destructive text-xs font-medium rounded-lg">
                {state.message}
              </div>
            )}

            <div className="space-y-1.5">
              <Label
                htmlFor="email"
                className="text-xs font-medium uppercase tracking-[0.12em] text-muted-foreground"
              >
                Email Address
              </Label>
              <Input
                name="email"
                id="email"
                type="email"
                placeholder="m@example.com"
                required
                ref={emailRef}
                className="h-11 rounded-lg border-input bg-card text-sm text-foreground relative z-20"
              />
            </div>

            <div className="space-y-1.5">
              <Label
                htmlFor="password"
                className="text-xs font-medium uppercase tracking-[0.12em] text-muted-foreground"
              >
                Password
              </Label>

              <Input
                name="password"
                id="password"
                type="password"
                placeholder="••••••••"
                required
                ref={passwordRef}
                aria-invalid={!!state?.message && !state.success}
                aria-describedby={
                  state?.message && !state.success
                    ? "password-error"
                    : undefined
                }
                className={`h-11 rounded-lg bg-card text-sm text-foreground relative z-20 ${
                  state?.message && !state.success
                    ? "border-destructive focus-visible:ring-destructive"
                    : "border-border"
                }`}
              />

              {state?.message && !state.success && (
                <p
                  id="password-error"
                  className="text-xs text-destructive"
                  role="alert"
                >
                  {state.message}
                </p>
              )}
            </div>

            <div className="flex items-center justify-between pt-1">
              <div className="flex items-center space-x-2">
                <Checkbox
                  id="remember-me"
                  name="remember"
                  className="rounded-none border-border bg-accent/30"
                />
                <Label
                  htmlFor="remember-me"
                  className="text-xs text-muted-foreground font-normal leading-none cursor-pointer"
                >
                  Remember me
                </Label>
              </div>

              <Link
                href="/forgot-password"
                className="text-xs text-foreground hover:underline"
              >
                Forgot password?
              </Link>
            </div>

            {/* Ensured button is fully clickable with proper stacking context */}
            <Button
              type="submit"
              className="w-full h-11 bg-primary text-primary-foreground hover:bg-primary/90 text-sm font-semibold cursor-pointer relative z-20"
              disabled={pending}
            >
              {pending ? <Spinner /> : "Login"}
            </Button>

            <div className="grid grid-cols-1 gap-2 pt-2">
              <Button
                type="button"
                variant="secondary"
                size="sm"
                className="w-full text-[11px] h-9 border border-border text-muted-foreground hover:text-forest"
                onClick={() => fillCredentials("rifat@gmail.com", "rifat123")}
              >
                Use Customer Creds
              </Button>
              <Button
                type="button"
                variant="secondary"
                size="sm"
                className="w-full text-[11px] h-9 border border-border text-muted-foreground hover:text-forest"
                onClick={() => fillCredentials("jony@gmail.com", "jony123")}
              >
                Use Provider Creds
              </Button>
              <Button
                type="button"
                variant="secondary"
                size="sm"
                className="w-full text-[11px] h-9 border border-border text-muted-foreground hover:text-forest"
                onClick={() => fillCredentials("admin@gmail.com", "admin123")}
              >
                Use Admin Creds
              </Button>
            </div>
          </form>
        </CardContent>

        <CardFooter className="flex flex-col pt-0 border-t border-border mt-4 pt-6">
          <div className="relative w-full my-2">
            <div className="absolute inset-0 flex items-center pointer-events-none">
              <div className="w-full border-t border-border" />
            </div>
            <div className="relative flex justify-center text-[10px] uppercase">
              <span className="px-2 bg-card text-muted-foreground">
                Or continue with
              </span>
            </div>
          </div>

          <div className="grid grid-cols-2 gap-3 w-full pt-2">
            <Button
              variant="outline"
              type="button"
              className="h-11 rounded-lg border-border bg-card text-sm font-medium hover:bg-fog cursor-pointer"
            >
              Google
            </Button>
            <Button
              variant="outline"
              type="button"
              className="h-11 rounded-lg border-border bg-card text-sm font-medium hover:bg-fog cursor-pointer"
            >
              GitHub
            </Button>
          </div>

          <p className="mt-6 text-center text-xs text-muted-foreground">
            Don't have an account?{" "}
            <Link
              href="/register"
              className="font-medium text-foreground hover:underline"
            >
              Sign up for free
            </Link>
          </p>
        </CardFooter>
      </Card>
    </div>
  );
};

export default LoginForm;
