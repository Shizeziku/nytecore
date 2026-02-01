import { cn } from "../../lib/utils";

export function Button({ className, variant = "primary", ...props }) {
  return (
    <button
      className={cn(
        "rounded-full font-semibold transition-all duration-300",
        variant === "primary" &&
          "bg-gradient-to-r from-[#6C4EF4] to-[#FF4E8C] px-8 py-3 hover:-translate-y-1 shadow-lg",
        variant === "secondary" &&
          "border-2 border-[#6C4EF4] px-8 py-3",
        className
      )}
      {...props}
    />
  );
}
