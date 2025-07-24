import { NextResponse } from "next/server";
import { Resend } from "resend";
import { headers } from "next/headers";

const resend = new Resend(process.env.RESEND_API_KEY);

// Rate limiting store (in production, use Redis)
const rateLimitStore = new Map();

export async function POST(request: Request): Promise<Response> {
	try {
		// 1. Get client info for rate limiting
		const headersList = headers();
		const clientIP = getClientIP(headersList);
		const country = getCountryFromIP(headersList);

		// 2. Rate limiting check
		const rateLimitResult = await checkRateLimit(clientIP);
		if (!rateLimitResult.allowed) {
			return NextResponse.json(
				{
					error: "Too many requests. Please try again later.",
					retryAfter: rateLimitResult.retryAfter,
				},
				{ status: 429 },
			);
		}

		// 3. Parse and validate request body
		const body = await request.json();
		const validationResult = validateContactData(body);

		if (!validationResult.valid || !validationResult.data) {
			return NextResponse.json(
				{ error: validationResult.error },
				{ status: 400 },
			);
		}

		const sanitizedData = validationResult.data;

		// 4. Generate unique submission ID for tracking
		const submissionId = generateSubmissionId();

		// 5. Send internal notification email
		const internalEmailResult = await sendInternalNotification(sanitizedData, {
			submissionId,
			country,
			timestamp: sanitizedData.timestamp,
			marketingConsent: sanitizedData.marketingConsent,
		});

		if (!internalEmailResult.success) {
			console.error("Internal email failed:", internalEmailResult.error);
			return NextResponse.json(
				{ error: "Failed to send message. Please try again." },
				{ status: 500 },
			);
		}

		// 6. Send confirmation email to user
		const confirmationResult = await sendUserConfirmation(sanitizedData, {
			submissionId,
			language: body.language || "en",
			timestamp: sanitizedData.timestamp,
		});

		// Note: Don't fail if confirmation email fails - the main message was sent
		if (!confirmationResult.success) {
			console.error("Confirmation email failed:", confirmationResult.error);
		}

		// 7. Return success response
		return NextResponse.json({
			success: true,
			message: getSuccessMessage(body.language || "en"),
			submissionId,
			estimatedResponseTime: "24 hours",
		});
	} catch (error: any) {
		console.error("Contact form error:", error);
		return NextResponse.json(
			{ error: "Internal server error. Please try again later." },
			{ status: 500 },
		);
	}
}

// Helper Functions

function getClientIP(headers: Headers): string {
	return (
		headers.get("x-forwarded-for")?.split(",")[0] ||
		headers.get("x-real-ip") ||
		headers.get("cf-connecting-ip") ||
		"127.0.0.1"
	);
}

function getCountryFromIP(headers: Headers): string {
	return headers.get("cf-ipcountry") || headers.get("x-country-code") || "US";
}

async function checkRateLimit(
	clientIP: string,
): Promise<{ allowed: boolean; retryAfter?: number }> {
	const key = `rate_limit_${clientIP}`;
	const now = Date.now();
	const windowMs = 15 * 60 * 1000; // 15 minutes
	const maxRequests = 5; // 5 requests per 15 minutes

	// Get existing attempts for this IP
	const attempts = rateLimitStore.get(key) || [];

	// Remove old attempts outside the window
	const recentAttempts = attempts.filter(
		(time: number) => now - time < windowMs,
	);

	// Check if limit exceeded
	if (recentAttempts.length >= maxRequests) {
		const oldestAttempt = Math.min(...recentAttempts);
		const retryAfter = Math.ceil((oldestAttempt + windowMs - now) / 1000);
		return { allowed: false, retryAfter };
	}

	// Add this attempt and update store
	recentAttempts.push(now);
	rateLimitStore.set(key, recentAttempts);

	return { allowed: true };
}

