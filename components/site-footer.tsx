import { credits, org } from "@/lib/content";
import { Tibeb } from "@/components/tibeb";

export function SiteFooter() {
  return (
    <footer className="bg-bg">
      <Tibeb height={14} />
      <div className="mx-auto grid max-w-[1400px] gap-10 px-4 py-14 sm:px-8 md:grid-cols-[1.4fr_1fr]">
        <div>
          <p className="display text-3xl">EESA</p>
          <p className="mt-3 max-w-sm text-sm leading-relaxed text-muted">{org.name} at Harvard College.</p>
          <ul className="mt-6 flex flex-wrap gap-x-6 gap-y-2 text-sm">
            <li>
              <a href={org.instagram} target="_blank" rel="noopener noreferrer" className="text-muted hover:text-accent">
                Instagram
              </a>
            </li>
            <li>
              <a href={org.soco} target="_blank" rel="noopener noreferrer" className="text-muted hover:text-accent">
                Harvard SOCO page
              </a>
            </li>
            <li>
              <a href={org.contact} target="_blank" rel="noopener noreferrer" className="text-muted hover:text-accent">
                Contact
              </a>
            </li>
          </ul>
        </div>
        <details className="text-sm text-muted">
          <summary className="cursor-pointer font-medium text-text">Photo credits</summary>
          <p className="mt-3">Sample photos from Wikimedia Commons until the board adds its own.</p>
          <ul className="mt-3 grid gap-1">
            {credits.map((c) => (
              <li key={c.file}>
                {c.file}: {c.by}, {c.license}
              </li>
            ))}
          </ul>
        </details>
      </div>
      <div className="mx-auto max-w-[1400px] px-4 pb-8 text-xs text-muted sm:px-8">© {new Date().getFullYear()} Harvard EESA</div>
    </footer>
  );
}
