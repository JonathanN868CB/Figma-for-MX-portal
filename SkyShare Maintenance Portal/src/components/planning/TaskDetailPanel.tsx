import { useState } from 'react';
import { Button } from '../ui/button';
import { Input } from '../ui/input';
import { Label } from '../ui/label';
import { Textarea } from '../ui/textarea';
import { Badge } from '../ui/badge';
import { Avatar, AvatarFallback } from '../ui/avatar';
import { Separator } from '../ui/separator';
import { SheetHeader, SheetTitle } from '../ui/sheet';
import { 
  Calendar, 
  Clock, 
  User, 
  AlertTriangle, 
  FileText, 
  MessageSquare,
  Edit3,
  CheckCircle,
  X
} from 'lucide-react';
import { MaintenanceStatusChip } from './MaintenanceStatusChip';
import { GanttTask } from './mockData';

interface TaskDetailPanelProps {
  task: GanttTask;
  onClose: () => void;
}

export function TaskDetailPanel({ task, onClose }: TaskDetailPanelProps) {
  const [isEditing, setIsEditing] = useState(false);
  const [notes, setNotes] = useState(task.notes || '');

  const formatDate = (dateString: string) => {
    return new Date(dateString).toLocaleDateString('en-US', {
      month: 'short',
      day: 'numeric',
      year: 'numeric'
    });
  };

  const mockComments = [
    {
      id: '1',
      user: { name: 'Sarah Johnson', initials: 'SJ' },
      message: 'Parts have arrived, ready to start tomorrow.',
      timestamp: '2 hours ago'
    },
    {
      id: '2',
      user: { name: 'Mike Wilson', initials: 'MW' },
      message: 'Updated the timeline, should be completed by Friday.',
      timestamp: '1 day ago'
    }
  ];

  const mockFiles = [
    { name: 'Maintenance_Manual_Ch4.pdf', size: '2.3 MB' },
    { name: 'Parts_List_Updated.xlsx', size: '156 KB' },
    { name: 'Inspection_Photos.zip', size: '45 MB' }
  ];

  const dependencies = task.dependencies || ['Task #1234', 'Parts Delivery', 'Hangar Availability'];

  return (
    <div className="space-y-6">
      <SheetHeader className="flex flex-row items-center justify-between">
        <SheetTitle className="flex items-center gap-2">
          <span>{task.tailNumber} — {task.taskName}</span>
          <MaintenanceStatusChip status={task.status} />
        </SheetTitle>
        <Button variant="ghost" size="sm" onClick={onClose}>
          <X className="h-4 w-4" />
        </Button>
      </SheetHeader>

      {/* Key Details */}
      <div className="grid gap-4">
        <div className="grid grid-cols-2 gap-4">
          <div>
            <Label className="text-sm text-muted-foreground">Aircraft</Label>
            <p className="font-medium">{task.tailNumber}</p>
          </div>
          <div>
            <Label className="text-sm text-muted-foreground">Task</Label>
            <p className="font-medium">{task.taskName}</p>
          </div>
        </div>

        <div className="grid grid-cols-2 gap-4">
          <div>
            <Label className="text-sm text-muted-foreground">Base/Hangar Bay</Label>
            <p className="font-medium">{task.location} / {task.hangarBay || 'TBD'}</p>
          </div>
          <div>
            <Label className="text-sm text-muted-foreground">Work Order</Label>
            <p className="font-medium">{task.workOrder || '—'}</p>
          </div>
        </div>

        <div className="grid grid-cols-3 gap-4">
          <div>
            <Label className="text-sm text-muted-foreground flex items-center gap-1">
              <Calendar className="h-3 w-3" />
              Start Date
            </Label>
            <p className="font-medium">{formatDate(task.startDate)}</p>
          </div>
          <div>
            <Label className="text-sm text-muted-foreground flex items-center gap-1">
              <Calendar className="h-3 w-3" />
              End Date
            </Label>
            <p className="font-medium">{formatDate(task.endDate)}</p>
          </div>
          <div>
            <Label className="text-sm text-muted-foreground flex items-center gap-1">
              <Clock className="h-3 w-3" />
              Duration
            </Label>
            <p className="font-medium">{task.duration} days</p>
          </div>
        </div>

        <div className="grid grid-cols-2 gap-4">
          <div>
            <Label className="text-sm text-muted-foreground flex items-center gap-1">
              <User className="h-3 w-3" />
              Lead Tech
            </Label>
            <div className="flex items-center gap-2 mt-1">
              {task.leadTech && (
                <>
                  <Avatar className="h-6 w-6">
                    <AvatarFallback className="text-xs">
                      {task.leadTech.initials}
                    </AvatarFallback>
                  </Avatar>
                  <span className="font-medium">{task.leadTech.name}</span>
                </>
              )}
            </div>
          </div>
          <div>
            <Label className="text-sm text-muted-foreground flex items-center gap-1">
              <AlertTriangle className="h-3 w-3" />
              Priority
            </Label>
            <Badge 
              variant={task.priority === 'critical' ? 'destructive' : 
                     task.priority === 'high' ? 'default' : 'secondary'}
              className="mt-1"
            >
              {task.priority.toUpperCase()}
            </Badge>
          </div>
        </div>
      </div>

      <Separator />

      {/* Notes Section */}
      <div className="space-y-3">
        <div className="flex items-center justify-between">
          <Label className="flex items-center gap-2">
            <FileText className="h-4 w-4" />
            Notes
          </Label>
          <Button
            variant="outline"
            size="sm"
            onClick={() => setIsEditing(!isEditing)}
          >
            <Edit3 className="h-3 w-3 mr-1" />
            {isEditing ? 'Cancel' : 'Edit'}
          </Button>
        </div>
        
        {isEditing ? (
          <div className="space-y-2">
            <Textarea
              value={notes}
              onChange={(e) => setNotes(e.target.value)}
              placeholder="Add notes about this task..."
              rows={4}
            />
            <div className="flex gap-2">
              <Button size="sm" onClick={() => setIsEditing(false)}>
                Save Notes
              </Button>
              <Button variant="outline" size="sm" onClick={() => setIsEditing(false)}>
                Cancel
              </Button>
            </div>
          </div>
        ) : (
          <div className="text-sm text-muted-foreground bg-muted p-3 rounded-lg">
            {notes || 'No notes added yet.'}
          </div>
        )}
      </div>

      {/* Dependencies */}
      <div className="space-y-3">
        <Label className="flex items-center gap-2">
          <AlertTriangle className="h-4 w-4" />
          Dependencies
        </Label>
        <div className="flex flex-wrap gap-2">
          {dependencies.map((dep, index) => (
            <Badge key={index} variant="outline">
              {dep}
            </Badge>
          ))}
        </div>
      </div>

      {/* Files */}
      <div className="space-y-3">
        <Label className="flex items-center gap-2">
          <FileText className="h-4 w-4" />
          Files ({mockFiles.length})
        </Label>
        <div className="space-y-2">
          {mockFiles.map((file, index) => (
            <div key={index} className="flex items-center justify-between p-2 bg-muted rounded-lg">
              <div>
                <p className="text-sm font-medium">{file.name}</p>
                <p className="text-xs text-muted-foreground">{file.size}</p>
              </div>
              <Button variant="ghost" size="sm">
                Download
              </Button>
            </div>
          ))}
        </div>
      </div>

      {/* Comments */}
      <div className="space-y-3">
        <Label className="flex items-center gap-2">
          <MessageSquare className="h-4 w-4" />
          Comments ({mockComments.length})
        </Label>
        <div className="space-y-3">
          {mockComments.map((comment) => (
            <div key={comment.id} className="flex gap-3">
              <Avatar className="h-6 w-6">
                <AvatarFallback className="text-xs">
                  {comment.user.initials}
                </AvatarFallback>
              </Avatar>
              <div className="flex-1 space-y-1">
                <div className="flex items-center gap-2">
                  <span className="text-sm font-medium">{comment.user.name}</span>
                  <span className="text-xs text-muted-foreground">{comment.timestamp}</span>
                </div>
                <p className="text-sm text-muted-foreground">{comment.message}</p>
              </div>
            </div>
          ))}
        </div>
        
        {/* Add Comment */}
        <div className="flex gap-2">
          <Input placeholder="Add a comment..." className="flex-1" />
          <Button size="sm">Post</Button>
        </div>
      </div>

      <Separator />

      {/* Actions */}
      <div className="flex gap-2">
        <Button className="flex-1">
          <Edit3 className="h-4 w-4 mr-2" />
          Edit Dates
        </Button>
        <Button variant="outline" className="flex-1">
          <CheckCircle className="h-4 w-4 mr-2" />
          Mark Complete
        </Button>
      </div>
    </div>
  );
}