function validateContactData(data: any): {
	valid: boolean;
	error?: string;
	data?: any;
} {
	const errors: string[] = [];

	// Required fields validation
	if (
		!data.firstName ||
		typeof data.firstName !== "string" ||
		data.firstName.trim().length < 2
	) {
		errors.push("First name is required and must be at least 2 characters");
	}
	if (
		!data.lastName ||
		typeof data.lastName !== "string" ||
		data.lastName.trim().length < 2
	) {
		errors.push("Last name is required and must be at least 2 characters");
	}
	if (!data.email || !isValidEmail(data.email)) {
		errors.push("Valid email address is required");
	}
	if (
		!data.message ||
		typeof data.message !== "string" ||
		data.message.trim().length < 10
	) {
		errors.push("Message is required and must be at least 10 characters");
	}
	// Consent validation
	if (!data.dataConsent || data.dataConsent !== true) {
		errors.push("Consent to data processing is required");
	}

	if (errors.length > 0) {
		return { valid: false, error: errors.join(". ") };
	}

	// Sanitize and return clean data
	return {
		valid: true,
		data: {
			name: `${sanitizeInput(data.firstName, 50)} ${sanitizeInput(data.lastName, 50)}`.trim(),
			firstName: sanitizeInput(data.firstName, 50),
			lastName: sanitizeInput(data.lastName, 50),
			email: sanitizeInput(data.email, 100),
			phoneNumber: sanitizeInput(data.phoneNumber || "", 30),
			company: sanitizeInput(data.company || "", 100),
			industry: sanitizeInput(data.industry || "", 50),
			message: sanitizeInput(data.message, 5000),
			dataConsent: true,
			marketingConsent: !!data.marketingConsent,
			timestamp: data.timestamp || new Date().toISOString(),
			language: data.language || "en",
		},
	};
}

function isValidEmail(email: string): boolean {
	const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
	return emailRegex.test(email) && email.length <= 100;
}

