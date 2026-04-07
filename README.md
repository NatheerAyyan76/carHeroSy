# 🚗 CarHero Backend API

## 📋 نظرة عامة

هذا المشروع هو **Backend API** مبني باستخدام **NestJS** و **TypeScript** لتطبيق CarHero. يوفر نظام مصادقة كامل مع دعم WhatsApp لإرسال رموز OTP، وإدارة المستخدمين، وأمان متقدم.

---

## ✨ المميزات الرئيسية

### 🔐 نظام المصادقة (Authentication)
- ✅ تسجيل حساب جديد مع إرسال OTP عبر WhatsApp
- ✅ التحقق من OTP وتفعيل الحساب
- ✅ تسجيل الدخول باستخدام رقم الهاتف وكلمة المرور
- ✅ JWT Tokens (Access Token + Refresh Token)
- ✅ تحديث Access Token باستخدام Refresh Token
- ✅ استعادة كلمة المرور عبر OTP
- ✅ استرجاع الحساب المحذوف (Soft Delete)
- ✅ تسجيل الخروج

### 👥 إدارة المستخدمين (Users Management)
- ✅ عرض وتعديل الملف الشخصي
- ✅ حذف الحساب (Soft Delete)
- ✅ إحصائيات المستخدم
- ✅ إدارة المستخدمين (للمسؤولين فقط)

### 📱 تكامل WhatsApp
- ✅ إرسال رسائل OTP عبر WhatsApp
- ✅ عرض QR Code لتسجيل الدخول في WhatsApp
- ✅ التحقق من حالة الاتصال
- ✅ إرسال رسائل WhatsApp برمجياً

### 🛡️ الأمان والحماية
- ✅ JWT Authentication
- ✅ Role-Based Access Control (RBAC)
- ✅ Rate Limiting (حماية من الهجمات)
- ✅ Helmet (حماية من XSS و CSRF)
- ✅ Validation للبيانات المدخلة
- ✅ Password Hashing باستخدام bcrypt

### 📚 التوثيق
- ✅ Swagger UI للتوثيق التفاعلي
- ✅ جميع الـ Endpoints موثقة
- ✅ README شامل بالعربية
- ✅ CHANGELOG.md لتتبع التغييرات
- ✅ CONTRIBUTING.md للمطورين

### 🏥 Health Check
- ✅ Health Check endpoints
- ✅ Readiness Check
- ✅ Liveness Check

### 🐳 Docker Support
- ✅ Dockerfile محسّن للإنتاج
- ✅ docker-compose.yml
- ✅ Health Checks في Docker

---

## 🛠️ التقنيات المستخدمة

| التقنية | الوصف |
|---------|-------|
| **NestJS** | إطار عمل Node.js قوي ومنظم |
| **TypeScript** | لغة البرمجة |
| **MongoDB** | قاعدة البيانات |
| **Mongoose** | ODM لـ MongoDB |
| **JWT** | للمصادقة |
| **Passport** | استراتيجية المصادقة |
| **WhatsApp Web.js** | تكامل WhatsApp |
| **Swagger** | توثيق API |
| **bcrypt** | تشفير كلمات المرور |
| **Helmet** | حماية الأمان |
| **Throttler** | Rate Limiting |

---

## 📦 التثبيت والإعداد

### المتطلبات الأساسية
- Node.js (v18 أو أحدث)
- npm أو yarn
- MongoDB (محلي أو Atlas)
- حساب WhatsApp (لإرسال الرسائل)

### خطوات التثبيت

#### 1️⃣ استنساخ المشروع
```bash
git clone <repository-url>
cd starter
```

#### 2️⃣ تثبيت المكتبات
```bash
npm install
```

#### 3️⃣ إعداد ملف البيئة (.env)
أنشئ ملف `.env` في المجلد الرئيسي وأضف المتغيرات التالية:

```env
# إعدادات التطبيق
PORT=3000
NODE_ENV=development
CORS_ORIGIN=http://localhost:3000

# قاعدة البيانات
DATABASE_URI=mongodb+srv://username:password@cluster.mongodb.net/carHero

# JWT Tokens
JWT_SECRET=your-super-secret-key-change-in-production
JWT_REFRESH_SECRET=your-refresh-secret-key-change-in-production
JWT_EXPIRES_IN=15m
JWT_REFRESH_EXPIRES_IN=7d

# WhatsApp
WHATSAPP_API_PASSWORD=your-api-password
```

