import { useState } from 'react';
import { Button } from '../ui/button';
import { Input } from '../ui/input';
import { Textarea } from '../ui/textarea';
import { Label } from '../ui/label';
import { Badge } from '../ui/badge';
import { Tabs, TabsContent, TabsList, TabsTrigger } from '../ui/tabs';
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from '../ui/select';
import { SheetHeader, SheetTitle } from '../ui/sheet';
import { Avatar, AvatarFallback } from '../ui/avatar';
import { 
  X, 
  Edit3, 
  Save, 
  MessageSquare, 
  Paperclip, 
  Plus,
  Calendar,
  User,
  MapPin,
  Tag
} from 'lucide-react';
import { StatusChip, StatusType } from './StatusChip';
import { PriorityChip, PriorityType } from './PriorityChip';
import { AvatarGroup } from './AvatarGroup';
import { AircraftBadge } from './AircraftBadge';
import { ProjectItem, mockUsers } from './mockData';
import { cn } from '../ui/utils';

interface ItemDetailPanelProps {
  item: ProjectItem;
  onClose: () => void;
}

interface Comment {
  id: string;
  author: string;
  avatar?: string;
  content: string;
  timestamp: string;
}

const mockComments: Comment[] = [
  {
    id: '1',
    author: 'John Smith',
    content: 'Started working on this item. Initial inspection shows good condition.',
    timestamp: '2024-01-12T08:30:00Z'
  },
  {
    id: '2',
    author: 'Sarah Johnson',
    content: 'Parts have been ordered and should arrive by Monday.',
    timestamp: '2024-01-11T14:20:00Z'
  },
  {
    id: '3',
    author: 'Mike Wilson',
    content: 'Coordinating with hangar scheduling for the installation.',
    timestamp: '2024-01-10T16:45:00Z'
  }
];

