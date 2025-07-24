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
import {
  Download,
  CheckCircle,
  AlertTriangle,
  Loader2,
  Key,
  FileText,
} from "lucide-react";

export function DataExportForm() {
  const [email, setEmail] = useState("");
  const [otp, setOtp] = useState("");
  const [requestId, setRequestId] = useState("");
  const [showOTP, setShowOTP] = useState(false);
  const [isLoading, setIsLoading] = useState(false);
  const [status, setStatus] = useState<{
    type: "success" | "error";
    message: string;
  } | null>(null);

  const handleRequest = async () => {
    if (!email.trim()) {
      setStatus({ type: "error", message: "Please enter your email address" });
      return;
    }

    setIsLoading(true);
    setStatus(null);

    try {
      const response = await fetch("/api/compliance/privacy/data-export", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ action: "request", email }),
      });

      const data = await response.json();

      if (data.success) {
        setRequestId(data.requestId);
        setShowOTP(true);
        setStatus({ type: "success", message: data.message });
      } else {
        setStatus({ type: "error", message: data.error });
      }
    } catch (error) {
      setStatus({ type: "error", message: "Network error. Please try again." });
    } finally {
      setIsLoading(false);
    }
  };

  const handleVerify = async () => {
    if (!otp.trim() || otp.length !== 6) {
      setStatus({ type: "error", message: "Please enter the 6-digit code" });
      return;
    }

    setIsLoading(true);

    try {
      const response = await fetch("/api/privacy/data-export", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ action: "verify", requestId, otp }),
      });

      const data = await response.json();

      if (data.success) {
        setStatus({ type: "success", message: data.message });
        setEmail("");
        setOtp("");
        setShowOTP(false);
        setRequestId("");
      } else {
        setStatus({ type: "error", message: data.error });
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
    setShowOTP(false);
    setOtp("");
    setRequestId("");
    setStatus(null);
  };

  return (
    <div className="mx-auto max-w-md">
      <Card className="border-blue-200 dark:border-blue-800">
        <CardHeader className="text-center">
          <div className="mx-auto mb-4 flex h-12 w-12 items-center justify-center rounded-lg bg-blue-100 dark:bg-blue-900">
            <Download className="h-6 w-6 text-blue-600 dark:text-blue-400" />
          </div>
          <CardTitle className="text-blue-700 dark:text-blue-300">
            Export Your Data
          </CardTitle>
          <CardDescription>
            {showOTP
              ? "Verify to receive your portable data export"
              : "Download your data in machine-readable format"}
          </CardDescription>
        </CardHeader>
        <CardContent className="space-y-4">
          {status && (
            <Alert
              className={
                status.type === "success"
                  ? "border-green-500 bg-green-50 text-green-800 dark:bg-green-950 dark:text-green-200"
                  : "border-red-500 bg-red-50 text-red-800 dark:bg-red-950 dark:text-red-200"
              }
            >
              <div className="flex items-center gap-2">
                {status.type === "success" ? (
                  <CheckCircle className="h-4 w-4" />
                ) : (
                  <AlertTriangle className="h-4 w-4" />
                )}
                <AlertDescription>{status.message}</AlertDescription>
              </div>
            </Alert>
          )}

          {!showOTP ? (
            <div className="space-y-4">
              <div className="space-y-2">
                <Label htmlFor="email">Email Address</Label>
                <Input
                  id="email"
                  type="email"
                  value={email}
                  onChange={(e) => setEmail(e.target.value)}
                  placeholder="your@email.com"
                  disabled={isLoading}
                />
              </div>
              <div className="rounded-lg border border-blue-200 bg-blue-50 p-3 dark:border-blue-800 dark:bg-blue-950">
                <p className="text-sm text-blue-800 dark:text-blue-200">
                  📁 You&#39;ll receive a JSON file with all your data in a
                  portable format.
                </p>
              </div>
              <Button
                onClick={handleRequest}
                disabled={isLoading || !email}
                className="w-full"
              >
                {isLoading && <Loader2 className="mr-2 h-4 w-4 animate-spin" />}
                <FileText className="mr-2 h-4 w-4" />
                Request Data Export
              </Button>
            </div>
          ) : (
            <div className="space-y-4">
              <div className="space-y-2">
                <Label htmlFor="otp">Verification Code</Label>
                <Input
                  id="otp"
                  type="text"
                  value={otp}
                  onChange={(e) =>
                    setOtp(e.target.value.replace(/\D/g, "").slice(0, 6))
                  }
                  placeholder="123456"
                  className="text-center font-mono tracking-wider"
                  maxLength={6}
                  disabled={isLoading}
                />
                <p className="text-center text-xs text-muted-foreground">
                  Code sent to {email}
                </p>
              </div>
              <div className="flex gap-2">
                <Button
                  onClick={handleVerify}
                  disabled={isLoading || otp.length !== 6}
                  className="flex-1"
                >
                  {isLoading && (
                    <Loader2 className="mr-2 h-4 w-4 animate-spin" />
                  )}
                  <Key className="mr-2 h-4 w-4" />
                  Verify & Export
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
          )}
        </CardContent>
      </Card>
    </div>
  );
}
