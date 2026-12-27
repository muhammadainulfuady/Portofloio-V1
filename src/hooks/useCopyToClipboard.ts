import { useCallback, useEffect, useState } from "react";

/**
 * Copies text to clipboard and exposes a transient copied indicator.
 */
export function useCopyToClipboard(resetDelayMs = 2000) {
  const [copied, setCopied] = useState(false);

  useEffect(() => {
    if (!copied) return;
    const timer = window.setTimeout(() => setCopied(false), resetDelayMs);
    return () => window.clearTimeout(timer);
  }, [copied, resetDelayMs]);

  const copy = useCallback(async (text: string) => {
    try {
      await navigator.clipboard.writeText(text);
      setCopied(true);
    } catch {
      setCopied(false);
    }
  }, []);

  return { copied, copy };
}
