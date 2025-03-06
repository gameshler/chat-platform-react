import { Link, useSearchParams } from "react-router-dom";
import { Lock, Loader2, MessageSquare, AlertTriangle } from "lucide-react";
import AuthImagePattern from "../components/AuthImagePattern";
import { useState } from "react";
import { useMutation } from "@tanstack/react-query";
import { useAuthStore } from "../store/useAuthStore";

const ResetPassword = () => {
  const [searchParams] = useSearchParams();
  const code = searchParams.get("code");
  const exp = Number(searchParams.get("exp"));
  const now = Date.now();
  const linkIsValid = code && exp && exp > now;
  const [password, setPassword] = useState("");
  const { resetPassword } = useAuthStore();
  const {
    mutate: resetUserPassword,
    isPending,
    isSuccess,
  } = useMutation({
    mutationFn: resetPassword,
  });

  return (
    <div className="h-screen grid lg:grid-cols-2">
      <div className="flex flex-col justify-center items-center p-6 sm:p-12">
        <div className="w-full max-w-md space-y-8">
          <div className="text-center mb-8">
            <div className="flex flex-col items-center gap-2 group">
              <div className="w-12 h-12 rounded-xl bg-primary/10 flex items-center justify-center group-hover:bg-primary/20 transition-colors">
                <MessageSquare className="w-6 h-6 text-primary" />
              </div>
              <h1 className="text-2xl font-bold mt-2">Change your password</h1>
            </div>
          </div>

          {linkIsValid ? (
            <div className="space-y-6">
              {isSuccess ? (
                <div className="text-center space-y-4">
                  <Link to="/login" className="link link-primary">
                    Sign in
                  </Link>
                </div>
              ) : (
                <>
                  <div className="form-control">
                    <label className="label">
                      <span className="label-text font-medium">
                        New Password
                      </span>
                    </label>
                    <div className="relative">
                      <div className="absolute inset-y-0 left-0 pl-3 flex items-center pointer-events-none">
                        <Lock className="h-5 w-5 text-base-content/40" />
                      </div>
                      <input
                        type="password"
                        className="input input-bordered w-full pl-10"
                        placeholder="••••••••"
                        value={password}
                        onChange={(e) => setPassword(e.target.value)}
                        onKeyDown={(e) =>
                          e.key === "Enter" &&
                          password.length >= 6 &&
                          resetUserPassword({
                            password,
                            verificationCode: code,
                          })
                        }
                      />
                    </div>
                  </div>
                  <button
                    type="submit"
                    className="btn btn-primary w-full"
                    disabled={password.length < 6 || isPending}
                    onClick={() =>
                      resetUserPassword({ password, verificationCode: code })
                    }
                  >
                    {isPending ? (
                      <>
                        <Loader2 className="h-5 w-5 animate-spin" />
                        Resetting...
                      </>
                    ) : (
                      "Reset Password"
                    )}
                  </button>
                </>
              )}
            </div>
          ) : (
            <div className="text-center space-y-4">
              <div className="alert alert-error">
                <AlertTriangle className="w-6 h-6" />
                <span>Invalid Link</span>
              </div>
              <p className="text-base-content/60">
                The link is either invalid or expired.
              </p>
              <Link to="/password/forgot" className="link link-primary">
                Request a new password reset link
              </Link>
            </div>
          )}
        </div>
      </div>
      <AuthImagePattern
        title="Reset Your Password"
        subtitle="Create a new, strong password to keep your account secure."
      />
    </div>
  );
};

export default ResetPassword;
