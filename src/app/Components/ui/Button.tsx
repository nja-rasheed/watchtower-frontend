import React from "react"
interface ButtonProps extends React.ButtonHTMLAttributes<HTMLButtonElement> {
    variant?: "primary";
    size?: "sm" | "md" | "lg";
    isLoading?: boolean;
}

export default function Button({ children, variant = "primary", size = "md", isLoading = false, className = "", disabled, ...props }: ButtonProps) {
    const baseStyles = "inline-flex items-center justify-center gap-2 rounded-xl font-medium transition focus:outline-none disabled:opacity-50 disabled:cursor-not-allowed";

    const variantStyles = {
        primary: "bg-gray-600 hover:bg-gray-800 text-slate-100 border border-gray-300"
    }
    const sizeStyles = {
        sm: "px-3 py-1.5 text-xs",
        md: "px-4 py-2.5 text-sm",
        lg: "px-6 py-3 text-base",
    }

    return (
        <button disabled={isLoading} className={`${baseStyles} ${variantStyles[variant]} ${sizeStyles[size]} ${className}`} {...props}>{children}</button>
    )
}