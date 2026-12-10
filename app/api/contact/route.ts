
import { NextRequest, NextResponse } from "next/server";
import { createHash } from "crypto";
import pool from "@/app/lib/db";
import type { ResultSetHeader, RowDataPacket } from "mysql2";

export async function GET() {
  return NextResponse.json(
    {
      success: true,
      message: "Contact API is running!",
      method: "POST",
    },
    {
      status: 200,
      headers: {
        "Cache-Control": "no-store",
      },
    }
  );
}

function response(
  success: boolean,
  message: string,
  status: number
) {
  return NextResponse.json(
    { success, message },
    {
      status,
      headers: {
        "Cache-Control": "no-store",
      },
    }
  );
}

const MAX_BODY_SIZE = 10_000;
const RATE_LIMIT = 5;
const WINDOW_MINUTES = 15;

type RateLimitRow = RowDataPacket & {
  hits: number;
};

function cleanString(value: unknown): string {
  return typeof value === "string" ? value.trim() : "";
}

export async function POST(request: NextRequest) {
  try {
    // 1. Content type check
    const contentType = request.headers.get("content-type") || "";

    if (!contentType.includes("application/json")) {
      return response(false, "Invalid request format.", 415);
    }

    // 2. Request size check
    const contentLength = Number(
      request.headers.get("content-length") || 0
    );

    if (contentLength > MAX_BODY_SIZE) {
      return response(false, "Request is too large.", 413);
    }

    // 3. Parse request body
    let body: Record<string, unknown>;

    try {
      const parsed = await request.json();

      if (!parsed || typeof parsed !== "object" || Array.isArray(parsed)) {
        return response(false, "Invalid request data.", 400);
      }

      body = parsed as Record<string, unknown>;
    } catch {
      return response(false, "Invalid JSON request.", 400);
    }

    // 4. Honeypot spam check
    if (cleanString(body.website)) {
      return response(true, "Contact form submitted successfully.", 201);
    }

    // 5. Existing contact fields
    const name = cleanString(body.name);
    const email = cleanString(body.email).toLowerCase();
    const phone = cleanString(body.phone);
    const subject = cleanString(body.subject);
    const message = cleanString(body.message);

    // 6. New lead fields
    const city = cleanString(body.city);
    const branch = cleanString(body.branch);
    const board = cleanString(body.board);
    const studentClass = cleanString(body.student_class);
    const classCategory = cleanString(body.class_category);

    // 7. UTM and landing page fields
    const utmSource = cleanString(body.utm_source);
    const utmMedium = cleanString(body.utm_medium);
    const utmCampaign = cleanString(body.utm_campaign);
    const landingPage = cleanString(body.landing_page);

    // Required field validation
    if (!name || !email || !message) {
      return response(
        false,
        "Name, email and message are required.",
        400
      );
    }

    // Length validation
    const fields = [
      { value: name, max: 150, label: "Name" },
      { value: email, max: 255, label: "Email address" },
      { value: phone, max: 20, label: "Phone number" },
      { value: subject, max: 255, label: "Subject" },
      { value: message, max: 5000, label: "Message" },
      { value: city, max: 150, label: "City" },
      { value: branch, max: 150, label: "Branch" },
      { value: board, max: 150, label: "Board" },
      { value: studentClass, max: 100, label: "Class" },
      { value: classCategory, max: 150, label: "Class category" },
      { value: utmSource, max: 255, label: "UTM source" },
      { value: utmMedium, max: 255, label: "UTM medium" },
      { value: utmCampaign, max: 255, label: "UTM campaign" },
      { value: landingPage, max: 500, label: "Landing page" },
    ];

    for (const field of fields) {
      if (field.value.length > field.max) {
        return response(
          false,
          `${field.label} is too long.`,
          400
        );
      }
    }

    // Email validation
    const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;

    if (!emailRegex.test(email)) {
      return response(false, "Please enter a valid email address.", 400);
    }

    // Phone validation
    if (phone && !/^[+()\d\s.-]+$/.test(phone)) {
      return response(false, "Please enter a valid phone number.", 400);
    }

    // 8. Identify visitor without storing raw IP
    const ip =
      request.headers.get("x-real-ip") ||
      "local-development";

    const rateLimitSecret = process.env.RATE_LIMIT_SECRET;

    if (!rateLimitSecret) {
      console.error("RATE_LIMIT_SECRET is not configured.");
      return response(false, "Server configuration error.", 500);
    }

    const ipHash = createHash("sha256")
      .update(`${rateLimitSecret}:${ip}`)
      .digest("hex");

    // 9. Database-based rate limiting
    await pool.execute(
      `INSERT INTO contact_rate_limits
        (ip_hash, hits, window_started_at)
       VALUES (?, 1, NOW())
       ON DUPLICATE KEY UPDATE
         hits = IF(
           window_started_at < DATE_SUB(NOW(), INTERVAL ${WINDOW_MINUTES} MINUTE),
           1,
           hits + 1
         ),
         window_started_at = IF(
           window_started_at < DATE_SUB(NOW(), INTERVAL ${WINDOW_MINUTES} MINUTE),
           NOW(),
           window_started_at
         )`,
      [ipHash]
    );

    const [rateRows] = await pool.execute<RateLimitRow[]>(
      `SELECT hits
       FROM contact_rate_limits
       WHERE ip_hash = ?`,
      [ipHash]
    );

    if (!rateRows.length || rateRows[0].hits > RATE_LIMIT) {
      return response(
        false,
        "Too many submissions. Please try again after 15 minutes.",
        429
      );
    }

    // 10. Save complete lead data
    const [result] = await pool.execute<ResultSetHeader>(
      `INSERT INTO contact_messages
        (
          name,
          email,
          phone,
          subject,
          message,
          city,
          branch,
          board,
          student_class,
          class_category,
          utm_source,
          utm_medium,
          utm_campaign,
          landing_page
        )
       VALUES (?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?)`,
      [
        name,
        email,
        phone || null,
        subject || null,
        message,
        city || null,
        branch || null,
        board || null,
        studentClass || null,
        classCategory || null,
        utmSource || null,
        utmMedium || null,
        utmCampaign || null,
        landingPage || null,
      ]
    );

    return NextResponse.json(
      {
        success: true,
        message: "Contact form submitted successfully!",
        id: result.insertId,
      },
      {
        status: 201,
        headers: {
          "Cache-Control": "no-store",
        },
      }
    );
  } catch (error) {
    console.error("Contact API Error:", error);

    return response(
      false,
      "Something went wrong. Please try again later.",
      500
    );
  }
}
