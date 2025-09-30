'use client';

import { useEffect, useState } from 'react';

type Registration = {
  fullName: string;
  email: string;
  dept: string;
  skills: string;
  notes?: string;
  timestamp: string;
};

export default function RegistrationForm() {
  const [data, setData] = useState<Registration>({
    fullName: "",
    email: "",
    dept: "",
    skills: "",
    notes: "",
    timestamp: new Date().toISOString()
  });
  const [saved, setSaved] = useState(false);
  const [all, setAll] = useState<Registration[]>([]);

  useEffect(() => {
    const raw = localStorage.getItem("registrations");
    if (raw) setAll(JSON.parse(raw));
  }, []);

  function saveLocal(reg: Registration) {
    const next = [reg, ...all];
    setAll(next);
    localStorage.setItem("registrations", JSON.stringify(next));
  }

  async function onSubmit(e: React.FormEvent) {
    e.preventDefault();
    const reg = { ...data, timestamp: new Date().toISOString() };

    // try server-side (optional)
    try {
      const res = await fetch("/api/register", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify(reg)
      });
      if (!res.ok) throw new Error("Serverless route failed");
    } catch {
      // fallback to local storage
      saveLocal(reg);
    }
    setSaved(true);
    setData({ fullName: "", email: "", dept: "", skills: "", notes: "", timestamp: new Date().toISOString() });
    setTimeout(() => setSaved(false), 3000);
  }

  function exportCSV() {
    const rows = [["fullName","email","dept","skills","notes","timestamp"], ...all.map(r => [r.fullName, r.email, r.dept, r.skills, r.notes ?? "", r.timestamp])];
    const csv = rows.map(r => r.map(v => `"${String(v).replace(/"/g,'""')}"`).join(",")).join("\n");
    const blob = new Blob([csv], { type: "text/csv;charset=utf-8" });
    const url = URL.createObjectURL(blob);
    const a = document.createElement("a");
    a.href = url;
    a.download = "registrations.csv";
    a.click();
    URL.revokeObjectURL(url);
  }

  return (
    <div className="card">
      <h2 className="h2 mb-4">הרשמה</h2>
      <form onSubmit={onSubmit} className="grid gap-4">
        <div>
          <label className="label">שם מלא</label>
          <input className="input" value={data.fullName} onChange={e => setData({ ...data, fullName: e.target.value })} required />
        </div>
        <div>
          <label className="label">אימייל</label>
          <input className="input" type="email" value={data.email} onChange={e => setData({ ...data, email: e.target.value })} required />
        </div>
        <div>
          <label className="label">מחלקה</label>
          <select className="input" value={data.dept} onChange={e => setData({ ...data, dept: e.target.value })} required>
            <option value="">בחרו…</option>
            <option>מדעי המידע ובינה מלאכותית יישומית</option>
            <option>ניהול</option>
            <option>אחר</option>
          </select>
        </div>
        <div>
          <label className="label">מיומנויות/תחומי עניין (לדוגמה: UX, דאטה, ניהול מוצר)</label>
          <input className="input" value={data.skills} onChange={e => setData({ ...data, skills: e.target.value })} />
        </div>
        <div>
          <label className="label">הערות</label>
          <textarea className="input" rows={3} value={data.notes} onChange={e => setData({ ...data, notes: e.target.value })} />
        </div>
        <div className="flex gap-3 items-center">
          <button className="btn btn-primary" type="submit">שליחה</button>
          <button className="btn" type="button" onClick={exportCSV}>ייצוא ל-CSV</button>
          {saved && <span className="text-green-700 text-sm">נשמר! (Webhook אופציונלי / local)</span>}
        </div>
      </form>
      {all.length > 0 && (
        <p className="text-sm text-gray-600 mt-3">נשמרו {all.length} הרשמות בדפדפן זה.</p>
      )}
    </div>
  );
}
