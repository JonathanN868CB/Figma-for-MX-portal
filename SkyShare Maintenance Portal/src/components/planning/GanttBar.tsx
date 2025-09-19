import { GanttTask, statusConfig } from './mockData';
import { cn } from '../ui/utils';

interface GanttBarProps {
  task: GanttTask;
  startDate: Date;
  endDate: Date;
  dayWidth: number;
  onClick?: () => void;
  className?: string;
}

export function GanttBar({ 
  task, 
  startDate, 
  endDate, 
  dayWidth, 
  onClick, 
  className 
}: GanttBarProps) {
  // Calculate position and width
  const taskStart = new Date(task.startDate);
  const taskEnd = new Date(task.endDate);
  
  const startDays = Math.max(0, (taskStart.getTime() - startDate.getTime()) / (1000 * 60 * 60 * 24));
  const taskDuration = (taskEnd.getTime() - taskStart.getTime()) / (1000 * 60 * 60 * 24) + 1; // +1 to include end day
  
  const left = startDays * dayWidth;
  const width = Math.max(taskDuration * dayWidth, 24); // Minimum width of 24px
  
  // Check if task is visible in the current view
  const isVisible = taskEnd >= startDate && taskStart <= endDate;
  
  if (!isVisible) return null;
  
  const config = statusConfig[task.status];
  const showDuration = width > 40; // Only show duration if bar is wide enough
  
  return (
    <div
      className={cn(
        'absolute top-2 h-8 rounded cursor-pointer hover:shadow-md transition-all duration-200 hover:scale-105 z-10',
        config.barColor,
        className
      )}
      style={{
        left: `${left}px`,
        width: `${width}px`
      }}
      onClick={onClick}
      title={`${task.tailNumber} — ${task.taskName} (${task.duration} days)`}
    >
      {/* Duration Label */}
      {showDuration && (
        <div className="flex items-center justify-center h-full px-2">
          <span className="text-xs font-medium text-white text-center">
            {task.duration}
          </span>
        </div>
      )}
      
      {/* Hover overlay for better interaction */}
      <div className="absolute inset-0 bg-white/0 hover:bg-white/10 rounded transition-colors" />
    </div>
  );
}