import { DocumentBuilder } from '@nestjs/swagger';

export const swaggerConfig = new DocumentBuilder()
  .setTitle('CarHero Backend API')
  .setDescription(
    `🚗 CarHero Backend API Documentation

## المميزات:
- ✅ نظام مصادقة كامل (Register, Login, OTP)
- ✅ JWT Authentication مع Refresh Token
- ✅ إدارة المستخدمين
- ✅ تكامل WhatsApp لإرسال OTP
- ✅ Health Check endpoints

## كيفية الاستخدام:
1. للـ Endpoints العامة: لا تحتاج مصادقة
2. للـ Endpoints المحمية: اضغط على زر "Authorize" ⬆️ وأدخل JWT Token
3. Token يحصل عليه من: POST /api/v1/auth/login أو /api/v1/auth/verify-otp

## ملاحظات:
- جميع الـ Endpoints تبدأ بـ: /api/v1
- Base URL: http://localhost:3000/api/v1
- في الإنتاج: استبدل localhost بعنوان السيرفر`,
  )
  .setVersion('1.0.0')
  .setContact('CarHero Team', '', '')
  .addServer('http://localhost:3000', 'Development Server')
  .addTag('Authentication', 'نظام المصادقة - تسجيل الدخول، OTP، JWT')
  .addTag('Users', 'إدارة المستخدمين - الملف الشخصي والإحصائيات')
  .addTag('WhatsApp', 'تكامل WhatsApp - QR Code وإرسال الرسائل')
  .addTag('Health', 'Health Check - حالة الخدمة')
  .addBearerAuth(
    {
      type: 'http',
      scheme: 'bearer',
      bearerFormat: 'JWT',
      name: 'JWT',
      description: 'أدخل JWT Token (من /auth/login أو /auth/verify-otp)',
      in: 'header',
    },
    'JWT-auth',
  )
  .build();

