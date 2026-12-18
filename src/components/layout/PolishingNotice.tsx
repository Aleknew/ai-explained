export function PolishingNotice() {
  return (
    <aside className="mb-8 rounded-lg border border-amber-200 bg-amber-50/60 px-5 py-3 text-sm">
      <p className="flex items-center gap-2">
        <span className="inline-flex items-center rounded-full bg-amber-100 px-2 py-0.5 text-[10px] font-semibold uppercase tracking-wide text-amber-800 ring-1 ring-inset ring-amber-200">
          Дорабатывается
        </span>
        <span className="font-semibold text-foreground">
          Эта глава всё ещё дорабатывается
        </span>
      </p>
      <p className="mt-1.5 text-muted">
        Её уже можно читать, но она пока не доведена до уровня, когда её
        полностью понимает мой 11-летний ребёнок — я планирую её улучшить.
      </p>
    </aside>
  );
}
