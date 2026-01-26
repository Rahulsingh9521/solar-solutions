import { cn } from "@/lib/utils";

interface SectionHeaderProps {
  title: string;
  subtitle?: string;
  description?: string;
  align?: "left" | "center" | "right";
  className?: string;
}

export function SectionHeader({ 
  title, 
  subtitle, 
  description, 
  align = "center",
  className 
}: SectionHeaderProps) {
  return (
    <div className={cn(
      "space-y-4 mb-12",
      align === "center" && "text-center mx-auto max-w-3xl",
      align === "right" && "text-right ml-auto",
      className
    )}>
      {subtitle && (
        <span className="text-primary font-bold uppercase tracking-wider text-sm block">
          {subtitle}
        </span>
      )}
      <h2 className="text-3xl md:text-4xl lg:text-5xl font-bold font-display text-secondary leading-tight">
        {title}
      </h2>
      {description && (
        <p className="text-muted-foreground text-lg md:text-xl leading-relaxed max-w-2xl mx-auto">
          {description}
        </p>
      )}
    </div>
  );
}
