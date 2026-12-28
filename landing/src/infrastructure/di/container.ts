import { CopySnippetUseCase } from '@application/useCases/CopySnippetUseCase';
import { GetCommandCenterSnapshotUseCase } from '@application/useCases/GetCommandCenterSnapshotUseCase';
import { GetLandingContentUseCase } from '@application/useCases/GetLandingContentUseCase';
import { SwitchLocaleUseCase } from '@application/useCases/SwitchLocaleUseCase';
import { ToggleThemeUseCase } from '@application/useCases/ToggleThemeUseCase';
import { NavigatorClipboardAdapter } from '@infrastructure/clipboard/NavigatorClipboardAdapter';
import { LocalizedLandingContentRepository } from '@infrastructure/repositories/LocalizedLandingContentRepository';
import { MockCommandCenterRepository } from '@infrastructure/repositories/MockCommandCenterRepository';
import { BrowserLocaleStorage } from '@infrastructure/storage/BrowserLocaleStorage';
import { BrowserThemeStorage } from '@infrastructure/storage/BrowserThemeStorage';

const contentRepository = new LocalizedLandingContentRepository();
const commandCenterRepository = new MockCommandCenterRepository();
const themeStorage = new BrowserThemeStorage();
const localeStorage = new BrowserLocaleStorage();
const clipboardAdapter = new NavigatorClipboardAdapter();

export const container = {
  getLandingContent: new GetLandingContentUseCase(contentRepository),
  getCommandCenterSnapshot: new GetCommandCenterSnapshotUseCase(
    commandCenterRepository,
  ),
  toggleTheme: new ToggleThemeUseCase(themeStorage),
  switchLocale: new SwitchLocaleUseCase(localeStorage),
  copySnippet: new CopySnippetUseCase(clipboardAdapter),
} as const;
