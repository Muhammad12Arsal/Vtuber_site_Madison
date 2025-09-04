
import * as React from "react";
import { cn } from "@/lib/utils"; // shadcn utils (agar tumne install kiya hai), warna apna classname joiner likh lo

export interface BadgeProps extends React.HTMLAttributes<HTMLDivElement> {
  variant?: "default" | "secondary";
}

export function Badge({ className, variant = "default", ...props }: BadgeProps) {
  return (
    <div
      className={cn(
        "inline-flex items-center rounded-md px-2.5 py-0.5 text-xs font-semibold",
        variant === "default" && "bg-primary text-primary-foreground",
        variant === "secondary" && "bg-gray-200 text-gray-800",
        className
      )}
      {...props}
    />
  );
}