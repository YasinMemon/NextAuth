import { NextResponse } from "next/server";

export async function GET(request: Request) {
    try {
        const response = NextResponse.json(
            { 
                message: "Logged out successfully",
                success: true
            }
        );

        response.cookies.set("token", "", {
            httpOnly: true,
        });

        return response;
    } catch (err) {
        return NextResponse.json({ error: "Internal Server Error" }, { status: 500 });
    }
}