#### 4️⃣ تشغيل المشروع

**وضع التطوير (Development):**
```bash
npm run start:dev
```

**وضع الإنتاج (Production):**
```bash
npm run build
npm run start:prod
```

---

## 🌐 الـ API Endpoints

### 🔓 Endpoints عامة (لا تحتاج مصادقة)

#### المصادقة (Authentication)
```
POST   /api/v1/auth/register          - تسجيل حساب جديد
POST   /api/v1/auth/verify-otp         - التحقق من OTP
POST   /api/v1/auth/resend-otp         - إعادة إرسال OTP
POST   /api/v1/auth/login              - تسجيل الدخول
POST   /api/v1/auth/refresh-token      - تحديث Access Token
POST   /api/v1/auth/forgot-password    - طلب OTP لاستعادة كلمة المرور
POST   /api/v1/auth/reset-password     - إعادة تعيين كلمة المرور
POST   /api/v1/auth/restore/request-otp - طلب OTP لاسترجاع الحساب
POST   /api/v1/auth/restore/confirm    - تأكيد OTP واسترجاع الحساب
GET    /api/v1/auth/whatsapp/status    - التحقق من حالة WhatsApp
```

#### WhatsApp
```
GET    /api/v1/whatsapp/login         - صفحة QR Code لتسجيل الدخول
GET    /api/v1/whatsapp/qr            - الحصول على QR Code كـ JSON
GET    /api/v1/whatsapp/status        - حالة الاتصال
POST   /api/v1/whatsapp/send-message  - إرسال رسالة (محمي بكلمة مرور)
POST   /api/v1/whatsapp/restart       - إعادة تشغيل Client (محمي)
```

#### Health Check
```
GET    /api/v1/health                 - Health Check شامل
GET    /api/v1/health/ready           - Readiness Check
GET    /api/v1/health/live            - Liveness Check
```

### 🔐 Endpoints محمية (تحتاج مصادقة)

#### المصادقة
```
GET    /api/v1/auth/me                - معلومات المستخدم الحالي
POST   /api/v1/auth/logout            - تسجيل الخروج
```

#### المستخدمين
```
GET    /api/v1/users/me               - الملف الشخصي
PATCH  /api/v1/users/me               - تحديث الملف الشخصي
DELETE /api/v1/users/me               - حذف الحساب
GET    /api/v1/users/me/stats         - إحصائيات المستخدم
```

#### المستخدمين (للمسؤولين فقط)
```
GET    /api/v1/users                  - قائمة جميع المستخدمين
GET    /api/v1/users/:id              - مستخدم محدد
PATCH  /api/v1/users/:id              - تحديث مستخدم
DELETE /api/v1/users/:id              - حذف مستخدم
```

---

## 📖 كيفية استخدام الـ API (للمطورين Frontend)

### 1️⃣ تسجيل حساب جديد

```javascript
// 1. تسجيل حساب جديد
const registerResponse = await fetch('http://localhost:3000/api/v1/auth/register', {
  method: 'POST',
  headers: {
    'Content-Type': 'application/json',
  },
  body: JSON.stringify({
    phoneNumber: '966501234567',
    password: 'SecurePassword123!',
    fullName: 'أحمد محمد',
  }),
});

const registerData = await registerResponse.json();
// سيرسل OTP عبر WhatsApp تلقائياً
```

```javascript
// 2. التحقق من OTP
const verifyResponse = await fetch('http://localhost:3000/api/v1/auth/verify-otp', {
  method: 'POST',
  headers: {
    'Content-Type': 'application/json',
  },
  body: JSON.stringify({
    phoneNumber: '966501234567',
    otpCode: '123456',
  }),
});

const verifyData = await verifyResponse.json();
// ستحصل على accessToken و refreshToken
// احفظهما في localStorage أو secure storage
```

### 2️⃣ تسجيل الدخول

