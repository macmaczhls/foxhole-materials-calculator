/** Simple shield mark — Rec I1 when a light asset is easy; no separate logo file. */
function BrandMark() {
  return (
    <svg
      width="40"
      height="40"
      viewBox="0 0 40 40"
      fill="none"
      xmlns="http://www.w3.org/2000/svg"
      aria-hidden="true"
      className="shrink-0"
    >
      <path
        d="M20 3.5L33 9.5V19c0 8.5-5.5 14.8-13 17.5C12.5 33.8 7 27.5 7 19V9.5L20 3.5Z"
        stroke="currentColor"
        strokeWidth="1.75"
        className="text-muted-200"
      />
      <path
        d="M20 11c-3.2 0-5.5 2.1-5.5 5.2 0 2.4 1.3 3.8 3.2 5.1l.6.4v3.8h3.4v-3.8l.6-.4c1.9-1.3 3.2-2.7 3.2-5.1C25.5 13.1 23.2 11 20 11Z"
        fill="currentColor"
        className="text-muted-200"
      />
    </svg>
  );
}

export function BrandHeader() {
  return (
    <header className="px-6 pt-6 pb-2">
      <div className="flex items-center gap-3">
        <BrandMark />
        <div>
          <h1 className="text-xl font-semibold tracking-tight text-[var(--text)] sm:text-2xl">
            Foxhole Materials Calculator
          </h1>
          <p className="mt-0.5 text-sm text-muted-400">
            Plan crafts · count stock · pick recipes
          </p>
        </div>
      </div>
    </header>
  );
}
