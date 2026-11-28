import React from "react";
import Link from "next/link";

interface ButtonBaseProps {
  variant?: "primary" | "secondary" | "dark" | "whatsapp";
  size?: "sm" | "md" | "lg";
  children: React.ReactNode;
  showArrow?: boolean;
  pulseAttention?: boolean;
  loading?: boolean;
  disabled?: boolean;
  className?: string;
}

type ButtonAsButton = ButtonBaseProps &
  Omit<React.ButtonHTMLAttributes<HTMLButtonElement>, keyof ButtonBaseProps> & {
    href?: undefined;
  };

type ButtonAsLink = ButtonBaseProps &
  Omit<React.AnchorHTMLAttributes<HTMLAnchorElement>, keyof ButtonBaseProps> & {
    href: string;
    target?: string;
    rel?: string;
  };

export type ButtonProps = ButtonAsButton | ButtonAsLink;

export function Button({
  variant = "primary",
  size = "md",
  children,
  showArrow = false,
  pulseAttention = false,
  loading = false,
  disabled = false,
  className = "",
  ...props
}: ButtonProps) {
  // Size styles
  const sizeClasses = {
    sm: "px-5 py-2.5 text-[14px]",
    md: "px-7 py-3.5 text-[15px]",
    lg: "px-8 py-4 text-[16px]",
  }[size];

  // Variant styles
  const variantClasses = {
    primary:
      "bg-gradient-to-r from-[#2563EB] to-[#1D4ED8] text-white shadow-[0_12px_28px_rgba(37,99,235,0.3)] hover:shadow-[0_16px_36px_rgba(37,99,235,0.45)] hover:-translate-y-0.5",
    secondary:
      "bg-white border border-[#D5E3F7] text-[#0F2342] hover:bg-[#F0F6FF] hover:border-[#2563EB] hover:text-[#2563EB] hover:-translate-y-0.5 shadow-sm",
    dark:
      "bg-[#0F2342] hover:bg-[#1E3A8A] text-white shadow-sm hover:-translate-y-0.5",
    whatsapp:
      "bg-[#14B8A6] hover:bg-[#0EA5A0] text-[#06302C] shadow-lg hover:shadow-xl hover:-translate-y-0.5",
  }[variant];

  // Base transition & focus ring
  const baseClasses = `group relative inline-flex items-center justify-center gap-2 rounded-full font-bold select-none overflow-hidden transition-all duration-250 ease-out active:scale-[0.97] focus-visible:outline-none focus-visible:ring-3 focus-visible:ring-[#2563EB] focus-visible:ring-offset-2 ${
    pulseAttention ? "animate-[attentionPulse_4s_ease-in-out_infinite] hover:animate-none" : ""
  } ${disabled || loading ? "opacity-60 cursor-not-allowed pointer-events-none" : "cursor-pointer"}`;

  const combinedClasses = `${baseClasses} ${variantClasses} ${sizeClasses} ${className}`;

  const content = (
    <>
      {/* Light sweep shimmer effect on primary buttons */}
      {variant === "primary" && !disabled && !loading && (
        <span
          className="absolute inset-0 w-1/2 h-full bg-gradient-to-r from-transparent via-white/30 to-transparent -translate-x-full group-hover:animate-[lightSweep_0.75s_ease-out] pointer-events-none"
          aria-hidden="true"
        />
      )}

      {loading && (
        <svg
          className="animate-spin -ml-1 mr-2 h-4 w-4 text-current"
          fill="none"
          viewBox="0 0 24 24"
        >
          <circle
            className="opacity-25"
            cx="12"
            cy="12"
            r="10"
            stroke="currentColor"
            strokeWidth="4"
          />
          <path
            className="opacity-75"
            fill="currentColor"
            d="M4 12a8 8 0 018-8v8H4z"
          />
        </svg>
      )}

      <span>{children}</span>

      {showArrow && (
        <svg
          className="w-4 h-4 transition-transform duration-200 ease-out group-hover:translate-x-1"
          fill="none"
          stroke="currentColor"
          strokeWidth="2.5"
          viewBox="0 0 24 24"
          aria-hidden="true"
        >
          <path strokeLinecap="round" strokeLinejoin="round" d="M14 5l7 7m0 0l-7 7m7-7H3" />
        </svg>
      )}
    </>
  );

  if ("href" in props && props.href) {
    const { href, target, rel, ...rest } = props;
    return (
      <Link href={href} target={target} rel={rel} className={combinedClasses} {...rest}>
        {content}
      </Link>
    );
  }

  return (
    <button
      type={(props as ButtonAsButton).type || "button"}
      disabled={disabled || loading}
      className={combinedClasses}
      {...(props as ButtonAsButton)}
    >
      {content}
    </button>
  );
}
