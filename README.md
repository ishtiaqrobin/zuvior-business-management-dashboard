# 📊 Zuvior Business Management App

> একটি আধুনিক, দ্রুত এবং ব্যবহারকারী-বান্ধব ব্যবসা-ব্যবস্থাপনা ওয়েব অ্যাপ্লিকেশন। বিক্রয় রেকর্ড, লাভ-ক্ষতি বিশ্লেষণ, এবং ব্যবসায়িক রিপোর্ট — সব এক জায়গায়।

![Next.js](https://img.shields.io/badge/Next.js-16+-black?logo=nextdotjs)
![React](https://img.shields.io/badge/React-19-blue?logo=react)
![TypeScript](https://img.shields.io/badge/TypeScript-5-3178C6?logo=typescript)
![Tailwind CSS](https://img.shields.io/badge/Tailwind-4-38B2AC?logo=tailwindcss)
![SQLite](https://img.shields.io/badge/SQLite-Local-003B57?logo=sqlite)

---

## 📑 সূচিপত্র

- [বৈশিষ্ট্যসমূহ (Features)](#-বৈশিষ্ট্যসমূহ-features)
- [প্রযুক্তি স্ট্যাক (Tech Stack)](#-প্রযুক্তি-স্ট্যাক-tech-stack)
- [প্রজেক্ট স্ট্রাকচার](#-প্রজেক্ট-স্ট্রাকচার)
- [শুরু করুন (Getting Started)](#-শুরু-করুন-getting-started)
  - [সিম্পল সেটআপ (run.bat)](#-সিম্পল-সেটআপ-windows-runbat)
  - [ম্যানুয়াল সেটআপ](#-ম্যানুয়াল-সেটআপ)
- [স্ক্রিপ্টস](#-স্ক্রিপ্টস)
- [অ্যাপ আর্কিটেকচার](#-অ্যাপ-আর্কিটেকচার)
- [ফোল্ডার বিবরণ](#-ফোল্ডার-বিবরণ)
- [অ্যাপি এন্ডপয়েন্টস](#-অ্যাপি-এন্ডপয়েন্টস)
- [অবদান করুন](#-অবদান-করুন)
- [লাইসেন্স](#-লাইসেন্স)

---

## ✨ বৈশিষ্ট্যসমূহ (Features)

### 📋 বিক্রয় ব্যবস্থাপনা (Sales Management)

- **CRUD অপারেশন** — নতুন বিক্রয় যোগ করুন, দেখুন, সম্পাদনা করুন এবং মুছে ফেলুন
- **বিস্তারিত বিক্রয় রেকর্ড** — কাস্টমারের নাম, অবস্থান, পণ্যের নাম, পরিমাণ, ক্রয়মূল্য, বিক্রয়মূল্য সহ সম্পূর্ণ তথ্য
- **স্বয়ংক্রিয় হিসাব** — মোট ক্রয়, মোট বিক্রয় এবং লাভ/ক্ষতি স্বয়ংক্রিয়ভাবে গণনা হয়

### 🔍 অনুসন্ধান ও ফিল্টারিং (Search & Filtering)

- **তারিখ অনুযায়ী ফিল্টার** — বছর, মাস, বা কাস্টম তারিখ পরিসীমা দিয়ে ফিল্টার করুন
- **কাস্টমার/পণ্য অনুসন্ধান** — কাস্টমারের নাম বা পণ্যের নাম দিয়ে দ্রুত খুঁজুন
- **অবস্থান অনুযায়ী ফিল্টার** — নির্দিষ্ট অবস্থানের বিক্রয় দেখুন
- **পেজিনেশন** — বড় ডেটাসেট দক্ষভাবে পরিচালনার জন্য

### 📊 ড্যাশবোর্ড ও পরিসংখ্যান (Dashboard & Statistics)

- **সামগ্রিক পরিসংখ্যান কার্ড** — মোট বিক্রয়, মোট ক্রয়, মোট লাভ/ক্ষতি এবং মোট পরিমাণ এক নজরে
- **ইন্টারেক্টিভ চার্ট** — মাসিক বিক্রয় এবং লাভ-ক্ষতি চার্ট (Recharts)

### 📈 ব্যবসায়িক রিপোর্ট (Business Reports)

- **মাসিক বিক্রয় চার্ট** — সময়ের সাথে বিক্রয়ের প্রবণতা দেখুন
- **লাভ-ক্ষতি চার্ট** — মাসিক লাভ ও ক্ষতির বিশ্লেষণ
- **সামগ্রিক পরিসংখ্যান** — সকল সময়ের ব্যবসায়িক তথ্য

### 🎨 ইউজার ইন্টারফেস

- **মডার্ন UI** — shadcn/ui কম্পোনেন্ট ব্যবহার করে সুন্দর ডিজাইন
- **ডার্ক/লাইট মোড** — থিম টগল সাপোর্ট
- **রেসপন্সিভ ডিজাইন** — মোবাইল ও ডেস্কটপ উভয়েই সমানভাবে কাজ করে
- **সাইডবার নেভিগেশন** — সহজ নেভিগেশনের জন্য কোলাপসিবল সাইডবার

---

## 🛠️ প্রযুক্তি স্ট্যাক (Tech Stack)

| প্রযুক্তি                 | বিবরণ                                                          |
| ------------------------- | -------------------------------------------------------------- |
| **Next.js 16+**           | React ফ্রেমওয়ার্ক — App Router, Server Components, API Routes |
| **React 19**              | UI লাইব্রেরি                                                   |
| **TypeScript 5**          | টাইপ-সেফ ডেভেলপমেন্ট                                           |
| **Tailwind CSS 4**        | ইউটিলিটি-ফার্স্ট CSS ফ্রেমওয়ার্ক                              |
| **shadcn/ui**             | Radix UI ভিত্তিক কম্পোনেন্ট লাইব্রেরি                          |
| **SQLite (sqlite3)**      | লোকাল ডেটাবেস — কোনো বাহ্যিক ডেটাবেস সার্ভার লাগে না           |
| **Recharts**              | ইন্টারেক্টিভ চার্ট ও গ্রাফ                                     |
| **React Hook Form + Zod** | ফর্ম ম্যানেজমেন্ট ও ভ্যালিডেশন                                 |
| **date-fns**              | তারিখ ফরম্যাটিং ও ম্যানিপুলেশন                                 |
| **xlsx**                  | Excel ফাইल এক্সপোর্ট (ভবিষ্যতে)                                |
| **googleapis**            | Google APIs ইন্টিগ্রেশন (ভবিষ্যতে)                             |

---

## 📁 প্রজেক্ট স্ট্রাকচার

```
business-management-app/
├── data/                          # SQLite ডেটাবেস ফাইল
├── public/                        # স্ট্যাটিক অ্যাসেট
├── src/
│   ├── actions/                   # সার্ভর অ্যাকশনস (Server Actions)
│   │   └── sale.actions.ts
│   ├── app/                       # Next.js App Router
│   │   ├── layout.tsx             # রুট লেআউট
│   │   ├── page.tsx               # হোম পেজ (redirect করে ড্যাশবোর্ডে)
│   │   ├── globals.css           # গ্লোবাল স্টাইল
│   │   ├── (dashboardLayout)/     # ড্যাশবোর্ড লেআউট গ্রুপ
│   │   │   ├── layout.tsx
│   │   │   └── dashboard/
│   │   │       ├── page.tsx       # মূল ড্যাশবোর্ড
│   │   │       └── report/
│   │   │           └── page.tsx   # রিপোর্ট পেজ
│   │   └── api/
│   │       └── sales/             # REST API রাউটস
│   │           ├── route.ts       # GET (list), POST (create)
│   │           └── [id]/
│   │               └── route.ts   # GET, PUT, DELETE (by ID)
│   ├── assets/                    # অ্যাপ অ্যাসেট
│   ├── components/
│   │   ├── layout/                # লেআউট কম্পোনেন্ট
│   │   │   ├── app-sidebar.tsx
│   │   │   ├── DashboardHeader.tsx
│   │   │   ├── MobileNav.tsx
│   │   │   ├── ModeToggle.tsx
│   │   │   ├── ScrollToTop.tsx
│   │   │   └── Sidebar.tsx
│   │   ├── modules/               # ফিচার-স্পেসিফিক কম্পোনেন্ট
│   │   │   ├── Dashboard.tsx
│   │   │   ├── DashboardClient.tsx
│   │   │   ├── SheetGuide.tsx
│   │   │   ├── Pagination/
│   │   │   ├── ReportChart/
│   │   │   ├── SaleModal/
│   │   │   ├── SalesTable/
│   │   │   ├── Search&Filtering/
│   │   │   └── StatsCard/
│   │   └── ui/                    # shadcn/ui কম্পোনেন্ট
│   ├── hooks/                     # কাস্টম React হুকস
│   ├── lib/                       # লাইব্রেরি ও ইউটিলিটি
│   │   ├── db.ts                  # ডেটাবেস ফাংশন
│   │   └── utils.ts               # সাধারণ ইউটিলিটি
│   ├── providers/                 # React কনটেক্সট প্রোভাইডার
│   │   └── ThemeProvider.tsx
│   ├── services/                  # বিজনেস লজিক লেয়ার
│   │   └── sale.service.ts
│   ├── types/                     # TypeScript টাইপ ডেফিনিশন
│   │   └── sale.ts
│   └── proxy.ts                   # Middleware (URL রিডাইরেক্ট)
├── components.json                # shadcn/ui কনফিগ
├── next.config.ts                 # Next.js কনফিগ
├── tsconfig.json                  # TypeScript কনফিগ
├── package.json                   # ডিপেন্ডেন্সি ও স্ক্রিপ্ট
├── run.bat                        # 🚀 উইন্ডোজ সেটআপ স্ক্রিপ্ট
└── README.md                      # এই ফাইল
```

---

## 🚀 শুরু করুন (Getting Started)

### 📋 প্রয়োজনীয়তা (Prerequisites)

| প্রয়োজনীয় | সংস্করণ | লিঙ্ক                             |
| ----------- | ------- | --------------------------------- |
| **Node.js** | 18+     | [nodejs.org](https://nodejs.org/) |
| **npm**     | 9+      | Node.js এর সাথে আসে               |

> 💡 **টিপ:** `node --version` ও `npm --version` চেক করে নিন ইনস্টল আছে কিনা।

---

### ⚡ সিম্পল সেটআপ (Windows - run.bat)

সবচেয়ে সহজ উপায়! শুধু `run.bat` ফাইলটি ডাবল-ক্লিক করুন:

```bash
run.bat
```

**`run.bat` যা করে:**

1. ✅ প্রজেক্ট ডিরেক্টরিতে যায়
2. ✅ `node_modules` না থাকলে স্বয়ংক্রিয়ভাবে `npm install` চালায়
3. ✅ `npm run dev` দিয়ে ডেভেলপমেন্ট সার্ভার শুরু করে

**`run.bat` ফাইলের কোড:**

```bat
@echo off
echo Starting Business Management Software...
cd business-management-app

IF NOT EXIST "node_modules\" (
    echo Installing required packages... This might take a few minutes on the first run.
    call npm install
)

echo Starting the application...
call npm run dev
```

সার্ভার চালু হলে ব্রাউজারে যান: **http://localhost:3000**

---

### 🔧 ম্যানুয়াল সেটআপ

যদি আপনি ম্যানুয়ালি সেটআপ করতে চান:

```bash
# ১. প্রজেক্ট ডিরেক্টরিতে যান
cd business-management-app

# ২. ডিপেন্ডেন্সি ইনস্টল করুন
npm install

# ৩. ডেভেলপমেন্ট সার্ভার চালু করুন
npm run dev
```

ব্রাউজারে যান: **http://localhost:3000**

---

### 🏭 প্রোডাকশন বিল্ড

```bash
# প্রোডাকশন বিল্ড তৈরি করুন
npm run build

# প্রোডাকশন সার্ভার চালু করুন
npm start
```

---

## 📜 স্ক্রিপ্টস

| কমান্ড          | বিবরণ                                                |
| --------------- | ---------------------------------------------------- |
| `npm run dev`   | ডেভেলপমেন্ট সার্ভার চালু করে (http://localhost:3000) |
| `npm run build` | প্রোডাকশনের জন্য অ্যাপ বিল্ড করে                     |
| `npm start`     | প্রোডাকশন সার্ভার চালু করে                           |
| `npm run lint`  | ESLint দিয়ে কোড চেক করে                             |

---

## 🏗️ অ্যাপ আর্কিটেকচার

### ডেটা ফ্লো (Data Flow)

```
┌─────────────────┐     ┌──────────────────┐     ┌─────────────────┐
│   UI Components │────▶│  Server Actions  │────▶│   API Routes    │
│  (React Client) │     │  (sale.actions)  │     │  (/api/sales/*) │
└─────────────────┘     └──────────────────┘     └────────┬────────┘
         ▲                                                │
         │                                                ▼
         │                                       ┌─────────────────┐
         │                                       │    Services     │
         │                                       │ (sale.service)  │
         │                                       └────────┬────────┘
         │                                                │
         │                                                ▼
         │                                       ┌─────────────────�
         └───────────────────────────────────────│   Database      │
                                                 │   (SQLite)      │
                                                 └─────────────────┘
```

### লেয়ার বিবরণ

| লেয়ার       | ফাইল          | দায়িত্ব                     |
| ------------ | ------------- | ---------------------------- |
| **UI**       | `components/` | ব্যবহারকারীর সাথে যোগাযোগ    |
| **Actions**  | `actions/`    | সার্ভার-সাইড ফর্ম হ্যান্ডলিং |
| **API**      | `app/api/`    | RESTful API এন্ডপয়েন্ট      |
| **Services** | `services/`   | বিজনেস লজিক                  |
| **Database** | `lib/db.ts`   | ডেটাবেস অপারেশন              |
| **Types**    | `types/`      | TypeScript টাইপ ডেফিনিশন     |

---

## 📂 ফোল্ডার বিবরণ

### `src/components/layout/`

অ্যাপের মূল লেআউট কম্পোনেন্ট — সাইডবার, হেডার, মোবাইল নেভিগেশন, থিম টগল ইত্যাদি।

### `src/components/modules/`

ফিচার-স্পেসিফিক কম্পোনেন্ট:

- **Dashboard** — মূল ড্যাশবোর্ড ভিউ
- **SalesTable** — বিক্রয় ডেটা টেবিল
- **SaleModal** — বিক্রয় যোগ/সম্পাদনা মোডাল
- **StatsCard** — পরিসংখ্যান কার্ড
- **ReportChart** — চার্ট কম্পোনেন্ট
- **SalesFilters** — ফিল্টারিং কম্পোনেন্ট
- **SalesPagination** — পেজিনেশন কম্পোনেন্ট

### `src/components/ui/`

shadcn/ui থেকে প্রাপ্ত পুনরায় ব্যবহারযোগ্য UI কম্পোনেন্ট — বাটন, ফর্ম, ডায়ালগ, টেবিল ইত্যাদি।

---

## 🔌 অ্যাপি এন্ডপয়েন্টস

### Sales API

| মেথড     | এন্ডপয়েন্ট      | বিবরণ                                      |
| -------- | ---------------- | ------------------------------------------ |
| `GET`    | `/api/sales`     | সকল বিক্রয় তালিকা (ফিল্টার ও পেজিনেশন সহ) |
| `POST`   | `/api/sales`     | নতুন বিক্রয় তৈরি করুন                     |
| `GET`    | `/api/sales/:id` | নির্দিষ্ট বিক্রয় দেখুন                    |
| `PUT`    | `/api/sales/:id` | বিক্রয় আপডেট করুন                         |
| `DELETE` | `/api/sales/:id` | বিক্রয় মুছে ফেলুন                         |

### Query Parameters (GET /api/sales)

| প্যারামিটার  | টাইপ   | বিবরণ                     | উদাহরণ                  |
| ------------ | ------ | ------------------------- | ----------------------- |
| `page`       | number | পেজ নম্বর                 | `?page=1`               |
| `limit`      | number | প্রতি পেজে আইটেম          | `?limit=20`             |
| `year`       | string | বছর দিয়ে ফিল্টার         | `?year=2026`            |
| `monthIndex` | string | মাস দিয়ে ফিল্টার (1-12)  | `?monthIndex=6`         |
| `startDate`  | string | শুরুর তারিখ               | `?startDate=2026-01-01` |
| `endDate`    | string | শেষ তারিখ                 | `?endDate=2026-12-31`   |
| `q`          | string | অনুসন্ধান (কাস্টমার/পণ্য) | `?q=রহিম`               |
| `location`   | string | অবস্থান দিয়ে ফিল্টার     | `?location=ঢাকা`        |

---

## 🤝 অবদান করুন

অবদান স্বাগতম! অনুগ্রহ করে এই ধাপগুলো অনুসরণ করুন:

1. **Fork** করুন এই রিপোজিটরি
2. **Feature ব্রাঞ্চ** তৈরি করুন: `git checkout -b feature/amazing-feature`
3. **Commit** করুন: `git commit -m 'Add amazing feature'`
4. **Push** করুন: `git push origin feature/amazing-feature`
5. **Pull Request** খুলুন

---

## 📝 লাইসেন্স

এই প্রজেক্টটি প্রাইভেট এবং কপিরাইট সুরক্ষিত।

---

## 📞 যোগাযোগ

কোনো প্রশ্ন বা সাহায্যের প্রয়োজন হলে ডেভেলপারের সাথে যোগাযোগ করুন।

---

<p align="center">
  Next.js দিয়ে তৈরি | Zuvior Business Management App v0.1.0
</p>
