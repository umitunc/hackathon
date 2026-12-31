import { CopySnippetUseCase } from '@application/useCases/CopySnippetUseCase';
import { GetCommandCenterSnapshotUseCase } from '@application/useCases/GetCommandCenterSnapshotUseCase';
import { GetConstitutionStudioDataUseCase } from '@application/useCases/GetConstitutionStudioDataUseCase';
import { GetCutoffMonitorSnapshotUseCase } from '@application/useCases/GetCutoffMonitorSnapshotUseCase';
import { GetLandingContentUseCase } from '@application/useCases/GetLandingContentUseCase';
import { GetTransparencyPortalDataUseCase } from '@application/useCases/GetTransparencyPortalDataUseCase';
import { SwitchLocaleUseCase } from '@application/useCases/SwitchLocaleUseCase';
import { ToggleThemeUseCase } from '@application/useCases/ToggleThemeUseCase';
import { NavigatorClipboardAdapter } from '@infrastructure/clipboard/NavigatorClipboardAdapter';
import { LocalizedLandingContentRepository } from '@infrastructure/repositories/LocalizedLandingContentRepository';
import { MockCommandCenterRepository } from '@infrastructure/repositories/MockCommandCenterRepository';
import { MockConstitutionStudioRepository } from '@infrastructure/repositories/MockConstitutionStudioRepository';
import { MockCutoffMonitorRepository } from '@infrastructure/repositories/MockCutoffMonitorRepository';
import { MockTransparencyPortalRepository } from '@infrastructure/repositories/MockTransparencyPortalRepository';
import { BrowserLocaleStorage } from '@infrastructure/storage/BrowserLocaleStorage';
import { BrowserThemeStorage } from '@infrastructure/storage/BrowserThemeStorage';

const contentRepository = new LocalizedLandingContentRepository();
const commandCenterRepository = new MockCommandCenterRepository();
const constitutionStudioRepository = new MockConstitutionStudioRepository();
const cutoffMonitorRepository = new MockCutoffMonitorRepository();
const transparencyPortalRepository = new MockTransparencyPortalRepository();
const themeStorage = new BrowserThemeStorage();
const localeStorage = new BrowserLocaleStorage();
const clipboardAdapter = new NavigatorClipboardAdapter();

export const container = {
  getLandingContent: new GetLandingContentUseCase(contentRepository),
  getCommandCenterSnapshot: new GetCommandCenterSnapshotUseCase(
    commandCenterRepository,
  ),
  getConstitutionStudioData: new GetConstitutionStudioDataUseCase(
    constitutionStudioRepository,
  ),
  getCutoffMonitorSnapshot: new GetCutoffMonitorSnapshotUseCase(
    cutoffMonitorRepository,
  ),
  getTransparencyPortalData: new GetTransparencyPortalDataUseCase(
    transparencyPortalRepository,
  ),
  toggleTheme: new ToggleThemeUseCase(themeStorage),
  switchLocale: new SwitchLocaleUseCase(localeStorage),
  copySnippet: new CopySnippetUseCase(clipboardAdapter),
} as const;
