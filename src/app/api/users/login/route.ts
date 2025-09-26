import { NextRequest, NextResponse } from "next/server";
import User from "@/models/userModel.js"
import bcryptjs from "bcryptjs";
import { connectDB } from "@/dbConfig/dbConfig";
import jwt from "jsonwebtoken";

connectDB();

export async function POST(request: NextRequest) {
    try {
        const { email, password } = await request.json();

        if (!email || !password) {
            return NextResponse.json({ message: "Please provide all required fields" }, { status: 400 });
        }

        const user = await User.findOne({ email });

        if (!user) {
            return NextResponse.json({ message: "User not found" }, { status: 404 });
        }

        const isPasswordCorrect = await bcryptjs.compare(password, user.password);

        if (!isPasswordCorrect) {
            return NextResponse.json({ message: "Invalid credentials" }, { status: 401 });
        }

        const tokenData = {
            userId: user._id,
            username: user.username,
            email: user.email
        }

        const token = await jwt.sign(tokenData, process.env.JWT_SECRET!, { expiresIn: '1d' });

        const response = NextResponse.json({
            message: "Login successful",
            user: { id: user._id, username: user.username, email: user.email },
            success: true,
            status: 200
        })

        response.cookies.set("token", token, {
            httpOnly: true,
        })

        return response;
    } catch (error) {
        return NextResponse.json({ message: "Internal Server Error" }, { status: 500 });
    }
}