"use client";

import type { ComponentProps } from "react";
import { trackClick } from "@/lib/cs/lead";

type TrackedContactLinkProps = ComponentProps<"a"> & {
  channel: "whatsapp" | "phone_click";
};

export function TrackedContactLink({
  channel,
  onClick,
  ...props
}: TrackedContactLinkProps) {
  return (
    <a
      {...props}
      onClick={(event) => {
        onClick?.(event);
        trackClick(channel);
      }}
    />
  );
}
