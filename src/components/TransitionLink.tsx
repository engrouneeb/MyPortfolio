"use client";

import Link from "next/link";
import type { ComponentProps, MouseEvent } from "react";
import { useUi } from "./UiProvider";

type Props = Omit<ComponentProps<typeof Link>, "href"> & { href: string };

/** Internal link that plays the template's tile transition before changing route. */
export default function TransitionLink({ href, onClick, children, ...rest }: Props) {
  const { navigate, isMobile, setMenuOpen } = useUi();

  const handleClick = (e: MouseEvent<HTMLAnchorElement>) => {
    onClick?.(e);
    if (e.defaultPrevented || e.metaKey || e.ctrlKey || e.shiftKey || e.button !== 0) return;
    e.preventDefault();
    if (isMobile) window.setTimeout(() => setMenuOpen(false), 300);
    navigate(href);
  };

  return (
    <Link href={href} onClick={handleClick} {...rest}>
      {children}
    </Link>
  );
}
