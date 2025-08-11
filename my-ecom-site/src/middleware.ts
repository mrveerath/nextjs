import { NextRequest, NextResponse } from "next/server";
import { rateLimit, RateLimitResponse } from "@/lib/rateLimiter";
import jwt from "jsonwebtoken";

const SECRET_KEY = process.env.JWT_SECRET as string;

// Middleware function
export async function middleware(req: NextRequest) {
    // Get IP address or fallback
    // const ip = req.ip! ?? req.headers.get("x-forwarded-for") ?? "unknown";

    // try {
    //     // Apply rate limiting
    //     // const rateLimitResult: RateLimitResponse = await rateLimit(ip);
    //     // if (!rateLimitResult.success) {
    //     //     return NextResponse.json(
    //     //         { error: "Too many requests" },
    //     //         {
    //     //             status: 429,
    //     //             headers: {
    //     //                 "X-RateLimit-Limit": rateLimitResult.limit.toString(),
    //     //                 "X-RateLimit-Remaining": rateLimitResult.remaining.toString(),
    //     //                 "X-RateLimit-Reset": rateLimitResult.reset.toString(),
    //     //             },
    //     //         }
    //     //     );
    //     // }

    //     // Token validation for protected routes
    //     if (req.nextUrl.pathname.startsWith("/api/protected/")) {
    //         const authHeader = req.headers.get("authorization");

    //         if (!authHeader || !authHeader.startsWith("Bearer ")) {
    //             return NextResponse.json({ error: "Unauthorized: No token provided" }, { status: 401 });
    //         }

    //         const token = authHeader.split(" ")[1];

    //         try {
    //             const decoded = jwt.verify(token, SECRET_KEY);
    //             req.headers.set("user", JSON.stringify(decoded)); // Pass user data to request
    //         } catch (error) {
    //             return NextResponse.json({ error: "Unauthorized: Invalid token" }, { status: 401 });
    //         }
    //     }

    //     // Successful response with rate limit headers
    //     const response = NextResponse.next();
    //     // response.headers.set("X-RateLimit-Limit", rateLimitResult.limit.toString());
    //     // response.headers.set("X-RateLimit-Remaining", rateLimitResult.remaining.toString());
    //     // response.headers.set("X-RateLimit-Reset", rateLimitResult.reset.toString());

    //     return response;
    // } catch (error) {
    //     console.error("Middleware error:", error);
    //     return NextResponse.json({ error: "Internal server error" }, { status: 500 });
    // }
}

// Apply middleware globally but enforce authentication only on `/api/protected/*`
export const config = {
    matcher: ["/:path*"], // Applies middleware to all routes
};
