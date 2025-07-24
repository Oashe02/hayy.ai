// lib/api.ts - Centralized API functions
import { useState } from "react";

// Declare global gtag if used
declare var gtag: any;

export interface ContactFormData {
  name: string;
  email: string;
  company?: string;
  industry?: string;
  message: string;
  consent: boolean;
  language?: string;
}

export interface ApiResult {
  success: boolean;
  data?: any;
  error?: string;
  submissionId?: string;
  message?: string;
  requestId?: string;
  deletedRecords?: any;
}

/**
 * 1. CONTACT FORM SUBMISSION - CRITICAL 🔴
 * Call this when user submits contact form
 * Location: Contact form component onSubmit
 */
export async function submitContactForm(
  formData: ContactFormData,
): Promise<ApiResult> {
  try {
    const response = await fetch("/api/contact", {
      method: "POST",
      headers: {
        "Content-Type": "application/json",
        Accept: "application/json",
      },
      body: JSON.stringify({
        name: formData.name,
        email: formData.email,
        company: formData.company,
        industry: formData.industry,
        message: formData.message,
        consent: formData.consent,
        language: formData.language || "en",
      }),
    });

    const result = await response.json();

    if (!response.ok) {
      throw new Error(result.error || "Failed to submit form");
    }

    return {
      success: true,
      data: result,
      submissionId: result.submissionId,
    };
  } catch (error) {
    console.error("Contact form submission error:", error);
    let errorMsg = "Network error occurred";
    if (error instanceof Error) errorMsg = error.message;
    return {
      success: false,
      error: errorMsg,
    };
  }
}

/**
 * 2. GDPR DATA ACCESS REQUEST - HIGH PRIORITY 🟡
 * Call this when user requests their data (GDPR compliance)
 * Location: Privacy page or user dashboard
 */
export async function requestDataAccess(
  email: string,
  language: string = "en",
): Promise<ApiResult> {
  try {
    const response = await fetch("/api/compliance/request", {
      method: "POST",
      headers: {
        "Content-Type": "application/json",
      },
      body: JSON.stringify({
        email,
        requestType: "access",
        language,
      }),
    });

    const result = await response.json();

    if (!response.ok) {
      throw new Error(result.error || "Failed to request data access");
    }

    return {
      success: true,
      message: result.message,
      requestId: result.requestId,
    };
  } catch (error) {
    console.error("Data access request error:", error);
    let errorMsg = "Failed to process request";
    if (error instanceof Error) errorMsg = error.message;
    return {
      success: false,
      error: errorMsg,
    };
  }
}

/**
 * 3. GDPR DATA DELETION REQUEST - HIGH PRIORITY 🟡
 * Call this when user wants to delete their data (Right to be forgotten)
 * Location: Privacy page or user dashboard
 */
export async function requestDataDeletion(
  email: string,
  language: string = "en",
): Promise<ApiResult> {
  try {
    const response = await fetch("/api/compliance/request", {
      method: "POST",
      headers: {
        "Content-Type": "application/json",
      },
      body: JSON.stringify({
        email,
        requestType: "deletion",
        language,
      }),
    });

    const result = await response.json();

    if (!response.ok) {
      throw new Error(result.error || "Failed to request data deletion");
    }

    return {
      success: true,
      message: result.message,
      requestId: result.requestId,
    };
  } catch (error) {
    console.error("Data deletion request error:", error);
    let errorMsg = "Failed to process request";
    if (error instanceof Error) errorMsg = error.message;
    return {
      success: false,
      error: errorMsg,
    };
  }
}

/**
 * 4. VERIFY COMPLIANCE REQUEST - HIGH PRIORITY 🟡
 * Call this when user clicks verification link from email
 * Location: Privacy verification page (/privacy/verify)
 */
