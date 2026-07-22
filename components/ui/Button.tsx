import React from "react";
import { Loader2 } from "lucide-react";

export interface ButtonProps extends React.ButtonHTMLAttributes<HTMLButtonElement> {
  variant?: "primary" | "secondary";
  size?: "sm" | "md" | "lg";
  isLoading?: boolean;
  leftIcon?: React.ReactNode;
  rightIcon?: React.ReactNode;
  href?: string;
  className?: string;
  children: React.ReactNode;
}

export const Button = React.forwardRef<HTMLButtonElement | HTMLAnchorElement, ButtonProps>(
  (
    {
      variant = "primary",
      size = "md",
      isLoading = false,
      leftIcon,
      rightIcon,
      href,
      className = "",
      children,
      disabled,
      ...props
    },
    ref
  ) => {
    const baseStyles =
      "inline-flex items-center justify-center font-semibold rounded-md transition-all duration-200 focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 active:scale-[0.98]";

    const sizeStyles = {
      sm: "px-3.5 py-2 text-xs gap-1.5",
      md: "px-5 py-3 text-sm gap-2",
      lg: "px-7 py-3.5 text-base gap-2.5",
    };

    const variantStyles = {
      primary:
        "bg-brand-600 text-white shadow-soft hover:bg-brand-700 focus-visible:outline-brand-700 disabled:bg-brand-300 disabled:cursor-not-allowed",
      secondary:
        "border border-slate-200 bg-white text-brand-700 shadow-sm hover:bg-brand-50 focus-visible:outline-brand-700 disabled:opacity-60 disabled:cursor-not-allowed",
    };

    const combinedClassName = `${baseStyles} ${sizeStyles[size]} ${variantStyles[variant]} ${className}`.trim();

    if (href) {
      return (
        <a
          href={href}
          className={combinedClassName}
          ref={ref as React.Ref<HTMLAnchorElement>}
        >
          {leftIcon}
          <span>{children}</span>
          {rightIcon}
        </a>
      );
    }

    return (
      <button
        ref={ref as React.Ref<HTMLButtonElement>}
        disabled={disabled || isLoading}
        className={combinedClassName}
        {...props}
      >
        {isLoading ? (
          <Loader2 className="animate-spin text-current" size={size === "sm" ? 14 : 18} />
        ) : (
          leftIcon
        )}
        <span>{children}</span>
        {!isLoading && rightIcon}
      </button>
    );
  }
);

Button.displayName = "Button";
export default Button;
