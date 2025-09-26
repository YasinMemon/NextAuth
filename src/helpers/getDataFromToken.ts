import jwt from 'jsonwebtoken';

export const getDataFromToken = (request: any) => {
    try {
        const token = request.cookies.get('token')?.value || '';
        const decoded: any = jwt.verify(token, process.env.JWT_SECRET!);
        return decoded.userId
    } catch (err) {
        throw new Error('Error getting data from token');
    }
}