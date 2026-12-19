import { WifiOff } from "lucide-react";

export default function ErrorState({ message, onRetry, title = "Something went wrong" }) {
  return (
    <div role="alert" className="flex flex-col items-center gap-3 rounded-md border border-error/30 bg-error-container/40 px-gutter-lg py-section text-center">
      <span className="flex h-12 w-12 items-center justify-center rounded-full bg-error-container text-on-error-container"><WifiOff className="h-6 w-6" aria-hidden="true" /></span>
      <h2 className="font-headline text-headline-sm text-on-surface">{title}</h2>
      <p className="max-w-md font-body text-body-md text-on-error-container">{message}</p>
      {onRetry && (
        <button type="button" onClick={onRetry} className="rounded border border-outline bg-surface-card px-gutter-md py-2 font-label text-label-md text-on-surface transition-colors hover:bg-surface-elevated">
          Try Again
        </button>
      )}
    </div>
  );
}