```javascript
const loginResponse = await fetch('http://localhost:3000/api/v1/auth/login', {
  method: 'POST',
  headers: {
    'Content-Type': 'application/json',
  },
  body: JSON.stringify({
    phoneNumber: '966501234567',
    password: 'SecurePassword123!',
  }),
});

const loginData = await loginResponse.json();
// { accessToken, refreshToken, user }

// احفظ الـ tokens
localStorage.setItem('accessToken', loginData.accessToken);
localStorage.setItem('refreshToken', loginData.refreshToken);
```

### 3️⃣ استخدام الـ Token في الطلبات المحمية

```javascript
// مثال: الحصول على معلومات المستخدم
const userResponse = await fetch('http://localhost:3000/api/v1/auth/me', {
  method: 'GET',
  headers: {
    'Authorization': `Bearer ${localStorage.getItem('accessToken')}`,
    'Content-Type': 'application/json',
  },
});

const userData = await userResponse.json();
```

### 4️⃣ تحديث Access Token

```javascript
// عندما ينتهي Access Token، استخدم Refresh Token
const refreshResponse = await fetch('http://localhost:3000/api/v1/auth/refresh-token', {
  method: 'POST',
  headers: {
    'Content-Type': 'application/json',
  },
  body: JSON.stringify({
    refreshToken: localStorage.getItem('refreshToken'),
  }),
});

const refreshData = await refreshResponse.json();
// { accessToken, refreshToken }

// حدث الـ tokens
localStorage.setItem('accessToken', refreshData.accessToken);
localStorage.setItem('refreshToken', refreshData.refreshToken);
```

### 5️⃣ استعادة كلمة المرور

```javascript
// 1. طلب OTP
await fetch('http://localhost:3000/api/v1/auth/forgot-password', {
  method: 'POST',
  headers: { 'Content-Type': 'application/json' },
  body: JSON.stringify({
    phoneNumber: '966501234567',
  }),
});

// 2. إعادة تعيين كلمة المرور
await fetch('http://localhost:3000/api/v1/auth/reset-password', {
  method: 'POST',
  headers: { 'Content-Type': 'application/json' },
  body: JSON.stringify({
    phoneNumber: '966501234567',
    otpCode: '123456',
    newPassword: 'NewSecurePassword123!',
  }),
});
```

### 6️⃣ تحديث الملف الشخصي

```javascript
await fetch('http://localhost:3000/api/v1/users/me', {
  method: 'PATCH',
  headers: {
    'Authorization': `Bearer ${localStorage.getItem('accessToken')}`,
    'Content-Type': 'application/json',
  },
  body: JSON.stringify({
    fullName: 'أحمد محمد الجديد',
    email: 'ahmed@example.com',
  }),
});
```

### 7️⃣ معالجة الأخطاء

```javascript
try {
  const response = await fetch('http://localhost:3000/api/v1/auth/login', {
    method: 'POST',
    headers: { 'Content-Type': 'application/json' },
    body: JSON.stringify({ phoneNumber, password }),
  });

  if (!response.ok) {
    const error = await response.json();
    // error.message يحتوي على رسالة الخطأ
    console.error('خطأ:', error.message);
    return;
  }

  const data = await response.json();
  // معالجة البيانات الناجحة
} catch (error) {
  console.error('خطأ في الاتصال:', error);
}
```

---

## 📚 التوثيق التفاعلي (Swagger)

بعد تشغيل المشروع، يمكنك الوصول إلى التوثيق التفاعلي على:

```
http://localhost:3000/api/docs
```

في Swagger يمكنك:
- ✅ رؤية جميع الـ Endpoints
- ✅ تجربة الـ API مباشرة
- ✅ رؤية الـ Request/Response Examples
- ✅ إضافة Authorization Token واختبار الـ Endpoints المحمية

---

## 🔧 هيكل المشروع

```
src/
├── main.ts                 # نقطة البداية
├── app.module.ts           # الوحدة الرئيسية
│
├── core/                   # المكونات الأساسية
│   ├── config/            # إعدادات التطبيق
│   ├── constants/          # الثوابت
│   ├── database/          # إعداد قاعدة البيانات
│   ├── decorators/        # Decorators مخصصة
│   ├── filters/           # معالجة الأخطاء
│   ├── guards/            # حماية الـ Routes
│   └── interceptors/      # Interceptors
│
├── modules/                # الوحدات الوظيفية
│   ├── auth/              # نظام المصادقة
│   ├── users/             # إدارة المستخدمين
│   └── whatsapp/          # تكامل WhatsApp
│
├── shared/                 # مكونات مشتركة
│   ├── dtos/              # Data Transfer Objects
│   ├── interfaces/        # Interfaces
│   └── utils/             # Utilities
│
└── swagger/                # إعدادات Swagger
```

