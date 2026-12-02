import { site } from "@/content/site";
import { beautyBar } from "@/content/beautyBar";

/** Minimal footer used while the site is in "lash business only" mode. */
export default function BeautyBarFooter() {
  return (
    <footer className="border-t border-ivory/20 bg-ink">
      <div className="mx-auto flex max-w-7xl flex-col items-center justify-between gap-3 px-5 py-8 text-sm text-smoke md:flex-row md:px-10">
        <p>© 2026 {beautyBar.name}. All Rights Reserved.</p>
        <p>
          Website Designed &amp; Managed by{" "}
          <a
            href={site.agency.url}
            target="_blank"
            rel="noopener noreferrer"
            className="text-ivory/80 underline decoration-champagne/50 underline-offset-4 hover:text-champagne"
          >
            {site.agency.name}
          </a>
        </p>
      </div>
    </footer>
  );
}
