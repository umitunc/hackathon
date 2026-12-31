import { createContext, useContext, type ReactNode } from 'react';
import { container as defaultContainer, type AppContainer } from '@infrastructure/di/container';

const ContainerContext = createContext<AppContainer>(defaultContainer);

export interface ContainerProviderProps {
  readonly children: ReactNode;
  readonly container?: AppContainer;
}

export function ContainerProvider({
  children,
  container = defaultContainer,
}: ContainerProviderProps) {
  return <ContainerContext.Provider value={container}>{children}</ContainerContext.Provider>;
}

export function useContainer(): AppContainer {
  return useContext(ContainerContext);
}
