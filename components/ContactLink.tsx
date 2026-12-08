"use client";

import type { ReactNode } from "react";
import { trackConversion } from "@/lib/track";

type Props = {
  href: string;
  label: string;
  className?: string;
  children: ReactNode;
  newTab?: boolean;
};

export default function ContactLink({ href, label, className, children, newTab }: Props) {
  return (
    <a
      href={href}
      className={className}
      target={newTab ? "_blank" : undefined}
      rel={newTab ? "noopener noreferrer" : undefined}
      onClick={() => trackConversion(label)}
    >
      {children}
    </a>
  );
}
