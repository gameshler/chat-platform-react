import { Link, useParams } from "react-router-dom";

import { CheckCircle, XCircle, Loader2, MessageSquare } from "lucide-react";
import AuthImagePattern from "../components/AuthImagePattern";
import { useQuery } from "@tanstack/react-query";
import { useAuthStore } from "../store/useAuthStore";
import useAuth from "../hooks/useAuth";

const VerifyEmail = () => {
  const { code } = useParams();
  const { user } = useAuth();
  const { verifyEmail } = useAuthStore();
  const { isPending } = useQuery({
    queryKey: ["emailVerification", code],
    queryFn: () => verifyEmail(code),
  });
  const isVerified = user?.data?.user?.verified;
  return (
    <div className="h-screen grid lg:grid-cols-2">
      <div className="flex flex-col justify-center items-center p-6 sm:p-12">
        <div className="w-full max-w-md space-y-8">
          <div className="text-center mb-8">
            <div className="flex flex-col items-center gap-2 group">
              <div className="w-12 h-12 rounded-xl bg-primary/10 flex items-center justify-center group-hover:bg-primary/20 transition-colors">
                <MessageSquare className="w-6 h-6 text-primary" />
              </div>
              <h1 className="text-2xl font-bold mt-2">Email Verification</h1>
            </div>
          </div>

          <div className="space-y-6 text-center">
            {isPending ? (
              <div className="flex justify-center">
                <Loader2 className="h-8 w-8 animate-spin text-primary" />
              </div>
            ) : (
              <>
                <div
                  className={`alert ${
                    isVerified ? "alert-success" : "alert-error"
                  }`}
                >
                  {isVerified ? (
                    <CheckCircle className="w-6 h-6" />
                  ) : (
                    <XCircle className="w-6 h-6" />
                  )}
                  <span>{isVerified ? "Email Verified" : "Invalid link"}</span>
                </div>
                <Link to="/" className="btn btn-primary">
                  Back to Home
                </Link>
              </>
            )}
          </div>
        </div>
      </div>
      <AuthImagePattern
        title="Email Verification"
        subtitle="Verify your email to complete your account setup and access all features."
      />
    </div>
  );
};

export default VerifyEmail;
