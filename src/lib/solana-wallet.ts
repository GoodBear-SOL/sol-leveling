import { useCallback, useEffect, useState } from "react";

export type WalletProvider = {
  isPhantom?: boolean;
  isSolflare?: boolean;
  isBackpack?: boolean;
  publicKey?: { toString(): string; toBase58?: () => string } | string | null;
  connect: (opts?: { onlyIfTrusted?: boolean }) => Promise<{ publicKey?: { toString(): string; toBase58?: () => string } | string }>;
  disconnect?: () => Promise<void>;
  on?: (event: string, cb: (...args: unknown[]) => void) => void;
  off?: (event: string, cb: (...args: unknown[]) => void) => void;
};

export type DetectedWallet = {
  id: string;
  name: string;
  provider: WalletProvider;
};

type WalletWindow = Window & {
  phantom?: { solana?: WalletProvider };
  solflare?: WalletProvider;
  backpack?: WalletProvider;
  solana?: WalletProvider;
};

function keyOf(value: WalletProvider["publicKey"] | undefined): string | null {
  if (!value) return null;
  if (typeof value === "string") return value;
  if (typeof value.toBase58 === "function") return value.toBase58();
  const text = value.toString();
  if (!text || text === "[object Object]") return null;
  return text;
}

export function shortKey(key: string): string {
  if (key.length <= 10) return key;
  return `${key.slice(0, 4)}…${key.slice(-4)}`;
}

export function detectWallets(): DetectedWallet[] {
  if (typeof window === "undefined") return [];
  const w = window as WalletWindow;
  const list: DetectedWallet[] = [];
  const phantom = w.phantom?.solana;
  if (phantom?.isPhantom) list.push({ id: "phantom", name: "Phantom", provider: phantom });
  if (w.solflare?.isSolflare) list.push({ id: "solflare", name: "Solflare", provider: w.solflare });
  if (w.backpack) list.push({ id: "backpack", name: "Backpack", provider: w.backpack });
  const injected = w.solana;
  if (injected && !list.some((item) => item.provider === injected)) {
    const name = injected.isPhantom ? "Phantom" : injected.isSolflare ? "Solflare" : injected.isBackpack ? "Backpack" : "Browser wallet";
    list.push({ id: "injected", name, provider: injected });
  }
  return list;
}

export function phantomBrowseHref(): string | null {
  if (typeof window === "undefined") return null;
  const target = encodeURIComponent(window.location.href);
  const ref = encodeURIComponent(window.location.origin);
  return `https://phantom.app/ul/browse/${target}?ref=${ref}`;
}

export function useSolanaWallet() {
  const [wallets, setWallets] = useState<DetectedWallet[]>([]);
  const [publicKey, setPublicKey] = useState<string | null>(null);
  const [walletName, setWalletName] = useState<string | null>(null);
  const [connecting, setConnecting] = useState(false);
  const [error, setError] = useState<string | null>(null);
  const [ready, setReady] = useState(false);

  const refresh = useCallback(() => {
    setWallets(detectWallets());
    setReady(true);
  }, []);

  useEffect(() => {
    refresh();
    const onInit = () => refresh();
    window.addEventListener("solana#initialized", onInit);
    window.addEventListener("focus", refresh);
    const found = detectWallets();
    void (async () => {
      for (const wallet of found) {
        try {
          const res = await wallet.provider.connect({ onlyIfTrusted: true });
          const key = keyOf(wallet.provider.publicKey) ?? keyOf(res?.publicKey ?? null);
          if (key) {
            setPublicKey(key);
            setWalletName(wallet.name);
            return;
          }
        } catch {
          // Not previously approved in this browser. A click will prompt.
        }
      }
    })();
    return () => {
      window.removeEventListener("solana#initialized", onInit);
      window.removeEventListener("focus", refresh);
    };
  }, [refresh]);

  const connect = useCallback(async (id: string) => {
    const wallet = detectWallets().find((item) => item.id === id);
    if (!wallet) {
      setError("That wallet is no longer available in this browser.");
      refresh();
      return;
    }
    setConnecting(true);
    setError(null);
    try {
      const res = await wallet.provider.connect();
      const key = keyOf(wallet.provider.publicKey) ?? keyOf(res?.publicKey ?? null);
      if (!key) throw new Error("The wallet did not return an address.");
      setPublicKey(key);
      setWalletName(wallet.name);
      const onChange = (...args: unknown[]) => {
        const next = args[0];
        if (!next) {
          setPublicKey(null);
          setWalletName(null);
          return;
        }
        const asKey = keyOf(next as WalletProvider["publicKey"]);
        if (asKey) setPublicKey(asKey);
      };
      wallet.provider.on?.("accountChanged", onChange);
      wallet.provider.on?.("disconnect", () => {
        setPublicKey(null);
        setWalletName(null);
      });
    } catch (err) {
      const message = err instanceof Error ? err.message : "The wallet closed the request.";
      setError(message);
    } finally {
      setConnecting(false);
    }
  }, [refresh]);

  const disconnect = useCallback(async () => {
    const found = detectWallets();
    await Promise.all(
      found.map(async (wallet) => {
        try {
          await wallet.provider.disconnect?.();
        } catch {
          // Already disconnected.
        }
      }),
    );
    setPublicKey(null);
    setWalletName(null);
    setError(null);
  }, []);

  return { wallets, publicKey, walletName, connecting, error, ready, connect, disconnect, refresh };
}
