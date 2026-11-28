import { createContext, useCallback, useContext, useMemo, useState, type ReactNode } from 'react';
import styles from './shards.module.css';

/**
 * Hidden easter egg: three faint triangles in the hero, the skills section and the footer.
 * Hovering one turns it gold. When all three are found, each spot shows the three
 * triangles joined together. It is decorative only (hidden from screen readers and Tab).
 */

export type ShardId = 'hero' | 'skills' | 'footer';
const ALL: ShardId[] = ['hero', 'skills', 'footer'];

interface ShardsState {
  found: ReadonlySet<ShardId>;
  find: (id: ShardId) => void;
  complete: boolean;
}

const ShardsContext = createContext<ShardsState | null>(null);

export function ShardsProvider({ children }: { children: ReactNode }) {
  const [found, setFound] = useState<ReadonlySet<ShardId>>(() => new Set());

  const find = useCallback((id: ShardId) => {
    setFound((prev) => {
      if (prev.has(id)) return prev;
      const next = new Set(prev).add(id);
      if (next.size === ALL.length) {
        console.info(
          '%c▲ All three pieces found. Courage, wisdom and power — thanks for exploring.',
          'color: #e9b949; font-weight: 600',
        );
      }
      return next;
    });
  }, []);

  const value = useMemo(
    () => ({ found, find, complete: found.size === ALL.length }),
    [found, find],
  );
  return <ShardsContext.Provider value={value}>{children}</ShardsContext.Provider>;
}

function useShards(): ShardsState {
  const ctx = useContext(ShardsContext);
  if (!ctx) throw new Error('useShards must be used inside <ShardsProvider>');
  return ctx;
}

const Triangle = () => (
  <svg viewBox="0 0 10 9" aria-hidden="true" focusable="false">
    <polygon points="5,0 10,9 0,9" />
  </svg>
);

/** The three triangles joined: each one slides in from its own side, then glows. */
const AssembledSet = () => (
  <svg className={styles.set} viewBox="0 0 20 18" data-triforce="complete" focusable="false">
    <polygon className={styles.top} points="10,0 15,9 5,9" />
    <polygon className={styles.left} points="5,9 10,18 0,18" />
    <polygon className={styles.right} points="15,9 20,18 10,18" />
  </svg>
);

/** One hidden triangle. Turns gold when the mouse passes over it; becomes the full set at the end. */
export function Shard({ id, className = '' }: { id: ShardId; className?: string | undefined }) {
  const { found, find, complete } = useShards();
  return (
    <span
      className={`${styles.shard} ${className}`}
      data-shard={id}
      data-found={found.has(id)}
      data-complete={complete}
      aria-hidden="true"
      onPointerEnter={() => find(id)}
    >
      {complete ? <AssembledSet /> : <Triangle />}
    </span>
  );
}

/** The footer triangle, placed inline after the copyright text. */
export function FooterShard() {
  return <Shard id="footer" className={styles.inline} />;
}
