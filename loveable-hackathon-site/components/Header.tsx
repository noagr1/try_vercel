export default function Header() {
  return (
    <header className="bg-white border-b">
      <div className="container py-4 flex items-center justify-between">
        <div className="flex items-center gap-3">
          <div className="w-8 h-8 rounded-full bg-blue-600" />
          <span className="font-semibold">האקתון Loveable</span>
        </div>
        <nav className="flex gap-4 text-sm">
          <a href="#about" className="hover:underline">על האירוע</a>
          <a href="#lectures" className="hover:underline">הרצאות מקדימות</a>
          <a href="#schedule" className="hover:underline">לו"ז</a>
          <a href="#register" className="hover:underline">הרשמה</a>
          <a href="#faq" className="hover:underline">שאלות נפוצות</a>
        </nav>
      </div>
    </header>
  );
}
