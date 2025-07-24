import * as React from "react";

export function CareerEmailTemplateAdmin({
  firstName,
  lastName,
  email,
  phone,
  resumeUrl,
  coverLetterUrl,
  jobTitle,
  location,
  education,
  employment,
  skills,
  reference,
  accommodation,
  consent,
  coverLetter,
}: any) {
  const show = (val: any) =>
    val && (Array.isArray(val) ? val.length : String(val).trim()) ? val : "no data provided";
  return (
    <html>
      <head>
        <meta charSet="UTF-8" />
        <title>New Career Application</title>
      </head>
      <body style={{ fontFamily: "Arial, sans-serif", maxWidth: 600, margin: "0 auto", padding: 20 }}>
        <div style={{ background: "linear-gradient(135deg, #6366f1 0%, #8b5cf6 100%)", padding: 30, borderRadius: 12, textAlign: "center", marginBottom: 30 }}>
          <h1 style={{ color: "white", margin: 0, fontSize: 24 }}>New Career Application</h1>
        </div>
        <div style={{ background: "white", padding: 30, borderRadius: 8, border: "1px solid #e2e8f0", marginBottom: 20 }}>
          <p style={{ fontSize: 18, color: "#1e293b" }}>
            <strong>Applicant:</strong> {show(firstName)} {show(lastName)}
          </p>
          <p style={{ color: "#475569", lineHeight: 1.6 }}>
            <strong>Email:</strong> <a href={`mailto:${show(email)}`} style={{ color: "#2754C5" }}>{show(email)}</a><br />
            <strong>Phone:</strong> {show(phone)}<br />
            <strong>Job Title:</strong> {show(jobTitle)}<br />
            <strong>Location:</strong> {show(location)}<br />
            <strong>Skills:</strong> {show(skills && skills.length ? skills.join(", ") : "")}<br />
            <strong>Reference:</strong> {show(reference)}<br />
            <strong>Accommodation Needed:</strong> {accommodation ? "Yes" : "No"}<br />
            <strong>Consent Given:</strong> {consent ? "Yes" : "No"}
          </p>
          <p style={{ color: "#475569", lineHeight: 1.6 }}>
            <strong>Resume (PDF):</strong>{" "}
            {resumeUrl ? (
              <a href={resumeUrl} style={{ color: "#2754C5" }}>Download Resume</a>
            ) : (
              "no data provided"
            )}
            <br />
            <strong>Cover Letter (PDF):</strong>{" "}
            {coverLetterUrl ? (
              <a href={coverLetterUrl} style={{ color: "#2754C5" }}>Download Cover Letter</a>
            ) : (
              "no data provided"
            )}
          </p>
        </div>
        <div style={{ background: "#f8fafc", padding: 20, borderRadius: 8, marginBottom: 20 }}>
          <h4 style={{ color: "#334155", marginTop: 0 }}>Cover Letter (Text)</h4>
          <p style={{ color: "#64748b", margin: "5px 0", fontSize: 14 }}>{show(coverLetter)}</p>
        </div>
        <div style={{ background: "#f8fafc", padding: 20, borderRadius: 8, marginBottom: 20 }}>
          <h4 style={{ color: "#334155", marginTop: 0 }}>Education</h4>
          {education && education.length > 0 && education[0].school ? (
            education.map((edu: any, idx: number) => (
              <p style={{ color: "#64748b", margin: "5px 0", fontSize: 14 }} key={idx}>
                <strong>{show(edu.degree)}</strong> at {show(edu.school)} ({show(edu.year)})
              </p>
            ))
          ) : (
            <p style={{ color: "#64748b", margin: "5px 0", fontSize: 14 }}>no data provided</p>
          )}
        </div>
        <div style={{ background: "#f8fafc", padding: 20, borderRadius: 8, marginBottom: 20 }}>
          <h4 style={{ color: "#334155", marginTop: 0 }}>Employment</h4>
          {employment && employment.length > 0 && employment[0].company ? (
            employment.map((emp: any, idx: number) => (
              <p style={{ color: "#64748b", margin: "5px 0", fontSize: 14 }} key={idx}>
                <strong>{show(emp.title)}</strong> at {show(emp.company)} ({show(emp.duration)})<br />
                {show(emp.description)}
              </p>
            ))
          ) : (
            <p style={{ color: "#64748b", margin: "5px 0", fontSize: 14 }}>no data provided</p>
          )}
        </div>
        <div style={{ borderTop: "1px solid #e2e8f0", paddingTop: 20, color: "#64748b", fontSize: 12 }}>
          <p>
            KLUGSYS UG | Aachen, Germany | <a href="mailto:info@klugsys.com">info@klugsys.com</a>
          </p>
          <p style={{ color: "#dc2626", margin: 0, fontSize: 14 }}>
            <strong>Privacy Reminder:</strong> This application contains personal data. Handle according to GDPR/privacy policies.
          </p>
        </div>
      </body>
    </html>
  );
}

export function CareerEmailTemplateUser({
  firstName,
  lastName,
  jobTitle,
}: any) {
  return (
    <html>
      <head>
        <meta charSet="UTF-8" />
        <title>Application Received</title>
      </head>
      <body style={{ fontFamily: "Arial, sans-serif", maxWidth: 600, margin: "0 auto", padding: 20 }}>
        <div style={{ background: "linear-gradient(135deg, #6366f1 0%, #8b5cf6 100%)", padding: 30, borderRadius: 12, textAlign: "center", marginBottom: 30 }}>
          <h1 style={{ color: "white", margin: 0, fontSize: 24 }}>Application Received</h1>
        </div>
        <div style={{ background: "white", padding: 30, borderRadius: 8, border: "1px solid #e2e8f0", marginBottom: 20 }}>
          <p style={{ fontSize: 18, color: "#1e293b" }}>
            Dear {firstName} {lastName},
          </p>
          <p style={{ color: "#475569", lineHeight: 1.6 }}>
            Thank you for applying for the position of <strong>{jobTitle || "no data provided"}</strong> at KLUGSYS.
          </p>
          <p style={{ color: "#475569", lineHeight: 1.6 }}>
            We have received your application and our team will review your details. If your profile matches our requirements, we will contact you for the next steps.
          </p>
          <p style={{ color: "#475569", marginTop: 30 }}>
            Best regards,<br />
            The KLUGSYS Team
          </p>
        </div>
        <div style={{ borderTop: "1px solid #e2e8f0", paddingTop: 20, color: "#64748b", fontSize: 12 }}>
          <p>
            KLUGSYS UG | Aachen, Germany | <a href="mailto:info@klugsys.com">info@klugsys.com</a>
          </p>
        </div>
      </body>
    </html>
  );
}