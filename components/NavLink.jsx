"use client";

import Link from "next/link";
import { useRouter } from "next/navigation";

const TRANSITION_MS = 320;

/**
 * A cross-page link that fades the current page out before navigating,
 * matching the prototype's page-to-page transition. Same-page anchors,
 * mailto:, tel: and external links behave like a normal link.
 */
export default function NavLink({ href, onClick, ...rest }) {
  const router = useRouter();

  function handleClick(e) {
    if (onClick) onClick(e);
    if (e.defaultPrevented || e.button !== 0 || e.metaKey || e.ctrlKey || e.shiftKey || e.altKey) return;
    if (
      href.startsWith("#") ||
      href.startsWith("mailto:") ||
      href.startsWith("tel:") ||
      href.startsWith("http")
    ) {
      return;
    }
    e.preventDefault();
    document.documentElement.classList.add("pk-leaving");
    setTimeout(() => router.push(href), TRANSITION_MS);
  }

  return <Link href={href} onClick={handleClick} {...rest} />;
}
