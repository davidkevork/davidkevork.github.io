/* ==================== Links ====================
   React port of the source's writeWithLinks: turns email/phone/LinkedIn/
   GitHub/TrackMyLang strings inside plain text into anchors. */

import type { ReactNode } from "react";

const LINKS: [RegExp, string][] = [
  [/davidkevork@gmail\.com/, "mailto:davidkevork@gmail.com"],
  [/(?:\+61\s?|0)421\s?973\s?849/, "tel:+61421973849"],
  [
    /(?:https?:\/\/)?(?:www\.)?linkedin(?:\.com\/in\/david-kevork\/?)?/,
    "https://www.linkedin.com/in/david-kevork/",
  ],
  [/(?:https?:\/\/)?(?:www\.)?github(?:\.com\/davidkevork\/?)?/, "https://github.com/davidkevork"],
  [/(?:https?:\/\/)?(?:www\.)?trackmylang(?:\.com\/?)?/, "https://trackmylang.com/"],
];

const LINK_PATTERN = new RegExp(LINKS.map(([match]) => `(${match.source})`).join("|"), "gi");

/* Applied to every anchor pointing off-site; mailto/tel stay same-tab,
   exactly like the source's openInNewTab policy. */
export const EXTERNAL_LINK_PROPS = { target: "_blank", rel: "noopener" } as const;

export function linkify(text: string): ReactNode[] {
  const parts: ReactNode[] = [];
  let end = 0;
  let key = 0;
  for (const match of text.matchAll(LINK_PATTERN)) {
    /* The first non-undefined capture group says which pattern matched. */
    const url = LINKS[match.slice(1).findIndex(Boolean)][1];
    const link = (
      <a key={key++} href={url} {...(url.startsWith("http") ? EXTERNAL_LINK_PROPS : {})}>
        {match[0]}
      </a>
    );
    parts.push(text.slice(end, match.index), link);
    end = match.index + match[0].length;
  }
  parts.push(text.slice(end));
  return parts;
}
