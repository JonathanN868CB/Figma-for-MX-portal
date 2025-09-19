import { ReactNode } from 'react';
import { cn } from './ui/utils';

interface CategoryChipProps {
  children: ReactNode;
  icon?: ReactNode;
  active?: boolean;
  disabled?: boolean;
  compact?: boolean;
  onClick?: () => void;
  className?: string;
}

export function CategoryChip({
  children,
  icon,
  active = false,
  disabled = false,
  compact = false,
  onClick,
  className,
}: CategoryChipProps) {
  return (
    <button
      onClick={onClick}
      disabled={disabled}
      className={cn(
        // Base styles
        "inline-flex items-center justify-center rounded-full border transition-all duration-200",
        "focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring focus-visible:ring-offset-1",
        "min-h-10 min-w-10", // Ensures 40px minimum hit area
        
        // Padding variants
        compact ? "px-3 py-2 gap-1.5" : "px-4 py-2.5 gap-2",
        
        // State variants
        active ? [
          "bg-primary text-primary-foreground border-primary",
          "shadow-md"
        ] : [
          "bg-card text-card-foreground border-border",
          "hover:bg-accent hover:text-accent-foreground",
          "hover:shadow-sm hover:border-accent"
        ],
        
        // Disabled state
        disabled && [
          "opacity-50 cursor-not-allowed",
          "hover:bg-background hover:text-foreground hover:border-border hover:shadow-none"
        ],
        
        className
      )}
    >
      {icon && (
        <span className={cn(
          compact ? "text-sm" : "text-base",
          "flex-shrink-0"
        )}>
          {icon}
        </span>
      )}
      <span className={cn(
        compact ? "text-sm" : "text-sm",
        "font-medium whitespace-nowrap"
      )}>
        {children}
      </span>
    </button>
  );
}