function sanitizeInput(input: string, maxLength = 1000): string {
	if (!input) return "";

	return input
		.toString()
		.trim()
		.replace(/<[^>]*>/g, "") // Remove HTML tags
		.replace(/[<>'"&]/g, "") // Remove dangerous characters
		.substring(0, maxLength);
}

function generateSubmissionId() {
	return `sub_${Date.now()}_${Math.random().toString(36).substr(2, 9)}`;
}

async function sendInternalNotification(data: any, metadata: any) {
	try {
		const emailContent = generateInternalEmailTemplate(data, metadata);

		const { data: emailData, error } = await resend.emails.send({
			from: "noreply@controlshift.ae",
			to: ["info@klugsys.com"],
			bcc: ["ashad@controlshift.ae"],
			subject: `New Contact Inquiry - ${data.name} (${metadata.submissionId})`,
			html: emailContent,
			headers: {
				"X-Priority": "1",
				"X-MSMail-Priority": "High",
				"X-Submission-ID": metadata.submissionId,
			},
		});

		if (error) {
			return { success: false, error: error.message };
		}

		return { success: true, messageId: emailData?.id };
	} catch (error) {
		return {
			success: false,
			error: error instanceof Error ? error.message : String(error),
		};
	}
}

async function sendUserConfirmation(data: any, metadata: any) {
	try {
		const emailContent = generateConfirmationEmailTemplate(data, metadata);

		const { data: emailData, error } = await resend.emails.send({
			from: "noreply@controlshift.ae",
			to: [data.email],
			bcc: ["ashad@controlshift.ae"],
			subject: getConfirmationSubject(metadata.language),
			html: emailContent,
			headers: {
				"X-Submission-ID": metadata.submissionId,
				"X-Auto-Generated": "true",
			},
		});

		if (error) {
			return { success: false, error: error.message };
		}

		return { success: true, messageId: emailData?.id };
	} catch (error) {
		return {
			success: false,
			error: error instanceof Error ? error.message : String(error),
		};
	}
}

function generateInternalEmailTemplate(data: any, metadata: any) {
	return `
    <!DOCTYPE html>
    <html>
    <head>
        <meta charset="UTF-8">
        <title>New Contact Inquiry</title>
    </head>
    <body style="font-family: Arial, sans-serif; max-width: 600px; margin: 0 auto; padding: 20px;">
        <div style="background: #f8fafc; padding: 20px; border-radius: 8px; margin-bottom: 20px;">
            <h2 style="color: #6366f1; margin-top: 0;">New Contact Inquiry</h2>
            <p style="color: #64748b; margin: 0;">Submission ID: ${metadata.submissionId}</p>
            <p style="color: #64748b; margin: 0;">Received: ${metadata.timestamp}</p>
            <p style="color: #64748b; margin: 0;">Country: ${metadata.country}</p>
        </div>
        
        <div style="background: white; padding: 20px; border-radius: 8px; border: 1px solid #e2e8f0;">
            <h3 style="color: #1e293b; margin-top: 0;">Contact Details</h3>
            <p><strong>Name:</strong> ${data.name}</p>
            <p><strong>Email:</strong> ${data.email}</p>
            <p><strong>Phone:</strong> ${data.phoneNumber || "Not provided"}</p>
            <p><strong>Company:</strong> ${data.company || "Not provided"}</p>
            <p><strong>Industry:</strong> ${data.industry || "Not provided"}</p>
            
            <h3 style="color: #1e293b;">Message</h3>
            <div style="background: #f8fafc; padding: 15px; border-radius: 4px; border-left: 4px solid #6366f1;">
                <p style="margin: 0; white-space: pre-wrap;">${data.message}</p>
            </div>
            
            <h3 style="color: #1e293b;">Consent Information</h3>
            <p>✅ Data processing consent: Given</p>
            <p>📧 Marketing consent: ${data.marketingConsent ? "Yes" : "No"}</p>
        </div>
        
        <div style="margin-top: 20px; padding: 15px; background: #fee2e2; border-radius: 8px; border-left: 4px solid #ef4444;">
            <p style="color: #dc2626; margin: 0; font-size: 14px;">
                <strong>Privacy Reminder:</strong> This inquiry contains personal data. Handle according to GDPR/privacy policies.
            </p>
        </div>
    </body>
    </html>
  `;
}

function generateConfirmationEmailTemplate(data: any, metadata: any) {
	const messages = {
		en: {
			title: "Thank you for contacting KLUGSYS",
			greeting: `Dear ${data.name},`,
			body: "We have received your inquiry and will respond within 24 hours during business days.",
			closing: "Best regards,<br>The KLUGSYS Team",
		},
		de: {
			title: "Vielen Dank für Ihre Kontaktaufnahme mit KLUGSYS",
			greeting: `Liebe(r) ${data.name},`,
			body: "Wir haben Ihre Anfrage erhalten und werden innerhalb von 24 Stunden während der Geschäftszeiten antworten.",
			closing: "Mit freundlichen Grüßen,<br>Das KLUGSYS Team",
		},
	};

	const lang = metadata.language === "de" ? "de" : "en";
	const msg = messages[lang];

	return `
    <!DOCTYPE html>
    <html>
    <head>
        <meta charset="UTF-8">
        <title>${msg.title}</title>
    </head>
    <body style="font-family: Arial, sans-serif; max-width: 600px; margin: 0 auto; padding: 20px;">
        <div style="background: linear-gradient(135deg, #6366f1 0%, #8b5cf6 100%); padding: 30px; border-radius: 12px; text-align: center; margin-bottom: 30px;">
            <h1 style="color: white; margin: 0; font-size: 24px;">${msg.title}</h1>
        </div>
        
        <div style="background: white; padding: 30px; border-radius: 8px; border: 1px solid #e2e8f0; margin-bottom: 20px;">
            <p style="font-size: 18px; color: #1e293b;">${msg.greeting}</p>
            <p style="color: #475569; line-height: 1.6;">${msg.body}</p>
            <p style="color: #475569; margin-top: 30px;">${msg.closing}</p>
        </div>
        
        <div style="background: #f8fafc; padding: 20px; border-radius: 8px; margin-bottom: 20px;">
            <h4 style="color: #334155; margin-top: 0;">Your Submission Details</h4>
            <p style="color: #64748b; margin: 5px 0; font-size: 14px;">Reference ID: ${metadata.submissionId}</p>
            <p style="color: #64748b; margin: 5px 0; font-size: 14px;">Submitted: ${new Date().toLocaleDateString()}</p>
            <p style="color: #64748b; margin: 5px 0; font-size: 14px;">Expected Response: Within 24 hours</p>
        </div>
        
        <div style="border-top: 1px solid #e2e8f0; padding-top: 20px; color: #64748b; font-size: 12px;">
            <p>KLUGSYS UG | Aachen, Germany | <a href="mailto:info@klugsys.com">info@klugsys.com</a></p>
        </div>
    </body>
    </html>
  `;
}

function getSuccessMessage(language: string): string {
	const messages: Record<string, string> = {
		en: "Thank you for your inquiry! We will respond within 24 hours.",
		de: "Vielen Dank für Ihre Anfrage! Wir werden innerhalb von 24 Stunden antworten.",
	};
	return messages[language] || messages.en;
}

function getConfirmationSubject(language: string): string {
	const subjects: Record<string, string> = {
		en: "Thank you for contacting KLUGSYS",
		de: "Vielen Dank für Ihre Kontaktaufnahme mit KLUGSYS",
	};
	return subjects[language] || subjects.en;
}

// Only allow POST requests
export async function GET() {
	return NextResponse.json({ error: "Method not allowed" }, { status: 405 });
}

export async function PUT() {
	return NextResponse.json({ error: "Method not allowed" }, { status: 405 });
}

export async function DELETE() {
	return NextResponse.json({ error: "Method not allowed" }, { status: 405 });
}
