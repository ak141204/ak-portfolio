"use client";

export function PrintButton() {
  return (
    <button
      type="button"
      onClick={() => window.print()}
      className="inline-flex items-center justify-center gap-2 rounded-md bg-navy px-5 py-3 text-sm font-medium tracking-tight text-white transition-colors hover:bg-accent"
    >
      <svg
        width="16"
        height="16"
        viewBox="0 0 16 16"
        fill="none"
        aria-hidden="true"
      >
        <path
          d="M4.5 6V2.5H11.5V6M4.5 11.5H3C2.44772 11.5 2 11.0523 2 10.5V7.5C2 6.94772 2.44772 6.5 3 6.5H13C13.5523 6.5 14 6.94772 14 7.5V10.5C14 11.0523 13.5523 11.5 13 11.5H11.5M4.5 9.5H11.5V13.5H4.5V9.5Z"
          stroke="currentColor"
          strokeWidth="1.3"
          strokeLinecap="round"
          strokeLinejoin="round"
        />
      </svg>
      Print / Save as PDF
    </button>
  );
}
