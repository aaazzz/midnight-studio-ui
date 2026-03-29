import { forwardRef, type LabelHTMLAttributes } from "react";
import { cn } from "@/lib/cn";

const Label = forwardRef<HTMLLabelElement, LabelHTMLAttributes<HTMLLabelElement>>(
  ({ className, ...props }, ref) => (
    <label
      ref={ref}
      className={cn(
        "text-[13px] font-semibold text-[var(--color-text-primary)]",
        className
      )}
      {...props}
    />
  )
);
Label.displayName = "Label";

const FormLabel = forwardRef<HTMLLabelElement, LabelHTMLAttributes<HTMLLabelElement>>(
  ({ className, ...props }, ref) => (
    <label
      ref={ref}
      className={cn(
        "text-[12px] font-medium text-[var(--color-text-secondary)]",
        className
      )}
      {...props}
    />
  )
);
FormLabel.displayName = "FormLabel";

export { Label, FormLabel };
