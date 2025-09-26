import { connectDB } from "@/dbConfig/dbConfig";
import User from "@/models/userModel.js";
import { NextRequest, NextResponse } from "next/server";
import bcrypt from "bcryptjs";

export async function POST(request: NextRequest) {
    try {
        await connectDB();
        
        const reqBody = await request.json();
        const { token, userId } = reqBody;

        if (!token || !userId) {
            return NextResponse.json({ 
                error: "Token and user ID are required" 
            }, { status: 400 });
        }

        // Find the specific user by ID
        const user = await User.findById(userId);

        if (!user) {
            return NextResponse.json({ 
                error: "User not found" 
            }, { status: 400 });
        }

        // Check if token has expired
        if (!user.verifyTokenExpiry || user.verifyTokenExpiry < Date.now()) {
            return NextResponse.json({ 
                error: "Token has expired" 
            }, { status: 400 });
        }

        // Check if user is already verified
        if (user.isVerified) {
            return NextResponse.json({ 
                message: "Email already verified",
                success: true 
            }, { status: 200 });
        }

        // Compare the provided token with the stored hashed token
        const isTokenValid = await bcrypt.compare(userId.toString(), user.verifyToken);

        if (!isTokenValid) {
            return NextResponse.json({ 
                error: "Invalid token" 
            }, { status: 400 });
        }

        // Mark as verified and clear verification token
        user.isVerified = true;
        user.verifyToken = undefined;
        user.verifyTokenExpiry = undefined;
        await user.save();

        return NextResponse.json({
            message: "Email verified successfully",
            success: true
        }, { status: 200 });

    } catch (err: unknown) {
        console.error("Email verification error:", err);
        const error = err as { message?: string };
        return NextResponse.json({ 
            error: error.message || "Internal server error" 
        }, { status: 500 });
    }
}