export function ItemDetailPanel({ item, onClose }: ItemDetailPanelProps) {
  const [isEditing, setIsEditing] = useState(false);
  const [editedItem, setEditedItem] = useState(item);
  const [newComment, setNewComment] = useState('');

  const handleSave = () => {
    // In a real app, this would save to the backend
    setIsEditing(false);
  };

  const handleAddComment = () => {
    if (newComment.trim()) {
      // In a real app, this would add to backend
      console.log('Adding comment:', newComment);
      setNewComment('');
    }
  };

  return (
    <>
      <SheetHeader>
        <div className="flex items-start justify-between">
          <div className="flex-1">
            {isEditing ? (
              <Input
                value={editedItem.title}
                onChange={(e) => setEditedItem({ ...editedItem, title: e.target.value })}
                className="text-lg font-semibold"
              />
            ) : (
              <SheetTitle className="text-lg">{item.title}</SheetTitle>
            )}
            <div className="flex items-center gap-2 mt-2">
              <StatusChip status={item.status} />
              <PriorityChip priority={item.priority} />
            </div>
          </div>
          <div className="flex items-center gap-2">
            {isEditing ? (
              <>
                <Button size="sm" onClick={handleSave}>
                  <Save className="h-4 w-4 mr-1" />
                  Save
                </Button>
                <Button size="sm" variant="outline" onClick={() => setIsEditing(false)}>
                  Cancel
                </Button>
              </>
            ) : (
              <Button size="sm" variant="outline" onClick={() => setIsEditing(true)}>
                <Edit3 className="h-4 w-4 mr-1" />
                Edit
              </Button>
            )}
          </div>
        </div>
      </SheetHeader>

      <div className="space-y-6 mt-6">
        {/* Main Details */}
        <div className="grid gap-4">
          <div className="grid grid-cols-2 gap-4">
            <div>
              <Label className="text-sm font-medium text-muted-foreground">Project</Label>
              <p className="mt-1">{item.project}</p>
            </div>
            <div>
              <Label className="text-sm font-medium text-muted-foreground">Status</Label>
              {isEditing ? (
                <Select value={editedItem.status} onValueChange={(value: StatusType) => 
                  setEditedItem({ ...editedItem, status: value })
                }>
                  <SelectTrigger className="mt-1">
                    <SelectValue />
                  </SelectTrigger>
                  <SelectContent>
                    <SelectItem value="backlog">Backlog</SelectItem>
                    <SelectItem value="in-progress">In Progress</SelectItem>
                    <SelectItem value="blocked">Blocked</SelectItem>
                    <SelectItem value="in-review">In Review</SelectItem>
                    <SelectItem value="done">Done</SelectItem>
                  </SelectContent>
                </Select>
              ) : (
                <div className="mt-1">
                  <StatusChip status={item.status} />
                </div>
              )}
            </div>
          </div>

          <div className="grid grid-cols-2 gap-4">
            <div>
              <Label className="text-sm font-medium text-muted-foreground">Priority</Label>
              {isEditing ? (
                <Select value={editedItem.priority} onValueChange={(value: PriorityType) => 
                  setEditedItem({ ...editedItem, priority: value })
                }>
                  <SelectTrigger className="mt-1">
                    <SelectValue />
                  </SelectTrigger>
                  <SelectContent>
                    <SelectItem value="low">Low</SelectItem>
                    <SelectItem value="medium">Medium</SelectItem>
                    <SelectItem value="high">High</SelectItem>
                    <SelectItem value="critical">Critical</SelectItem>
                  </SelectContent>
                </Select>
              ) : (
                <div className="mt-1">
                  <PriorityChip priority={item.priority} />
                </div>
              )}
            </div>
            <div>
              <Label className="text-sm font-medium text-muted-foreground">Due Date</Label>
              {isEditing ? (
                <Input
                  type="date"
                  value={editedItem.dueDate}
                  onChange={(e) => setEditedItem({ ...editedItem, dueDate: e.target.value })}
                  className="mt-1"
                />
              ) : (
                <div className="mt-1 flex items-center gap-2">
                  <Calendar className="h-4 w-4 text-muted-foreground" />
                  <span>{new Date(item.dueDate).toLocaleDateString()}</span>
                </div>
              )}
            </div>
          </div>

          <div className="grid grid-cols-2 gap-4">
            <div>
              <Label className="text-sm font-medium text-muted-foreground">Aircraft</Label>
              <div className="mt-1">
                <AircraftBadge 
                  tailNumber={item.aircraft.tailNumber}
                  type={item.aircraft.type}
                />
              </div>
            </div>
            <div>
              <Label className="text-sm font-medium text-muted-foreground">Location</Label>
              <div className="mt-1 flex items-center gap-2">
                <MapPin className="h-4 w-4 text-muted-foreground" />
                <span>{item.location}</span>
              </div>
            </div>
          </div>

          <div>
            <Label className="text-sm font-medium text-muted-foreground">Owner & Assignees</Label>
            <div className="mt-1 flex items-center gap-3">
              <div className="flex items-center gap-2">
                <User className="h-4 w-4 text-muted-foreground" />
                <span className="text-sm">Owner:</span>
                <AvatarGroup users={[item.owner]} size="sm" />
              </div>
              <div className="flex items-center gap-2">
                <span className="text-sm">Assigned:</span>
                <AvatarGroup users={item.assignees} size="sm" />
              </div>
            </div>
          </div>

          <div>
            <Label className="text-sm font-medium text-muted-foreground">Tags</Label>
            <div className="mt-1 flex gap-1 flex-wrap">
              {item.tags.map(tag => (
                <Badge key={tag} variant="outline">
                  <Tag className="h-3 w-3 mr-1" />
                  {tag}
                </Badge>
              ))}
            </div>
          </div>
        </div>

        {/* Description */}
        <div>
          <Label className="text-sm font-medium text-muted-foreground">Description</Label>
          {isEditing ? (
            <Textarea
              value={editedItem.description || ''}
              onChange={(e) => setEditedItem({ ...editedItem, description: e.target.value })}
              placeholder="Add a description..."
              className="mt-1"
              rows={3}
            />
          ) : (
            <div className="mt-1 text-sm text-muted-foreground">
              {item.description || 'No description provided.'}
            </div>
          )}
        </div>

        {/* Tabs */}
        <Tabs defaultValue="activity" className="space-y-4">
          <TabsList>
            <TabsTrigger value="activity">Activity</TabsTrigger>
            <TabsTrigger value="sub-items">Sub-items</TabsTrigger>
            <TabsTrigger value="files">Files</TabsTrigger>
          </TabsList>

          <TabsContent value="activity" className="space-y-4">
            {/* Add Comment */}
            <div className="space-y-2">
              <Label>Add Comment</Label>
              <div className="flex gap-2">
                <Textarea
                  value={newComment}
                  onChange={(e) => setNewComment(e.target.value)}
                  placeholder="Add a comment..."
                  rows={2}
                  className="flex-1"
                />
                <Button onClick={handleAddComment} disabled={!newComment.trim()}>
                  <MessageSquare className="h-4 w-4" />
                </Button>
              </div>
            </div>

            {/* Comments List */}
            <div className="space-y-4">
              {mockComments.map(comment => (
                <div key={comment.id} className="flex gap-3">
                  <Avatar className="h-8 w-8">
                    <AvatarFallback className="text-xs bg-skyshare-blue text-white">
                      {comment.author.split(' ').map(n => n[0]).join('')}
                    </AvatarFallback>
                  </Avatar>
                  <div className="flex-1 space-y-1">
                    <div className="flex items-center gap-2">
                      <span className="text-sm font-medium">{comment.author}</span>
                      <span className="text-xs text-muted-foreground">
                        {new Date(comment.timestamp).toLocaleDateString('en-US', {
                          month: 'short',
                          day: 'numeric',
                          hour: 'numeric',
                          minute: '2-digit'
                        })}
                      </span>
                    </div>
                    <p className="text-sm text-muted-foreground">{comment.content}</p>
                  </div>
                </div>
              ))}
            </div>
          </TabsContent>

          <TabsContent value="sub-items">
            <div className="text-center py-8 text-muted-foreground">
              <Plus className="h-8 w-8 mx-auto mb-2 opacity-50" />
              <p>No sub-items yet</p>
              <Button variant="outline" size="sm" className="mt-2">
                Add Sub-item
              </Button>
            </div>
          </TabsContent>

          <TabsContent value="files">
            <div className="text-center py-8 text-muted-foreground">
              <Paperclip className="h-8 w-8 mx-auto mb-2 opacity-50" />
              <p>{item.attachments} attachment{item.attachments !== 1 ? 's' : ''}</p>
              <Button variant="outline" size="sm" className="mt-2">
                Upload File
              </Button>
            </div>
          </TabsContent>
        </Tabs>
      </div>
    </>
  );
}