export async function verifyComplianceRequest(
  email: string,
  verificationCode: string,
  requestType: string,
): Promise<ApiResult> {
  try {
    const endpoint =
      requestType === "deletion"
        ? "/api/compliance/data-deletion"
        : "/api/compliance/data-access";

    const response = await fetch(endpoint, {
      method: "POST",
      headers: {
        "Content-Type": "application/json",
      },
      body: JSON.stringify({
        email,
        verificationCode,
      }),
    });

    const result = await response.json();

    if (!response.ok) {
      throw new Error(result.error || "Verification failed");
    }

    return {
      success: true,
      data: result.data || null,
      message: result.message,
      deletedRecords: result.deletedRecords || null,
    };
  } catch (error) {
    console.error("Verification error:", error);
    let errorMsg = "Verification failed";
    if (error instanceof Error) errorMsg = error.message;
    return {
      success: false,
      error: errorMsg,
    };
  }
}

/**
 * 5. CHECK RATE LIMIT STATUS - MEDIUM PRIORITY 🟠
 * Call this before form submission to check if user can submit
 * Location: Contact form component (optional pre-check)
 */
export async function checkSubmissionEligibility(): Promise<{
  canSubmit: boolean;
  remainingAttempts: number;
  retryAfter: number | null;
}> {
  try {
    const response = await fetch("/api/contact/check", {
      method: "GET",
      headers: {
        Accept: "application/json",
      },
    });

    const result = await response.json();

    return {
      canSubmit: response.ok,
      remainingAttempts: result.remainingAttempts || 0,
      retryAfter: result.retryAfter || null,
    };
  } catch (error) {
    // If check fails, assume user can submit
    return {
      canSubmit: true,
      remainingAttempts: 5,
      retryAfter: null,
    };
  }
}

// Usage Examples with Error Handling

/**
 * EXAMPLE 1: Contact Form Component
 */
export function useContactForm() {
  const [isSubmitting, setIsSubmitting] = useState<boolean>(false);
  const [status, setStatus] = useState<{
    type: string;
    message: string;
  } | null>(null);

  const submitForm = async (formData: ContactFormData) => {
    setIsSubmitting(true);
    setStatus(null);

    try {
      const result = await submitContactForm(formData);

      if (result.success) {
        setStatus({
          type: "success",
          message: result.data?.message ?? "Success",
        });
        // Track successful submission
        if (typeof gtag !== "undefined") {
          gtag("event", "form_submit", {
            event_category: "Contact",
            event_label: "Success",
          });
        }
      } else {
        setStatus({ type: "error", message: result.error ?? "Error" });
      }
    } catch (error) {
      setStatus({ type: "error", message: "Unexpected error occurred" });
    } finally {
      setIsSubmitting(false);
    }
  };

  return { submitForm, isSubmitting, status };
}

/**
 * EXAMPLE 2: Privacy Rights Component
 */
export function usePrivacyRights() {
  const [isProcessing, setIsProcessing] = useState<boolean>(false);
  const [status, setStatus] = useState<{
    type: string;
    message: string;
    requestId?: string;
  } | null>(null);

  const requestData = async (
    email: string,
    type: "access" | "deletion",
    language: string = "en",
  ) => {
    setIsProcessing(true);
    setStatus(null);

    try {
      const result =
        type === "access"
          ? await requestDataAccess(email, language)
          : await requestDataDeletion(email, language);

      if (result.success) {
        setStatus({
          type: "success",
          message: result.message ?? "Success",
          requestId: result.requestId,
        });
      } else {
        setStatus({ type: "error", message: result.error ?? "Error" });
      }
    } catch (error) {
      setStatus({ type: "error", message: "Request failed" });
    } finally {
      setIsProcessing(false);
    }
  };

  return { requestData, isProcessing, status };
}

/**
 * EXAMPLE 3: Verification Page Component
 */
export function useVerification() {
  const [isVerifying, setIsVerifying] = useState<boolean>(false);
  const [result, setResult] = useState<ApiResult | null>(null);

  const verify = async (email: string, code: string, type: string) => {
    setIsVerifying(true);
    setResult(null);

    try {
      const verification = await verifyComplianceRequest(email, code, type);
      setResult(verification);
    } catch (error) {
      setResult({
        success: false,
        error: "Verification failed",
      });
    } finally {
      setIsVerifying(false);
    }
  };

  return { verify, isVerifying, result };
}
