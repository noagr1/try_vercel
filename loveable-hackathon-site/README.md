# Loveable Hackathon – Landing & Registration (Hebrew, RTL)

אתר נחיתה רשמי להאקתון בין-מחלקתי (מדעי המידע/בינה מלאכותית יישומית וניהול), מוכן לפריסה על **Vercel**.

## Features
- Next.js (App Router) + Tailwind
- RTL מלא בעברית
- טופס הרשמה עם שמירה ל-localStorage והורדה כ-CSV
- אפשרות *אופציונלית* להעברת הרשמות ל-webhook בצד שרת (`/api/register`) אם מגדירים `WEBHOOK_URL`

## Deploy (Vercel)
1. Fork/Clone → העלו ל-GitHub.
2. בחרו ב-**Vercel → New Project → Import** את הריפו.
3. אם תרצו webhook צד-שרת: הגדירו Variable בשם `WEBHOOK_URL` ליעד שלכם (למשל Google Apps Script).
4. Deploy.

## פיתוח מקומי
```bash
pnpm i # או npm i / yarn
pnpm dev # או npm run dev
```

## ייצוא הרשמות
בלחיצה על "ייצוא ל-CSV" בדף, תרד אליכם הורדה של כל הרשומות שנשמרו בדפדפן.
