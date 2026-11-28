import { cn } from "@/lib/utils";

interface ButtonProps
  extends React.ButtonHTMLAttributes<HTMLButtonElement> {
  variant?: "primary" | "outline";
}

export default function Button({
  children,
  variant = "primary",
  type = "button",
  className,
  ...props
}: ButtonProps) {
  return (
    <button
      {...props}
      type={type}
      className={cn(
        "inline-flex items-center justify-center gap-2 px-5 py-3 text-sm font-medium transition-colors",
        "disabled:opacity-50",
        variant === "primary"
          ? "bg-primary text-background hover:bg-primary/90"
          : "border border-border hover:bg-accent",
        className
      )}
    >
      {children}
    </button>
  );
}