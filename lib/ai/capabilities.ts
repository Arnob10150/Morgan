/**
 * Decides whether this device should attempt the semantic engine at all.
 *
 * The assistant must never break: if anything here says no, the widget keeps
 * using its original keyword answers and the visitor sees no error.
 */

type NetworkInformation = {
  effectiveType?: string;
  saveData?: boolean;
};

type NavigatorWithConnection = Navigator & {
  connection?: NetworkInformation;
  deviceMemory?: number;
};

export type CapabilityVerdict = {
  supported: boolean;
  /** True when the download is large enough that we should ask first. */
  shouldConfirm: boolean;
  reason?: string;
};

/** Approximate download for the embedding model, shown in the consent prompt. */
export const MODEL_DOWNLOAD_MB = 23;

export function detectCapabilities(): CapabilityVerdict {
  if (typeof window === "undefined") {
    return { supported: false, shouldConfirm: false, reason: "server" };
  }

  if (typeof WebAssembly === "undefined") {
    return { supported: false, shouldConfirm: false, reason: "no-wasm" };
  }

  const navigatorWithConnection = navigator as NavigatorWithConnection;
  const connection = navigatorWithConnection.connection;

  // Respect an explicit data-saver request without argument.
  if (connection?.saveData) {
    return { supported: false, shouldConfirm: false, reason: "save-data" };
  }

  // A 23 MB download on 2G is not a reasonable thing to start.
  if (connection?.effectiveType && /(^|-)2g$/.test(connection.effectiveType)) {
    return { supported: false, shouldConfirm: false, reason: "slow-network" };
  }

  // Very low-memory devices risk an out-of-memory tab crash.
  if (typeof navigatorWithConnection.deviceMemory === "number" && navigatorWithConnection.deviceMemory < 1) {
    return { supported: false, shouldConfirm: false, reason: "low-memory" };
  }

  const onCellular = connection?.effectiveType === "3g";
  return { supported: true, shouldConfirm: onCellular };
}
