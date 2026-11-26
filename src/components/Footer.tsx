import { Instagram, Youtube } from 'lucide-react';

export function Footer() {
  return (
    <footer className="mt-12 border-t border-linen bg-canvas">
      <div className="mx-auto flex max-w-6xl flex-col gap-3 px-3.5 py-6 text-xs text-stone sm:flex-row sm:items-center sm:justify-between sm:px-6">
        <div className="space-y-1">
          <div className="flex items-center gap-2">
            <span className="font-semibold text-ink">
              Broke<span className="text-sage">Finds</span>
            </span>
            <span aria-hidden="true">·</span>
            <span>Built for Indian students</span>
          </div>
          <p className="text-[11px] leading-relaxed text-stone">
            As an affiliate, BrokeFinds earns from qualifying purchases at no
            extra cost to you.
          </p>
        </div>

        <div className="flex items-center gap-3">
          <a
            href="https://www.instagram.com/"
            target="_blank"
            rel="noopener noreferrer"
            className="inline-flex items-center gap-1.5 rounded-full border border-linen bg-surface px-3 py-1.5 text-xs font-medium text-ink transition-colors duration-150 hover:border-sage/40 hover:bg-sand/60"
          >
            <Instagram className="h-3.5 w-3.5 text-sage" />
            <span>Instagram</span>
          </a>
          <a
            href="https://www.youtube.com/"
            target="_blank"
            rel="noopener noreferrer"
            className="inline-flex items-center gap-1.5 rounded-full border border-linen bg-surface px-3 py-1.5 text-xs font-medium text-ink transition-colors duration-150 hover:border-sage/40 hover:bg-sand/60"
          >
            <Youtube className="h-3.5 w-3.5 text-sage" />
            <span>YouTube</span>
          </a>
        </div>
      </div>
    </footer>
  );
}
