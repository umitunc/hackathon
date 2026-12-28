import { useMemo, useState } from 'react';
import type {
  CommandCenterSnapshot,
  CommandCenterSnapshotScope,
} from '@domain/entities/CommandCenter';
import { container } from '@infrastructure/di/container';

export interface UseCommandCenterResult {
  readonly scope: CommandCenterSnapshotScope;
  readonly snapshot: CommandCenterSnapshot;
  readonly setScope: (nextScope: CommandCenterSnapshotScope) => void;
}

export function useCommandCenter(): UseCommandCenterResult {
  const [scope, setScope] = useState<CommandCenterSnapshotScope>({ role: 'admin' });

  const snapshot = useMemo(
    () => container.getCommandCenterSnapshot.execute(scope),
    [scope],
  );

  return { scope, snapshot, setScope };
}
