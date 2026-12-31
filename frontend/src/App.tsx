import { BootstrapOverviewPage } from '@presentation/pages/BootstrapOverviewPage';
import { AppProvider } from '@presentation/providers/AppProvider';

export function App() {
  return (
    <AppProvider>
      <BootstrapOverviewPage />
    </AppProvider>
  );
}
