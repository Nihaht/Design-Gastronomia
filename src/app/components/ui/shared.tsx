import React from "react";
import { clsx, type ClassValue } from "clsx";
import { twMerge } from "tailwind-merge";

export function cn(...inputs: ClassValue[]) {
  return twMerge(clsx(inputs));
}

export interface ButtonProps
  extends React.ButtonHTMLAttributes<HTMLButtonElement> {
  variant?:
    | "primary"
    | "secondary"
    | "danger"
    | "outline"
    | "ghost";
  size?: "sm" | "md" | "lg";
}

export const Button = React.forwardRef<
  HTMLButtonElement,
  ButtonProps
>(
  (
    { className, variant = "primary", size = "md", ...props },
    ref,
  ) => {
    const variants = {
      primary:
        "bg-[#28A745] text-white hover:bg-green-700 active:bg-green-800 border border-transparent shadow-sm",
      secondary:
        "bg-slate-800 text-white hover:bg-slate-700 active:bg-slate-900 border border-transparent shadow-sm",
      danger:
        "bg-[#DC3545] text-white hover:bg-red-700 active:bg-red-800 border border-transparent shadow-sm",
      outline:
        "bg-white border border-gray-300 text-slate-700 hover:bg-gray-50 active:bg-gray-100",
      ghost:
        "bg-transparent text-slate-700 hover:bg-slate-100 active:bg-slate-200",
    };

    const sizes = {
      sm: "h-8 px-3 text-xs",
      md: "h-10 px-4 text-sm",
      lg: "h-12 px-6 text-base",
    };

    return (
      <button
        ref={ref}
        className={cn(
          "inline-flex items-center justify-center rounded-lg font-medium transition-colors focus:outline-none focus:ring-2 focus:ring-slate-400 focus:ring-offset-2 disabled:opacity-50 disabled:pointer-events-none",
          variants[variant],
          sizes[size],
          className,
        )}
        {...props}
      />
    );
  },
);
Button.displayName = "Button";

export function Badge({
  children,
  variant = "default",
  className,
}: {
  children: React.ReactNode;
  variant?:
    | "success"
    | "warning"
    | "danger"
    | "default"
    | "info"
    | "primary"
    | "secondary";
  className?: string;
}) {
  const variants = {
    success:
      "bg-[#28A745]/15 text-[#28A745] border border-[#28A745]/30",
    warning:
      "bg-[#FFC107]/20 text-yellow-800 border border-[#FFC107]/40",
    danger:
      "bg-[#DC3545]/15 text-[#DC3545] border border-[#DC3545]/30",
    info: "bg-blue-100 text-blue-800 border border-blue-200",
    primary: "bg-[#007BFF] text-white border border-[#007BFF]",
    secondary:
      "bg-slate-100 text-slate-600 border border-slate-200",
    default:
      "bg-slate-100 text-slate-700 border border-slate-200",
  };

  return (
    <span
      className={cn(
        "inline-flex items-center px-2.5 py-0.5 rounded-full text-xs font-semibold",
        variants[variant],
        className,
      )}
    >
      {children}
    </span>
  );
}

export function Card({
  children,
  className,
}: {
  children: React.ReactNode;
  className?: string;
}) {
  return (
    <div
      className={cn(
        "bg-white rounded-xl shadow-sm border border-gray-200 overflow-hidden",
        className,
      )}
    >
      {children}
    </div>
  );
}