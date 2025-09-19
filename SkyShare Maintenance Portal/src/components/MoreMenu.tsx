import { ReactNode } from 'react';
import { MoreHorizontal } from 'lucide-react';
import { CategoryChip } from './CategoryChip';
import { Popover, PopoverContent, PopoverTrigger } from './ui/popover';

interface MenuItemType {
  id: string;
  label: string;
  icon?: ReactNode;
  onClick?: () => void;
}

interface MoreMenuProps {
  items: MenuItemType[];
  compact?: boolean;
  className?: string;
}

export function MoreMenu({ items, compact = false, className }: MoreMenuProps) {
  if (items.length === 0) {
    return null;
  }

  return (
    <Popover>
      <PopoverTrigger asChild>
        <div>
          <CategoryChip
            icon={<MoreHorizontal className="h-4 w-4" />}
            compact={compact}
            className={className}
          >
            More
          </CategoryChip>
        </div>
      </PopoverTrigger>
      <PopoverContent className="w-56 p-1" align="end" side="bottom">
        <div className="space-y-0.5">
          {items.map((item) => (
            <button
              key={item.id}
              onClick={item.onClick}
              className="w-full flex items-center gap-2 px-3 py-2.5 text-sm rounded-md transition-colors hover:bg-accent hover:text-accent-foreground focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring focus-visible:ring-offset-1 text-left"
            >
              {item.icon && (
                <span className="flex-shrink-0 w-4 h-4 flex items-center justify-center text-muted-foreground">
                  {item.icon}
                </span>
              )}
              <span className="font-medium">{item.label}</span>
            </button>
          ))}
        </div>
      </PopoverContent>
    </Popover>
  );
}