import dotenv from 'dotenv';
import path from 'path';

dotenv.config();

export const config = {
    port: process.env.PORT || 3000,
    dbAddress: process.env.DB_ADDRESS || 'mongodb://127.0.0.1:27017/weblarek',
    originAllow: process.env.ORIGIN_ALLOW || 'http://localhost:5173',
    uploadPath: process.env.UPLOAD_PATH || 'images',
    uploadPathTemp: process.env.UPLOAD_PATH_TEMP || 'temp',
    nodeEnv: process.env.NODE_ENV || 'development'
};