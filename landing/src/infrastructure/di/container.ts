import { CopySnippetUseCase } from '@application/useCases/CopySnippetUseCase';
import { GetLandingContentUseCase } from '@application/useCases/GetLandingContentUseCase';
import { SwitchLocaleUseCase } from '@application/useCases/SwitchLocaleUseCase';
import { ToggleThemeUseCase } from '@application/useCases/ToggleThemeUseCase';
import { NavigatorClipboardAdapter } from '@infrastructure/clipboard/NavigatorClipboardAdapter';
import { LocalizedLandingContentRepository } from '@infrastructure/repositories/LocalizedLandingContentRepository';
import { BrowserLocaleStorage } from '@infrastructure/storage/BrowserLocaleStorage';
import { BrowserThemeStorage } from '@infrastructure/storage/BrowserThemeStorage';

const contentRepository = new LocalizedLandingContentRepository();
const themeStorage = new BrowserThemeStorage();
const localeStorage = new BrowserLocaleStorage();
const clipboardAdapter = new NavigatorClipboardAdapter();

export const container = {
  getLandingContent: new GetLandingContentUseCase(contentRepository),
  toggleTheme: new ToggleThemeUseCase(themeStorage),
  switchLocale: new SwitchLocaleUseCase(localeStorage),
  copySnippet: new CopySnippetUseCase(clipboardAdapter),
} as const;
