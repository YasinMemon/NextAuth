import { NextRequest, NextResponse } from "next/server";
import User from "@/models/userModel.js"
import bcryptjs from "bcryptjs";
import { connectDB } from "@/dbConfig/dbConfig";
import sendEmail from "@/helpers/mailer";

export async function POST(request: NextRequest) {
    try {
        // Ensure database connection
        await connectDB();
        
        const body = await request.json();
        const { username, email, password } = body;

        // Validate required fields
        if (!username || !email || !password) {
            return NextResponse.json({ 
                message: 'Username, email, and password are required', 
                success: false 
            }, { status: 400 });
        }

        // Check if user already exists
        const existingUser = await User.findOne({ email });
        
        if (existingUser) {
            return NextResponse.json({ 
                message: 'User already exists', 
                success: false 
            }, { status: 400 });
        }

        // Hash password
        const salt = bcryptjs.genSaltSync(10);
        const hashedPassword = bcryptjs.hashSync(password, salt);

        // Create new user
        const newUser = new User({
            username,
            email,
            password: hashedPassword
        });

        const savedUser = await newUser.save();

        // Send verification email
        await sendEmail({email, emailType: "VERIFY", userId: savedUser._id});

        return NextResponse.json({ 
            message: 'User created successfully',
            success: true, 
            data: {
                _id: savedUser._id,
                username: savedUser.username,
                email: savedUser.email,
                isVerified: savedUser.isVerified
            }, 
        });
        
    } catch (error: unknown) {
        console.error('Signup error:', error);
        
        // Handle specific MongoDB errors
        const mongoError = error as { code?: number; message?: string };
        if (mongoError.code === 11000) {
            return NextResponse.json({ 
                message: 'Email already exists', 
                success: false 
            }, { status: 400 });
        }
        
        return NextResponse.json({ 
            message: mongoError.message || 'Internal server error',
            success: false 
        }, { status: 500 });
    }
};