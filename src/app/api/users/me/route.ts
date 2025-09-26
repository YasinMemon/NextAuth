import { getDataFromToken } from "@/helpers/getDataFromToken";
import { NextRequest, NextResponse } from "next/server";
import User from "@/models/userModel";
import { connectDB } from "@/dbConfig/dbConfig";

connectDB();

export async function GET(request: NextRequest) {
    try {
        const userId: string = await getDataFromToken(request);
        const user = await User.findById(userId).select('-password');
        return NextResponse.json({
            success: true,
            message: 'User fetched successfully',
            user : {
                id: user?._id,
                name: user?.name,
                email: user?.email,
            }
        }, { status: 200 });
    } catch (err) {
        return NextResponse.json({ message: 'Error fetching user' }, { status: 500 });  
    }
}