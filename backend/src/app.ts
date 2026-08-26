import express from 'express';
import cors from 'cors';
import mongoose from 'mongoose';
import path from 'path';
import dotenv from 'dotenv';
import productRoutes from './routes/productRoutes';
import orderRoutes from './routes/orderRoutes';
import errorHandler from './middlewares/errorHandler';      // ✅ default import
import notFoundHandler from './middlewares/notFoundHandler'; // ✅ default import
import { requestLogger, errorLogger, logger } from './utils/logger';

// Загружаем переменные окружения
dotenv.config();

const app = express();
const PORT = process.env.PORT || 3000;

// ===== ЛОГИРОВАНИЕ ЗАПРОСОВ =====
app.use(requestLogger);

// Настройка CORS
app.use(cors({
    origin: process.env.ORIGIN_ALLOW || 'http://localhost:5173',
    credentials: true,
}));

// Настройка парсинга JSON
app.use(express.json());

// Раздача статических файлов (изображений)
app.use('/images', express.static(path.join(__dirname, '../public/images')));

// Логирование запросов
app.use((req, res, next) => {
    logger.info(`📝 ${req.method} ${req.url}`);
    next();
});

// Подключение к MongoDB
const DB_ADDRESS = process.env.DB_ADDRESS || 'mongodb://127.0.0.1:27017/weblarek';
mongoose.connect(DB_ADDRESS)
    .then(() => {
        logger.info('✅ Connected to MongoDB');
        logger.info(`📦 Database: ${DB_ADDRESS}`);
    })
    .catch((err) => {
        logger.error('❌ MongoDB connection error:', err);
        process.exit(1);
    });

// ===== API РОУТЫ =====

// Проверка работоспособности сервера
app.get('/ping', (req, res) => {
    res.json({
        status: 'ok',
        message: 'Server is running',
        timestamp: new Date().toISOString(),
    });
});

// Роуты для товаров
app.use('/product', productRoutes);

// Роуты для заказов
app.use('/order', orderRoutes);

// ===== ОБРАБОТКА ОШИБОК =====

// Обработка несуществующих маршрутов
app.use(notFoundHandler);

// Логирование ошибок
app.use(errorLogger);

// Централизованная обработка ошибок
app.use(errorHandler);

// ===== ЗАПУСК СЕРВЕРА =====

app.listen(PORT, () => {
    logger.info('='.repeat(50));
    logger.info(`🚀 Server is running on http://localhost:${PORT}`);
    logger.info(`📡 CORS enabled for: ${process.env.ORIGIN_ALLOW || 'http://localhost:5173'}`);
    logger.info(`🔧 Environment: ${process.env.NODE_ENV || 'development'}`);
    logger.info('='.repeat(50));
});