import { useState } from 'react';
import {
  Sheet,
  SheetContent,
  SheetDescription,
  SheetHeader,
  SheetTitle,
} from './ui/sheet';
import { Button } from './ui/button';
import { Badge } from './ui/badge';
import { Tabs, TabsContent, TabsList, TabsTrigger } from './ui/tabs';
import { Textarea } from './ui/textarea';
import { WatchToggle } from './notifications/WatchToggle';
import { MentionPill } from './notifications/MentionPill';
import { RelationChip } from './notifications/RelationChip';
import { mockUsers } from './notifications/mockData';
import { 
  MoreHorizontal, 
  Calendar, 
  User, 
  FileText, 
  AtSign,
  Link,
  Send,
  Clock
} from 'lucide-react';

interface GenericStep {
  id: string;
  title: string;
  status: string;
  owner: string;
  dueDate?: string;
  description?: string;
  module?: string;
  reference?: string;
}

interface StepDetailPanelProps {
  step: GenericStep | null;
  isOpen: boolean;
  onClose: () => void;
}

export function StepDetailPanel({ step, isOpen, onClose }: StepDetailPanelProps) {
  const [isWatching, setIsWatching] = useState(false);
  const [isMuted, setIsMuted] = useState(false);
  const [comment, setComment] = useState('');
  const [showMentionMenu, setShowMentionMenu] = useState(false);
  const [mentionedUsers, setMentionedUsers] = useState<typeof mockUsers>([]);
  const [linkedRecords, setLinkedRecords] = useState([
    { type: 'aircraft', id: 'n868cb', name: 'N868CB' }
  ]);

  if (!step) return null;

  const formatDate = (dateString: string) => {
    return new Date(dateString).toLocaleDateString('en-US', {
      month: 'short',
      day: 'numeric',
      year: 'numeric'
    });
  };

  const mockActivity = [
    {
      id: '1',
      action: 'Status updated',
      user: 'Sarah Johnson',
      timestamp: '2024-09-17T09:45:00Z',
      type: 'status_change'
    },
    {
      id: '2',
      action: 'Comment added',
      user: 'Mike Chen',
      timestamp: '2024-09-16T14:30:00Z',
      type: 'comment'
    },
    {
      id: '3',
      action: 'Task assigned',
      user: 'System',
      timestamp: '2024-09-15T10:00:00Z',
      type: 'assignment'
    }
  ];

  return (
    <Sheet open={isOpen} onOpenChange={onClose}>
      <SheetContent className="sm:max-w-lg overflow-y-auto">
        <SheetHeader className="space-y-4">
          <div className="flex items-start justify-between">
            <div className="flex-1">
              <SheetTitle className="text-lg pr-8">{step.title}</SheetTitle>
              <SheetDescription className="mt-1">
                {step.reference && `${step.reference} • `}{step.module || 'General'}
              </SheetDescription>
            </div>
            <div className="flex items-center gap-2">
              <WatchToggle
                isWatching={isWatching}
                isMuted={isMuted}
                onToggleWatch={() => setIsWatching(!isWatching)}
                onToggleMute={() => setIsMuted(!isMuted)}
                showLabel={false}
                size="sm"
              />
              <Badge variant="outline">{step.status}</Badge>
              <Button variant="ghost" size="sm">
                <MoreHorizontal className="h-4 w-4" />
              </Button>
            </div>
          </div>
        </SheetHeader>

        <div className="space-y-6 mt-6">
          {/* Key Information */}
          <div className="space-y-4">
            <div className="grid grid-cols-2 gap-4">
              <div>
                <div className="flex items-center gap-2 text-sm text-muted-foreground mb-1">
                  <User className="h-4 w-4" />
                  Owner
                </div>
                <div className="font-medium">{step.owner}</div>
              </div>
              {step.dueDate && (
                <div>
                  <div className="flex items-center gap-2 text-sm text-muted-foreground mb-1">
                    <Calendar className="h-4 w-4" />
                    Due Date
                  </div>
                  <div className="font-medium">{formatDate(step.dueDate)}</div>
                </div>
              )}
            </div>

            {step.description && (
              <div>
                <div className="text-sm text-muted-foreground mb-2">Description</div>
                <div className="text-sm bg-muted/30 rounded-md p-3">
                  {step.description}
                </div>
              </div>
            )}
          </div>

          {/* Linked Records */}
          {linkedRecords.length > 0 && (
            <div>
              <div className="flex items-center gap-2 text-sm text-muted-foreground mb-2">
                <Link className="h-4 w-4" />
                Linked Records
              </div>
              <div className="flex flex-wrap gap-2">
                {linkedRecords.map((record, index) => (
                  <RelationChip
                    key={index}
                    type={record.type as any}
                    name={record.name}
                    removable
                    onRemove={() => {
                      setLinkedRecords(linkedRecords.filter((_, i) => i !== index));
                    }}
                    onClick={() => console.log('Opening linked record:', record)}
                  />
                ))}
              </div>
            </div>
          )}

          {/* Tabs for additional information */}
          <Tabs defaultValue="activity" className="w-full">
            <TabsList className="grid w-full grid-cols-2">
              <TabsTrigger value="activity">Activity</TabsTrigger>
              <TabsTrigger value="files">Files</TabsTrigger>
            </TabsList>
            
            <TabsContent value="activity" className="mt-4">
              <div className="space-y-4">
                {/* Add Comment */}
                <div className="space-y-2">
                  <div className="relative">
                    <Textarea
                      placeholder="Add a comment... Use @ to mention users and /link to link records"
                      value={comment}
                      onChange={(e) => {
                        setComment(e.target.value);
                        if (e.target.value.endsWith('@')) {
                          setShowMentionMenu(true);
                        } else {
                          setShowMentionMenu(false);
                        }
                      }}
                      className="min-h-[80px]"
                    />
                    
                    {/* Mentioned Users */}
                    {mentionedUsers.length > 0 && (
                      <div className="flex flex-wrap gap-2 mt-2">
                        {mentionedUsers.map((user) => (
                          <MentionPill
                            key={user.id}
                            user={user}
                            removable
                            onRemove={() => {
                              setMentionedUsers(mentionedUsers.filter(u => u.id !== user.id));
                            }}
                          />
                        ))}
                      </div>
                    )}
                    
                    {/* Mention Menu */}
                    {showMentionMenu && (
                      <div className="absolute top-full left-0 right-0 mt-1 bg-popover border rounded-md shadow-md z-10 max-h-40 overflow-y-auto">
                        {mockUsers.slice(0, 3).map((user) => (
                          <button
                            key={user.id}
                            className="w-full px-3 py-2 text-left hover:bg-muted flex items-center gap-2"
                            onClick={() => {
                              setMentionedUsers([...mentionedUsers, user]);
                              setComment(comment.replace('@', ''));
                              setShowMentionMenu(false);
                            }}
                          >
                            <div className="w-6 h-6 bg-primary rounded-full flex items-center justify-center text-xs text-primary-foreground">
                              {user.avatar || user.name.slice(0, 2)}
                            </div>
                            <div>
                              <div className="text-sm font-medium">{user.name}</div>
                              <div className="text-xs text-muted-foreground">{user.role}</div>
                            </div>
                          </button>
                        ))}
                      </div>
                    )}
                  </div>
                  
                  <div className="flex justify-between items-center">
                    <div className="flex gap-2">
                      <Button variant="outline" size="sm">
                        <AtSign className="h-3 w-3 mr-1" />
                        Mention
                      </Button>
                      <Button variant="outline" size="sm">
                        <Link className="h-3 w-3 mr-1" />
                        Link Record
                      </Button>
                    </div>
                    <Button size="sm" disabled={!comment.trim()}>
                      <Send className="h-3 w-3 mr-1" />
                      Comment
                    </Button>
                  </div>
                </div>

                {/* Activity Log */}
                <div className="space-y-3">
                  {mockActivity.map((activity) => (
                    <div key={activity.id} className="flex gap-3 p-3 bg-muted/30 rounded-md">
                      <div className="flex-shrink-0 mt-1">
                        <Clock className="h-4 w-4 text-muted-foreground" />
                      </div>
                      <div className="flex-1">
                        <div className="text-sm">{activity.action}</div>
                        <div className="text-xs text-muted-foreground mt-1">
                          {activity.user} • {new Date(activity.timestamp).toLocaleString()}
                        </div>
                      </div>
                    </div>
                  ))}
                </div>
              </div>
            </TabsContent>
            
            <TabsContent value="files" className="mt-4">
              <div className="space-y-3">
                <div className="flex items-center gap-3 p-2 bg-muted/30 rounded-md">
                  <FileText className="h-4 w-4 text-muted-foreground" />
                  <div className="flex-1">
                    <div className="text-sm font-medium">
                      Reference_Document.pdf
                    </div>
                    <div className="text-xs text-muted-foreground">
                      Uploaded 1 day ago
                    </div>
                  </div>
                </div>
                
                <div className="text-center py-8 text-muted-foreground">
                  <FileText className="h-8 w-8 mx-auto mb-2 opacity-50" />
                  <div className="text-sm">No additional files</div>
                </div>
              </div>
            </TabsContent>
          </Tabs>
        </div>
      </SheetContent>
    </Sheet>
  );
}