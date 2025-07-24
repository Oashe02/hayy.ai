import { NextResponse } from "next/server";
import { Resend } from "resend";
import { headers } from "next/headers";
import {
	CareerEmailTemplateUser,
	CareerEmailTemplateAdmin,
} from "@/components/email-template-career";

const resend = new Resend(process.env.RESEND_API_KEY);

function isValidEmail(email: string) {
	return /^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email) && email.length <= 100;
}
function isValidPhone(phone: string) {
	return /^[0-9+\-\s()]{7,20}$/.test(phone);
}
function isValidPdf(url: string) {
	return url.endsWith(".pdf");
}

export async function POST(request: Request): Promise<Response> {
	try {
		const body = await request.json();

		// Validation
		const errors: string[] = [];
		if (!body.firstName || body.firstName.length < 2)
			errors.push("First name required");
		if (!body.lastName || body.lastName.length < 2)
			errors.push("Last name required");
		if (!body.email || !isValidEmail(body.email))
			errors.push("Valid email required");
		if (!body.phone || !isValidPhone(body.phone))
			errors.push("Valid phone required");
		if (!body.resumeUrl || !isValidPdf(body.resumeUrl))
			errors.push("Resume PDF required");
		if (body.resumeSize > 1024 * 1024) errors.push("Resume must be < 1MB");
		// Cover letter is optional, but if provided, must be PDF and <1MB
		if (body.coverLetterUrl) {
			if (!isValidPdf(body.coverLetterUrl))
				errors.push("Cover letter must be PDF");
			if (body.coverLetterSize > 1024 * 1024)
				errors.push("Cover letter must be < 1MB");
		}

		if (errors.length)
			return NextResponse.json({ error: errors.join(", ") }, { status: 400 });

		// Send admin email
		await resend.emails.send({
			from: "info@controlshift.ae",
			to: ["hiring@hayy.ai"],
			bcc: ["ashadnasim123@gmail.com"],
			subject: `New Career Application: ${body.firstName} ${body.lastName}`,
			react: CareerEmailTemplateAdmin({
				...body,
				resumeUrl: body.resumeUrl,
				coverLetterUrl: body.coverLetterUrl,
			}),
		});

		// Send user confirmation
		await resend.emails.send({
			from: "info@controlshift.ae",
			to: [body.email],
			bcc: ["ashadnasim123@gmail.com"],
			subject: "Your KLUGSYS Career Application Received",
			react: CareerEmailTemplateUser({
				...body,
				resumeUrl: body.resumeUrl,
				coverLetterUrl: body.coverLetterUrl,
			}),
		});

		return NextResponse.json({ success: true });
	} catch (error: any) {
		return NextResponse.json({ error: error.message }, { status: 500 });
	}
}
