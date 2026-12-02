import { useEffect, useRef } from 'react';
import { SHORTCUT_GROUPS } from '../utils/keyboard.ts';
import { Keyboard, X } from 'lucide-react';

interface ShortcutsModalProps {
  open: boolean;
  onClose: () => void;
}

export function ShortcutsModal({ open, onClose }: ShortcutsModalProps) {
  const closeButtonRef = useRef<HTMLButtonElement | null>(null);

  useEffect(() => {
    if (open) {
      closeButtonRef.current?.focus();
    }
  }, [open]);

  if (!open) return null;

  return (
    <div
      className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-[var(--color-backdrop)] backdrop-blur-[1px]"
      role="dialog"
      aria-modal="true"
      aria-labelledby="shortcuts-modal-title"
      onClick={(e) => {
        if (e.target === e.currentTarget) onClose();
      }}
    >
      <div className="w-full max-w-2xl max-h-[88vh] bg-[var(--color-bg)] border border-[var(--color-border-ink)] flex flex-col overflow-hidden">
        {/* Modal Header */}
        <div className="px-5 py-4 border-b border-[var(--color-border)] bg-[var(--color-surface)] flex items-center justify-between gap-4">
          <div className="flex items-center gap-2.5">
            <Keyboard className="w-5 h-5 text-[var(--color-accent)] shrink-0" aria-hidden="true" />
            <div>
              <p className="text-[10.5px] uppercase tracking-[0.16em] text-[var(--color-accent)] font-semibold">
                Keyboard Navigation
              </p>
              <h2
                id="shortcuts-modal-title"
                className="font-editorial text-xl font-semibold text-[var(--color-text)] leading-tight"
              >
                Keyboard Shortcuts Guide
              </h2>
            </div>
          </div>
          <button
            ref={closeButtonRef}
            type="button"
            onClick={onClose}
            aria-label="Close Keyboard Shortcuts Guide"
            className="p-1.5 border border-[var(--color-border)] bg-[var(--color-bg)] text-[var(--color-text)] hover:bg-[var(--color-inverted-bg)] hover:text-[var(--color-inverted-text)] transition-colors cursor-pointer"
          >
            <X className="w-4 h-4" />
          </button>
        </div>

        {/* Shortcut Groups Grid */}
        <div className="p-5 overflow-y-auto archival-scroll grid grid-cols-1 md:grid-cols-2 gap-5">
          {SHORTCUT_GROUPS.map((group) => (
            <section
              key={group.id}
              className="border border-[var(--color-border)] bg-[var(--color-surface)]/70 p-4"
            >
              <h3 className="text-[11px] uppercase tracking-[0.15em] text-[var(--color-accent)] font-semibold pb-2 border-b border-[var(--color-border)]">
                {group.title}
              </h3>
              <dl className="mt-2.5 divide-y divide-[var(--color-border-subtle)]">
                {group.items.map((item) => (
                  <div
                    key={`${group.id}-${item.label}`}
                    className="py-2 flex items-center justify-between gap-3"
                  >
                    <dt className="text-xs text-[var(--color-text)] leading-snug">
                      {item.label}
                    </dt>
                    <dd className="flex items-center gap-1 shrink-0">
                      {item.keys.map((keyLabel, idx) => (
                        <span key={`${keyLabel}-${idx}`} className="inline-flex items-center gap-1">
                          {idx > 0 && (
                            <span className="text-[10px] text-[var(--color-text-subtle)]" aria-hidden="true">
                              /
                            </span>
                          )}
                          <kbd className="kbd-cap">{keyLabel}</kbd>
                        </span>
                      ))}
                    </dd>
                  </div>
                ))}
              </dl>
            </section>
          ))}
        </div>

        {/* Footer */}
        <div className="px-5 py-3 border-t border-[var(--color-border)] bg-[var(--color-surface)] flex flex-wrap items-center justify-between gap-2 text-xs text-[var(--color-text-muted)]">
          <span>
            Single-key shortcuts automatically pause while typing in Margin Notes.
          </span>
          <button
            type="button"
            onClick={onClose}
            className="px-3.5 py-1.5 text-xs font-medium bg-[var(--color-inverted-bg)] text-[var(--color-inverted-text)] hover:bg-[var(--color-accent)] hover:text-[var(--color-accent-text)] transition-colors cursor-pointer"
          >
            Close
          </button>
        </div>
      </div>
    </div>
  );
}
