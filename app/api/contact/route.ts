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
    {
      success,
      message,
    },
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
    // Add a hidden "website" field in your frontend form.
    if (cleanString(body.website)) {
      return response(true, "Contact form submitted successfully.", 201);
    }

    // 5. Validate and sanitize fields
    const name = cleanString(body.name);
    const email = cleanString(body.email).toLowerCase();
    const phone = cleanString(body.phone);
    const subject = cleanString(body.subject);
    const message = cleanString(body.message);

    if (!name || !email || !message) {
      return response(
        false,
        "Name, email and message are required.",
        400
      );
    }

    if (name.length > 150) {
      return response(false, "Name is too long.", 400);
    }

    if (email.length > 255) {
      return response(false, "Email address is too long.", 400);
    }

    const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;

    if (!emailRegex.test(email)) {
      return response(false, "Please enter a valid email address.", 400);
    }

    if (phone.length > 20) {
      return response(false, "Phone number is too long.", 400);
    }

    if (phone && !/^[+()\d\s.-]+$/.test(phone)) {
      return response(false, "Please enter a valid phone number.", 400);
    }

    if (subject.length > 255) {
      return response(false, "Subject is too long.", 400);
    }

    if (message.length > 5000) {
      return response(false, "Message is too long.", 400);
    }

    // 6. Identify visitor without storing their raw IP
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

    // 7. Database-based rate limiting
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

    // 8. Save contact message using parameterized query
    const [result] = await pool.execute<ResultSetHeader>(
      `INSERT INTO contact_messages
        (name, email, phone, subject, message)
       VALUES (?, ?, ?, ?, ?)`,
      [
        name,
        email,
        phone || null,
        subject || null,
        message,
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