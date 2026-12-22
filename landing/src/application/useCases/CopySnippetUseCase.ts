import type { ClipboardPort } from '@domain/ports/ClipboardPort';

export class CopySnippetUseCase {
  constructor(private readonly clipboard: ClipboardPort) {}

  execute(text: string): Promise<boolean> {
    return this.clipboard.copy(text);
  }
}
