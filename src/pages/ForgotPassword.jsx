import { Mail, ArrowLeft, Loader2, MessageSquare } from "lucide-react";
import { useState } from "react";
import { Link } from "react-router-dom";
import AuthImagePattern from "../components/AuthImagePattern";
import { useMutation } from "@tanstack/react-query";
import { useAuthStore } from "../store/useAuthStore";

const ForgotPassword = () => {
  const [email, setEmail] = useState("");
  const { sendPasswordResetEmail } = useAuthStore();
  const { mutate: sendPasswordReset, isPending } = useMutation({
    mutationFn: sendPasswordResetEmail,
  });
  return (
    <div className="h-screen grid lg:grid-cols-2">
      {/* Left Side - Form */}
      <div className="flex flex-col justify-center items-center p-6 sm:p-12">
        <div className="w-full max-w-md space-y-8">
          {/* Logo */}
          <div className="text-center mb-8">
            <div className="flex flex-col items-center gap-2 group">
              <div className="w-12 h-12 rounded-xl bg-primary/10 flex items-center justify-center group-hover:bg-primary/20 transition-colors">
                <MessageSquare className="w-6 h-6 text-primary" />
              </div>
              <h1 className="text-2xl font-bold mt-2">Reset your password</h1>
              <p className="text-base-content/60">
                We'll email you instructions to reset your password
              </p>
            </div>
          </div>

          {/* Form */}
          <div className="space-y-6">
            <div className="form-control">
              <label className="label">
                <span className="label-text font-medium">Email</span>
              </label>
              <div className="relative">
                <div className="absolute inset-y-0 left-0 pl-3 flex items-center pointer-events-none">
                  <Mail className="h-5 w-5 text-base-content/40" />
                </div>
                <input
                  type="email"
                  className="input input-bordered w-full pl-10"
                  placeholder="you@example.com"
                  value={email}
                  onChange={(e) => setEmail(e.target.value)}
                />
              </div>
            </div>
            <button
              type="submit"
              className="btn btn-primary w-full"
              disabled={!email || isPending}
              onClick={() => sendPasswordReset(email)}
            >
              {isPending ? (
                <>
                  <Loader2 className="h-5 w-5 animate-spin" />
                  Sending...
                </>
              ) : (
                "Reset Password"
              )}
            </button>

            <div className="text-center text-sm">
              <Link to="/login" className="link link-primary">
                <ArrowLeft className="inline-block w-4 h-4 mr-1" />
                Back to Sign in
              </Link>
            </div>
          </div>
        </div>
      </div>
      <AuthImagePattern
        title="Forgot your password?"
        subtitle="Don't worry, we've got you covered. Follow the steps to reset your password and regain access to your account."
      />
    </div>
  );
};

export default ForgotPassword;
