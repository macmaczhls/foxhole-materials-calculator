export const GITHUB_ISSUES_URL =
  "https://github.com/macmaczhls/foxhole-materials-calculator/issues";

export function FeedbackFooter() {
  return (
    <footer className="px-4 py-3 pb-36 text-center text-xs text-muted-400 lg:pb-3">
      <a
        href={GITHUB_ISSUES_URL}
        target="_blank"
        rel="noopener noreferrer"
        className="text-muted-400 underline-offset-2 hover:text-muted-300 hover:underline"
      >
        Report a bug or suggest an enhancement
      </a>
    </footer>
  );
}
