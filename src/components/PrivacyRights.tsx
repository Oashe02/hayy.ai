"use client";

import { useState } from "react";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import {
  Card,
  CardContent,
  CardDescription,
  CardHeader,
  CardTitle,
} from "@/components/ui/card";
import { Alert, AlertDescription } from "@/components/ui/alert";
import { Badge } from "@/components/ui/badge";
import {
  Shield,
  FileText,
  Trash2,
  Download,
  Mail,
  CheckCircle,
  AlertTriangle,
  Loader2,
  Key,
  X,
} from "lucide-react";

export default function PrivacyRights() {
  const [email, setEmail] = useState("");
  const [otp, setOtp] = useState("");
  const [currentRequestId, setCurrentRequestId] = useState("");
  const [currentRequestType, setCurrentRequestType] = useState("");
  const [showOTPInput, setShowOTPInput] = useState(false);
  const [isLoading, setIsLoading] = useState(false);
  const [activeRequest, setActiveRequest] = useState<string | null>(null);
  const [status, setStatus] = useState<{
    type: "success" | "error";
    message: string;
    requestId?: string;
  } | null>(null);

  const validateEmail = (email: string): boolean => {
    const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
    return emailRegex.test(email) && email.length <= 100;
  };

  const handleRequest = async (requestType: string) => {
    if (!email.trim()) {
      setStatus({ type: "error", message: "Please enter your email address" });
      return;
    }

    if (!validateEmail(email)) {
      setStatus({
        type: "error",
        message: "Please enter a valid email address",
      });
      return;
    }

    setIsLoading(true);
    setActiveRequest(requestType);
    setStatus(null);

    try {
      const response = await fetch("/api/privacy/request", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ email, requestType }),
      });

      const data = await response.json();

      if (data.success) {
        setCurrentRequestId(data.requestId);
        setCurrentRequestType(requestType);
        setShowOTPInput(true);
        setStatus({
          type: "success",
          message: "Verification code sent to your email",
          requestId: data.requestId,
        });
      } else {
        setStatus({
          type: "error",
          message: data.error || "Failed to send verification code",
        });
      }
    } catch (error) {
      setStatus({ type: "error", message: "Network error. Please try again." });
    } finally {
      setIsLoading(false);
      setActiveRequest(null);
    }
  };

  const handleVerifyOTP = async () => {
    if (!otp.trim() || otp.length !== 6) {
      setStatus({
        type: "error",
        message: "Please enter the 6-digit verification code",
      });
      return;
    }

    setIsLoading(true);

    try {
      const response = await fetch("/api/privacy/verify", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ requestId: currentRequestId, otp }),
      });

      const data = await response.json();

      if (data.success) {
        setStatus({ type: "success", message: data.message });
        // Reset form
        setEmail("");
        setOtp("");
        setShowOTPInput(false);
        setCurrentRequestId("");
        setCurrentRequestType("");
      } else {
        setStatus({
          type: "error",
          message: data.error || "Invalid verification code",
        });
      }
    } catch (error) {
      setStatus({
        type: "error",
        message: "Verification failed. Please try again.",
      });
    } finally {
      setIsLoading(false);
    }
  };

  const resetForm = () => {
    setShowOTPInput(false);
    setOtp("");
    setCurrentRequestId("");
    setCurrentRequestType("");
    setStatus(null);
  };

  const closeAlert = () => {
    setStatus(null);
  };

  const getRequestTypeLabel = (type: string) => {
    switch (type) {
      case "access":
        return "Access Your Data";
      case "deletion":
        return "Delete Your Data";
      case "portability":
        return "Export Your Data";
      default:
        return "";
    }
  };

  const getButtonText = (requestType: string): string => {
    if (isLoading && activeRequest === requestType) {
      return "Sending...";
    }
    switch (requestType) {
      case "access":
        return "Request Access";
      case "deletion":
        return "Request Deletion";
      case "portability":
        return "Request Export";
      default:
        return "";
    }
  };

  return (
    <div className="min-h-screen bg-background p-4 lg:p-8">
      <div className="mx-auto max-w-4xl">
        {/* Header */}
        <div className="mb-8 text-center">
          <div className="mx-auto mb-6 flex h-16 w-16 items-center justify-center rounded-lg bg-muted">
            <Shield className="h-8 w-8 text-foreground" />
          </div>
          <h1 className="mb-4 text-3xl font-bold text-foreground lg:text-4xl">
            Privacy Rights
          </h1>
          <p className="mx-auto max-w-2xl text-muted-foreground">
            Exercise your privacy rights in accordance with data protection
            regulations
          </p>
        </div>

        {/* Status Alert */}
        {status && (
          <Alert
            className={`mb-6 duration-300 animate-in slide-in-from-top-2 ${
              status.type === "success"
                ? "border-green-700 bg-green-900/20 text-green-400"
                : "border-red-700 bg-red-900/20 text-red-400"
            }`}
          >
            <div className="flex items-start gap-3">
              {status.type === "success" ? (
                <CheckCircle className="h-5 w-5 text-green-400" />
              ) : (
                <AlertTriangle className="h-5 w-5 text-red-400" />
              )}
              <div className="flex-1">
                <AlertDescription className="text-sm">
                  {status.message}
                </AlertDescription>
                {status.requestId && (
                  <div className="mt-2 flex items-center gap-2 text-xs">
                    <span>Request ID:</span>
                    <Badge variant="outline" className="font-mono text-xs">
                      {status.requestId}
                    </Badge>
                  </div>
                )}
              </div>
              <Button
                variant="ghost"
                size="sm"
                onClick={closeAlert}
                className="h-6 w-6 p-0"
              >
                <X className="h-4 w-4" />
              </Button>
            </div>
          </Alert>
        )}

        {/* Main Input Card */}
        <Card className="mb-8">
          <CardHeader>
            <CardTitle className="flex items-center gap-2">
              {showOTPInput ? (
                <>
                  <Key className="h-5 w-5" />
                  Enter Verification Code
                </>
              ) : (
                <>
                  <Mail className="h-5 w-5" />
                  Your Email Address
                </>
              )}
            </CardTitle>
            <CardDescription>
              {showOTPInput
                ? `Enter the 6-digit code sent to ${email} to ${getRequestTypeLabel(currentRequestType).toLowerCase()}`
                : "Enter your email address to submit a privacy request"}
            </CardDescription>
          </CardHeader>
          <CardContent>
            {showOTPInput ? (
              <div className="space-y-4">
                <div className="space-y-2">
                  <Label htmlFor="otp" className="text-sm font-medium">
                    Verification Code{" "}
                    <span className="text-destructive">*</span>
                  </Label>
                  <Input
                    id="otp"
                    type="text"
                    value={otp}
                    onChange={(e) =>
                      setOtp(e.target.value.replace(/\D/g, "").slice(0, 6))
                    }
                    placeholder="123456"
                    className="h-12 text-center font-mono text-lg tracking-wider"
                    maxLength={6}
                    disabled={isLoading}
                    autoComplete="one-time-code"
                  />
                  <p className="text-xs text-muted-foreground">
                    Code expires in 15 minutes
                  </p>
                </div>
                <div className="flex gap-2">
                  <Button
                    onClick={handleVerifyOTP}
                    disabled={isLoading || otp.length !== 6}
                    className="flex-1"
                  >
                    {isLoading && (
                      <Loader2 className="mr-2 h-4 w-4 animate-spin" />
                    )}
                    {isLoading ? "Verifying..." : "Verify & Process"}
                  </Button>
                  <Button
                    onClick={resetForm}
                    variant="outline"
                    disabled={isLoading}
                  >
                    Cancel
                  </Button>
                </div>
              </div>
            ) : (
              <div className="space-y-4">
                <div className="space-y-2">
                  <Label htmlFor="email" className="text-sm font-medium">
                    Email Address <span className="text-destructive">*</span>
                  </Label>
                  <Input
                    id="email"
                    type="email"
                    value={email}
                    onChange={(e) => setEmail(e.target.value)}
                    placeholder="your@email.com"
                    className="h-12"
                    disabled={isLoading}
                    autoComplete="email"
                  />
                </div>
              </div>
            )}
          </CardContent>
        </Card>

        {/* Privacy Action Cards */}
        {!showOTPInput && (
          <div className="mb-8 grid gap-4 md:grid-cols-3">
            {/* Data Access Card */}
            <Card className="group transition-all duration-200 hover:shadow-lg">
              <CardHeader>
                <div className="mb-3 flex h-10 w-10 items-center justify-center rounded-md bg-muted">
                  <FileText className="h-5 w-5" />
                </div>
                <CardTitle className="text-lg">Access Your Data</CardTitle>
                <CardDescription className="text-sm">
                  Request a copy of all personal data we have about you
                </CardDescription>
              </CardHeader>
              <CardContent>
                <Button
                  onClick={() => handleRequest("access")}
                  disabled={isLoading || !email.trim()}
                  className="w-full"
                  variant="outline"
                >
                  {isLoading && activeRequest === "access" && (
                    <Loader2 className="mr-2 h-4 w-4 animate-spin" />
                  )}
                  {getButtonText("access")}
                </Button>
              </CardContent>
            </Card>

            {/* Data Deletion Card */}
            <Card className="group transition-all duration-200 hover:shadow-lg">
              <CardHeader>
                <div className="mb-3 flex h-10 w-10 items-center justify-center rounded-md bg-muted">
                  <Trash2 className="h-5 w-5" />
                </div>
                <CardTitle className="text-lg">Delete Your Data</CardTitle>
                <CardDescription className="text-sm">
                  Request permanent deletion of your personal data
                </CardDescription>
                <Badge variant="destructive" className="mt-2 w-fit text-xs">
                  <AlertTriangle className="mr-1 h-3 w-3" />
                  Irreversible
                </Badge>
              </CardHeader>
              <CardContent>
                <Button
                  onClick={() => handleRequest("deletion")}
                  disabled={isLoading || !email.trim()}
                  variant="destructive"
                  className="w-full"
                >
                  {isLoading && activeRequest === "deletion" && (
                    <Loader2 className="mr-2 h-4 w-4 animate-spin" />
                  )}
                  {getButtonText("deletion")}
                </Button>
              </CardContent>
            </Card>

            {/* Data Portability Card */}
            <Card className="group transition-all duration-200 hover:shadow-lg">
              <CardHeader>
                <div className="mb-3 flex h-10 w-10 items-center justify-center rounded-md bg-muted">
                  <Download className="h-5 w-5" />
                </div>
                <CardTitle className="text-lg">Export Your Data</CardTitle>
                <CardDescription className="text-sm">
                  Download your data in a portable, machine-readable format
                </CardDescription>
              </CardHeader>
              <CardContent>
                <Button
                  onClick={() => handleRequest("portability")}
                  disabled={isLoading || !email.trim()}
                  className="w-full"
                  variant="outline"
                >
                  {isLoading && activeRequest === "portability" && (
                    <Loader2 className="mr-2 h-4 w-4 animate-spin" />
                  )}
                  {getButtonText("portability")}
                </Button>
              </CardContent>
            </Card>
          </div>
        )}

        {/* Legal Information */}
        <Card>
          <CardHeader>
            <CardTitle className="text-lg">
              Your Rights Under Data Protection Laws
            </CardTitle>
            <CardDescription>
              Protected under international data protection regulations
            </CardDescription>
          </CardHeader>
          <CardContent className="space-y-4">
            <div className="grid gap-3 md:grid-cols-2">
              <div className="rounded-lg border p-3">
                <Badge className="mb-2">GDPR</Badge>
                <p className="text-sm text-muted-foreground">
                  European General Data Protection Regulation ensuring your
                  privacy rights
                </p>
              </div>
              <div className="rounded-lg border p-3">
                <Badge className="mb-2">PDPL</Badge>
                <p className="text-sm text-muted-foreground">
                  Middle East Personal Data Protection Laws for enhanced privacy
                </p>
              </div>
            </div>
            <div className="rounded-lg bg-muted p-4">
              <h4 className="mb-2 flex items-center gap-2 font-medium">
                <Key className="h-4 w-4" />
                Simple Verification Process
              </h4>
              <p className="text-sm text-muted-foreground">
                To exercise your rights, simply provide your email address and
                verify ownership with a 6-digit code sent to your email. No
                complex forms or lengthy procedures required.
              </p>
            </div>
            <p className="text-xs text-muted-foreground">
              All requests are processed within 30 days as required by
              applicable data protection laws. Verification is required to
              protect your privacy and prevent unauthorized access to your data.
            </p>
          </CardContent>
        </Card>
      </div>
    </div>
  );
}
