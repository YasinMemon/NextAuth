import mongoose from 'mongoose';

export const connectDB = async () => {
    try {
        await mongoose.connect(process.env.MONGODB_URI!);
        const connection = mongoose.connection;
        
        connection.once('open', () => {
            console.log('MongoDB database connection established successfully');
        });

        connection.on('connected', () => {
            console.log('MongoDB connected');
        });

        connection.on('error', (err) => {
            console.error('MongoDB connection error:', err);
        });

    } catch (err) {
        console.error('Database connection error:', err);
    }
}