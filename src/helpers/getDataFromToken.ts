import jwt from 'jsonwebtoken';
import { NextRequest } from 'next/server';

interface DecodedToken {
    userId: string;
}

export const getDataFromToken = (request: NextRequest): string => {
    try {
        const token = request.cookies.get('token')?.value || '';
        const decoded = jwt.verify(token, process.env.JWT_SECRET!) as DecodedToken;
        return decoded.userId
    } catch {
        throw new Error('Error getting data from token');
    }
}