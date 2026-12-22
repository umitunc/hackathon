import { useCallback, useState } from 'react';
import { useOptionalToast } from 'truncgil-uxigl';
import { container } from '@infrastructure/di/container';

export function useCopySnippet(toastTitle: string, resetMs = 2000) {
  const toast = useOptionalToast();
  const [copiedKey, setCopiedKey] = useState<string | null>(null);

  const copyText = useCallback(
    async (key: string, text: string) => {
      const ok = await container.copySnippet.execute(text);
      if (ok) {
        setCopiedKey(key);
        toast?.notify({ title: toastTitle, tone: 'success' });
        window.setTimeout(() => {
          setCopiedKey((prev) => (prev === key ? null : prev));
        }, resetMs);
      }
    },
    [resetMs, toast, toastTitle],
  );

  return { copiedKey, copyText };
}
