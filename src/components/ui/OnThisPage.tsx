import type { DocumentHeading } from '../../lib/headings';

/**
 * "On this page" contents for long documents: sticky beside the article on
 * large screens, hidden below `lg` and in print.
 *
 * Ported from iyanski/betterlocalgov a7ed478, restyled with our kapwa/gray
 * tokens instead of upstream's editorial palette.
 */
export default function OnThisPage({
  headings,
}: {
  headings: DocumentHeading[];
}) {
  return (
    <aside className="hidden print:hidden lg:block lg:sticky lg:top-[calc(var(--header-height,0px)+2rem)] lg:max-h-[calc(100vh-var(--header-height,0px)-4rem)] lg:overflow-y-auto">
      <nav
        aria-labelledby="on-this-page"
        className="border-t-2 border-kapwa-brand-900 pt-4"
      >
        <span
          id="on-this-page"
          className="text-xs font-semibold uppercase tracking-wider text-kapwa-brand-900"
        >
          On this page
        </span>
        <ul className="mt-4 space-y-3 text-sm">
          {headings.map((heading, i) => (
            <li key={`${heading.id}-${i}`}>
              <a
                href={`#${heading.id}`}
                className="text-gray-700 no-underline hover:text-kapwa-brand-900 hover:underline"
              >
                {heading.text}
              </a>
            </li>
          ))}
        </ul>
      </nav>
    </aside>
  );
}
