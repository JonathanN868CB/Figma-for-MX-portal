import { useState, useEffect, useRef, ReactNode } from 'react';
import { CategoryChip } from './CategoryChip';
import { MoreMenu } from './MoreMenu';
import { cn } from './ui/utils';

interface ChipItem {
  id: string;
  label: string;
  icon?: ReactNode;
  onClick?: () => void;
}

interface ChipBarProps {
  items: ChipItem[];
  activeId?: string;
  onItemClick?: (id: string) => void;
  className?: string;
}

export function ChipBar({ items, activeId, onItemClick, className }: ChipBarProps) {
  const [visibleItems, setVisibleItems] = useState<ChipItem[]>(items);
  const [hiddenItems, setHiddenItems] = useState<ChipItem[]>([]);
  const [isCompact, setIsCompact] = useState(false);
  const containerRef = useRef<HTMLDivElement>(null);

  // Calculate responsive behavior
  useEffect(() => {
    const updateLayout = () => {
      const width = window.innerWidth;
      
      // Determine if we should use compact variant
      const shouldBeCompact = width < 1280;
      setIsCompact(shouldBeCompact);
      
      // For now, show all items and let CSS wrapping handle overflow
      // In a production app, you'd implement more sophisticated overflow detection
      if (width < 1024) {
        // On smaller screens, we could hide some items in the "More" menu
        // This is a simplified version - in reality you'd measure actual rendered widths
        const itemsToShow = Math.floor(width / 120); // rough estimate
        const maxItems = Math.max(6, itemsToShow);
        
        if (items.length > maxItems) {
          setVisibleItems(items.slice(0, maxItems - 1)); // -1 for More button space
          setHiddenItems(items.slice(maxItems - 1));
        } else {
          setVisibleItems(items);
          setHiddenItems([]);
        }
      } else {
        setVisibleItems(items);
        setHiddenItems([]);
      }
    };

    updateLayout();
    window.addEventListener('resize', updateLayout);
    return () => window.removeEventListener('resize', updateLayout);
  }, [items]);

  const handleItemClick = (id: string) => {
    onItemClick?.(id);
    // Find the item and call its onClick if it exists
    const item = items.find(item => item.id === id);
    item?.onClick?.();
  };

  const handleHiddenItemClick = (id: string) => {
    handleItemClick(id);
  };

  return (
    <div
      ref={containerRef}
      className={cn(
        // Base container styles
        "flex flex-wrap gap-2 p-2",
        "bg-background/80 backdrop-blur-sm border border-border rounded-lg",
        "shadow-sm",
        className
      )}
    >
      {visibleItems.map((item) => (
        <CategoryChip
          key={item.id}
          icon={item.icon}
          active={activeId === item.id}
          compact={isCompact}
          onClick={() => handleItemClick(item.id)}
        >
          {item.label}
        </CategoryChip>
      ))}
      
      {hiddenItems.length > 0 && (
        <MoreMenu
          items={hiddenItems.map(item => ({
            id: item.id,
            label: item.label,
            icon: item.icon,
            onClick: () => handleHiddenItemClick(item.id)
          }))}
          compact={isCompact}
        />
      )}
    </div>
  );
}