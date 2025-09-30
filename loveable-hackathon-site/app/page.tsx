import Header from "@/components/Header";
import RegistrationForm from "@/components/RegistrationForm";
import Schedule from "@/components/Schedule";

export default function Home() {
  return (
    <main>
      <Header />
      <section className="container my-10">
        <div className="card">
          <h1 className="h1 mb-2">האקתון בין-מחלקתי: פיתוח אפליקציות עם Loveable</h1>
          <p className="text-gray-700 leading-8">
            ההאקתון מאחד סטודנטים.יות מהמחלקה למדעי המידע ובינה מלאכותית יישומית יחד עם סטודנטים.יות מהמחלקה לניהול,
            ליצירת פתרונות חדשניים באמצעות Loveable (ובמידת הצורך שילוב Claude לפרויקטים עם Backend).
          </p>
          <ul className="list-disc pr-6 mt-4 space-y-2">
            <li>קבוצות של 4–6 משתתפים.ות</li>
            <li>36 שעות עבודה בקמפוס</li>
            <li>סיום בדמו חי או סרטון בפני פאנל שיפוט</li>
          </ul>
        </div>
      </section>

      <section id="lectures" className="container my-8">
        <div className="card">
          <h2 className="h2 mb-4">הרצאות מקדימות (כשבוע לפני)</h2>
          <ul className="list-disc pr-6 space-y-2">
            <li><b>Loveable / Claude:</b> מבוא לכלים, זרימת עבודה, דגשים לפיתוח מהיר (Claude רק אם צריך Backend).</li>
            <li><b>Design Thinking:</b> הגדרת משתמשים, כאבים, ערך, ותרחישי שימוש.</li>
            <li><b>Pitching:</b> מבנה דקת פיץ', הדגמה אפקטיבית, Storytelling.</li>
          </ul>
        </div>
      </section>

      <Schedule />

      <section id="about" className="container my-8">
        <div className="card">
          <h2 className="h2 mb-4">מטרות</h2>
          <ul className="list-disc pr-6 space-y-2">
            <li>יישום ידע תיאורטי בפרויקט מעשי</li>
            <li>שיתופי פעולה בין-תחומיים</li>
            <li>פיתוח יצירתיות וחדשנות</li>
            <li>שיפור מיומנויות הצגה ושיווק רעיונות</li>
          </ul>
        </div>
      </section>

      <section id="register" className="container my-8">
        <RegistrationForm />
      </section>

      <section id="faq" className="container my-10">
        <div className="card">
          <h2 className="h2 mb-4">שאלות פתוחות וצרכים</h2>
          <ul className="list-disc pr-6 space-y-2">
            <li>האם דרוש מנוי Loveable מיוחד עבור כלל המשתתפים?</li>
            <li>האם יש צורך בחשבונות Claude עבור פתרונות Backend?</li>
            <li>מבנה פאנל השיפוט – אקדמי בלבד או בשיתוף התעשייה?</li>
            <li>פרסים/תמריצים לזוכים</li>
            <li>לוגיסטיקה: מרחבי עבודה, כיבוד, ציוד, Wi‑Fi</li>
          </ul>
        </div>
      </section>

      <footer className="container my-10 text-sm text-gray-500">
        © {new Date().getFullYear()} האקתון Loveable – אוניברסיטה
      </footer>
    </main>
  );
}
