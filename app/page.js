"use client";

import * as React from "react";

// Utility: classNames merger
function cn(...classes) {
  return classes.filter(Boolean).join(" ");
}

// Button component
function Button({ className = "", children, ...props }) {
  return (
    <button
      className={cn(
        "bg-black text-white px-4 py-2 rounded hover:opacity-90 transition",
        className
      )}
      {...props}
    >
      {children}
    </button>
  );
}

// Card & CardContent
function Card({ className = "", children, ...props }) {
  return (
    <div
      className={cn("rounded border bg-white shadow-sm", className)}
      {...props}
    >
      {children}
    </div>
  );
}

function CardContent({ className = "", children, ...props }) {
  return (
    <div className={cn("p-4", className)} {...props}>
      {children}
    </div>
  );
}

// Input component
const Input = React.forwardRef(({ className = "", ...props }, ref) => (
  <input
    ref={ref}
    className={cn(
      "w-full rounded border px-3 py-2 text-sm shadow-sm",
      className
    )}
    {...props}
  />
));
Input.displayName = "Input";

// Label component
function Label({ className = "", children, ...props }) {
  return (
    <label className={cn("text-sm font-medium", className)} {...props}>
      {children}
    </label>
  );
}

// LoginForm Component
function LoginForm({ className, ...props }) {
  return (
    <div className={cn("flex flex-col gap-6", className)} {...props}>
      <Card className="overflow-hidden p-0">
        <CardContent className="grid p-0 md:grid-cols-2">
          {/* FORM LOGIN */}
          <form className="p-6 md:p-8 w-full">
            <div className="flex flex-col gap-6">
              <div className="flex flex-col items-center text-center">
                <h1 className="text-2xl font-bold">Welcome back</h1>
                <p className="text-muted-foreground">
                  Login to save your progress
                </p>
              </div>
              <div className="grid gap-3">
                <Label htmlFor="email">Email</Label>
                <Input
                  id="email"
                  type="email"
                  placeholder="hilal1699@contoh.com"
                  required
                />
              </div>
              <div className="grid gap-3">
                <div className="flex items-center">
                  <Label htmlFor="password">Password</Label>
                  <a
                    href="#"
                    className="ml-auto text-sm underline-offset-2 hover:underline"
                  >
                    Forgot your password?
                  </a>
                </div>
                <Input id="password" type="password" required />
              </div>
              <Button type="submit" className="w-full">
                Login
              </Button>
              <div className="relative text-center text-sm">
                <div className="absolute inset-0 top-1/2 border-t border-border z-0" />
                <span className="relative z-10 bg-white px-2 text-muted-foreground">
                  Or continue with
                </span>
              </div>
              <div className="grid grid-cols-3 gap-4">
                <Button variant="outline" type="button" className="w-full">
                  facebook
                </Button>
                <Button variant="outline" type="button" className="w-full">
                  Google
                </Button>
                <Button variant="outline" type="button" className="w-full">
                  Apple
                </Button>
              </div>
              <div className="text-center text-sm">
                Don&apos;t have an account?{" "}
                <a href="#" className="underline underline-offset-4">
                  Sign up
                </a>
              </div>
            </div>
          </form>

          {/* GAMBAR SAMPING */}
          <div className="bg-muted relative hidden md:block">
            <img
              src="/city/nugbug.jpg"
              alt="just a picture"
              className="absolute inset-0 h-full w-full object-cover dark:brightness-[0.2] dark:grayscale"
            />
          </div>
        </CardContent>
      </Card>

      {/* FOOTER AGREEMENT */}
      <div className="text-muted-foreground text-center text-xs mt-4 space-x-1">
        <span>By clicking continue, you agree to our</span>
        <a href="#" className="underline hover:text-primary">
          Terms of Service
        </a>
        <span>and</span>
        <a href="#" className="underline hover:text-primary">
          Privacy Policy
        </a>
        .
      </div>
    </div>
  );
}

// Halaman LoginPage
export default function LoginPage() {
  return (
    <div className="bg-muted flex min-h-screen flex-col items-center justify-center p-6 md:p-10">
      <div className="w-full max-w-sm md:max-w-3xl">
        <LoginForm />
      </div>
    </div>
  );
}
