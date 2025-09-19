import { useState } from 'react';
import { Button } from '../ui/button';
import { Tooltip, TooltipContent, TooltipProvider, TooltipTrigger } from '../ui/tooltip';
import { Eye, EyeOff, Volume2, VolumeX } from 'lucide-react';

interface WatchToggleProps {
  isWatching: boolean;
  isMuted?: boolean;
  onToggleWatch: () => void;
  onToggleMute?: () => void;
  size?: 'sm' | 'md';
  showLabel?: boolean;
}

export function WatchToggle({ 
  isWatching, 
  isMuted = false, 
  onToggleWatch, 
  onToggleMute,
  size = 'sm',
  showLabel = true 
}: WatchToggleProps) {
  const getWatchState = () => {
    if (!isWatching) return 'off';
    if (isMuted) return 'muted';
    return 'watching';
  };

  const getIcon = () => {
    const iconSize = size === 'sm' ? 'h-4 w-4' : 'h-5 w-5';
    
    if (!isWatching) {
      return <EyeOff className={iconSize} />;
    }
    
    if (isMuted) {
      return <VolumeX className={iconSize} />;
    }
    
    return <Eye className={iconSize} />;
  };

  const getLabel = () => {
    if (!isWatching) return 'Watch';
    if (isMuted) return 'Watching (muted)';
    return 'Watching';
  };

  const getVariant = () => {
    if (!isWatching) return 'outline';
    return 'default';
  };

  return (
    <TooltipProvider>
      <div className="flex items-center gap-1">
        <Tooltip>
          <TooltipTrigger asChild>
            <Button
              variant={getVariant()}
              size={size}
              onClick={onToggleWatch}
              className="flex items-center gap-2"
            >
              {getIcon()}
              {showLabel && <span>{getLabel()}</span>}
            </Button>
          </TooltipTrigger>
          <TooltipContent>
            <div className="text-center">
              <div className="font-medium">
                {isWatching ? 'Stop watching' : 'Watch this record'}
              </div>
              <div className="text-xs text-muted-foreground mt-1">
                {isWatching 
                  ? 'You\'ll stop receiving notifications for updates'
                  : 'Get notified when this record is updated'
                }
              </div>
            </div>
          </TooltipContent>
        </Tooltip>

        {isWatching && onToggleMute && (
          <Tooltip>
            <TooltipTrigger asChild>
              <Button
                variant="ghost"
                size="sm"
                onClick={onToggleMute}
              >
                {isMuted ? <Volume2 className="h-4 w-4" /> : <VolumeX className="h-4 w-4" />}
              </Button>
            </TooltipTrigger>
            <TooltipContent>
              {isMuted ? 'Unmute notifications' : 'Mute notifications'}
            </TooltipContent>
          </Tooltip>
        )}
      </div>
    </TooltipProvider>
  );
}