---

## 🔐 الأمان

### JWT Tokens
- **Access Token**: صالح لمدة 15 دقيقة (افتراضي)
- **Refresh Token**: صالح لمدة 7 أيام (افتراضي)
- يتم تشفير كلمات المرور باستخدام **bcrypt**

### Rate Limiting
- 10 طلبات لكل دقيقة لكل IP
- يحمي من هجمات Brute Force

### Validation
- جميع البيانات المدخلة يتم التحقق منها تلقائياً
- استخدام `class-validator` و `class-transformer`

---

## 🧪 الاختبار

```bash
# اختبارات الوحدة
npm run test

# اختبارات E2E
npm run test:e2e

# تغطية الاختبارات
npm run test:cov
```

---

## 📝 ملاحظات مهمة للمطورين Frontend

### 1. تنسيق رقم الهاتف
- يجب أن يكون رقم الهاتف بتنسيق دولي (مثال: `966501234567`)
- بدون رموز خاصة مثل `+` أو `-`

### 2. الـ Tokens
- **Access Token**: أرسله في Header كل طلب محمي
  ```
  Authorization: Bearer <accessToken>
  ```
- **Refresh Token**: استخدمه فقط لتحديث Access Token
- احفظ الـ Tokens في مكان آمن (localStorage أو secure storage)

### 3. معالجة انتهاء الـ Token
- عندما تحصل على `401 Unauthorized`، استخدم Refresh Token
- إذا فشل Refresh Token، أعد توجيه المستخدم لتسجيل الدخول

### 4. CORS
- تأكد من إضافة عنوان Frontend في `CORS_ORIGIN` في ملف `.env`

### 5. Base URL
- جميع الـ Endpoints تبدأ بـ `/api/v1`
- Base URL الكامل: `http://localhost:3000/api/v1`

---

## 🚀 النشر (Deployment)

### النشر باستخدام Docker (موصى به)

```bash
# 1. إنشاء ملف .env من env.example
cp env.example .env

# 2. تعديل ملف .env بالقيم المناسبة

# 3. بناء وتشغيل باستخدام Docker Compose
docker-compose up -d

# 4. عرض الـ Logs
docker-compose logs -f api
```

### النشر التقليدي

```bash
# 1. بناء المشروع
npm run build

# 2. تشغيل في الإنتاج
npm run start:prod
```

### متغيرات البيئة المطلوبة

راجع ملف `env.example` للحصول على قائمة كاملة بجميع المتغيرات المطلوبة.

**المتغيرات الأساسية:**
- `DATABASE_URI` - رابط اتصال MongoDB (مطلوب)
- `JWT_SECRET` - مفتاح JWT (مطلوب)
- `JWT_REFRESH_SECRET` - مفتاح Refresh Token (مطلوب)
- `WHATSAPP_API_PASSWORD` - كلمة مرور API لـ WhatsApp (مطلوب)

### Health Check

بعد النشر، يمكنك التحقق من حالة الخدمة:

```bash
# Health Check
curl http://localhost:3000/api/v1/health

# Readiness Check
curl http://localhost:3000/api/v1/health/ready

# Liveness Check
curl http://localhost:3000/api/v1/health/live
```

---

## 📞 الدعم والمساعدة

إذا واجهت أي مشاكل أو لديك أسئلة:
1. راجع التوثيق في Swagger: `http://localhost:3000/api/docs`
2. تحقق من ملفات الـ Logs
3. تأكد من إعدادات ملف `.env`

---

## 📄 الترخيص

هذا المشروع خاص (Private).

---

## 👨‍💻 المطور

تم تطوير هذا المشروع باستخدام **NestJS** و **TypeScript**.

---

<div align="center">
  <p>صنع بـ ❤️ باستخدام NestJS</p>
</div>