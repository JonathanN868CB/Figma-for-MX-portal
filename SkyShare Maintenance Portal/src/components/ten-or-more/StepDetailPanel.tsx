import { useState } from 'react';
import {
  Sheet,
  SheetContent,
  SheetDescription,
  SheetHeader,
  SheetTitle,
} from '../ui/sheet';
import { Button } from '../ui/button';
import { Badge } from '../ui/badge';
import { Tabs, TabsContent, TabsList, TabsTrigger } from '../ui/tabs';
import { Textarea } from '../ui/textarea';
import { StatusChip } from './StatusChip';
import { WatchToggle } from '../notifications/WatchToggle';
import { MentionPill } from '../notifications/MentionPill';
import { RelationChip } from '../notifications/RelationChip';
import { Step, mockUsers } from './mockData';
import { mockUsers as notificationUsers } from '../notifications/mockData';
import { 
  MoreHorizontal, 
  Calendar, 
  User, 
  FileText, 
  CheckCircle,
  Clock,
  AlertCircle,
  AtSign,
  Link,
  Send
} from 'lucide-react';

interface StepDetailPanelProps {
  step: Step | null;
  isOpen: boolean;
  onClose: () => void;
}

export function StepDetailPanel({ step, isOpen, onClose }: StepDetailPanelProps) {
  const [isWatching, setIsWatching] = useState(false);
  const [isMuted, setIsMuted] = useState(false);
  const [comment, setComment] = useState('');
  const [showMentionMenu, setShowMentionMenu] = useState(false);
  const [mentionedUsers, setMentionedUsers] = useState<typeof notificationUsers>([]);
  const [linkedRecords, setLinkedRecords] = useState([
    { type: 'inspector', id: 'rii-1', name: 'Tom Rodriguez (RII)' },
    { type: 'vendor', id: 'vendor-1', name: 'Pilatus Aircraft Ltd.' }
  ]);

  if (!step) return null;

  const formatDate = (dateString: string) => {
    return new Date(dateString).toLocaleDateString('en-US', {
      month: 'short',
      day: 'numeric',
      year: 'numeric'
    });
  };

  const formatDateTime = (dateString: string) => {
    return new Date(dateString).toLocaleString('en-US', {
      month: 'short',
      day: 'numeric',
      year: 'numeric',
      hour: 'numeric',
      minute: '2-digit'
    });
  };

  const mockActivity = [
    {
      id: '1',
      action: 'Status changed to Ready for Review',
      user: 'David Kim',
      timestamp: '2024-09-17T09:45:00Z',
      type: 'status_change'
    },
    {
      id: '2',
      action: 'Evidence file uploaded: C202-Audit-Checklist.pdf',
      user: 'David Kim',
      timestamp: '2024-09-16T14:30:00Z',
      type: 'file_upload'
    },
    {
      id: '3',
      action: 'Step assigned to David Kim',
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
                {step.gmmReference} • {step.module} Module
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
              <StatusChip status={step.status} />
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
              <div>
                <div className="flex items-center gap-2 text-sm text-muted-foreground mb-1">
                  <Calendar className="h-4 w-4" />
                  Due Date
                </div>
                <div className="font-medium">{formatDate(step.dueDate)}</div>
              </div>
            </div>

            <div>
              <div className="text-sm text-muted-foreground mb-1">Trigger</div>
              <Badge variant="outline" className="text-xs">
                {step.trigger}
              </Badge>
            </div>

            <div>
              <div className="text-sm text-muted-foreground mb-2">Method of Compliance</div>
              <div className="text-sm bg-muted/30 rounded-md p-3">
                {step.methodOfCompliance}
              </div>
            </div>

            <div className="grid grid-cols-2 gap-4">
              <div>
                <div className="text-sm text-muted-foreground mb-1">ATA Chapter</div>
                <div className="font-medium">{step.ataChapter}</div>
              </div>
              <div>
                <div className="text-sm text-muted-foreground mb-1">Affected System</div>
                <div className="font-medium">{step.affectedSystem}</div>
              </div>
            </div>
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

          {/* Evidence */}
          <div>
            <div className="flex items-center gap-2 text-sm text-muted-foreground mb-2">
              <FileText className="h-4 w-4" />
              Evidence ({step.evidenceCount} files)
            </div>
            <div className="space-y-2">
              {Array.from({ length: step.evidenceCount }).map((_, i) => (
                <div key={i} className="flex items-center gap-3 p-2 bg-muted/30 rounded-md">
                  <FileText className="h-4 w-4 text-muted-foreground" />
                  <div className="flex-1">
                    <div className="text-sm font-medium">
                      Document_{i + 1}.pdf
                    </div>
                    <div className="text-xs text-muted-foreground">
                      Uploaded 2 days ago
                    </div>
                  </div>
                </div>
              ))}
            </div>
          </div>

          {/* Required Sign-offs */}
          <div>
            <div className="text-sm text-muted-foreground mb-2">Required Sign-offs</div>
            <div className="space-y-2">
              {step.signOffs.map((signOff, index) => (
                <div key={index} className="flex items-center justify-between p-2 bg-muted/30 rounded-md">
                  <div className="flex items-center gap-2">
                    {signOff.user ? (
                      <CheckCircle className="h-4 w-4 text-emerald-500" />
                    ) : (
                      <Clock className="h-4 w-4 text-amber-500" />
                    )}
                    <span className="font-medium text-sm">{signOff.role}</span>
                  </div>
                  <div className="text-right">
                    {signOff.user ? (
                      <div>
                        <div className="text-sm">{signOff.user}</div>
                        <div className="text-xs text-muted-foreground">
                          {signOff.timestamp ? formatDateTime(signOff.timestamp) : ''}
                        </div>
                      </div>
                    ) : (
                      <Badge variant="outline" className="text-xs">
                        Pending
                      </Badge>
                    )}
                  </div>
                </div>
              ))}
            </div>
          </div>

          {/* Tabs for additional information */}
          <Tabs defaultValue="activity" className="w-full">
            <TabsList className="grid w-full grid-cols-3">
              <TabsTrigger value="activity">Activity</TabsTrigger>
              <TabsTrigger value="substeps">Sub-steps</TabsTrigger>
              <TabsTrigger value="history">History</TabsTrigger>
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
                        // Check for @ mentions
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
                        {notificationUsers.slice(0, 3).map((user) => (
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
                        {activity.type === 'status_change' && (
                          <AlertCircle className="h-4 w-4 text-blue-500" />
                        )}
                        {activity.type === 'file_upload' && (
                          <FileText className="h-4 w-4 text-emerald-500" />
                        )}
                        {activity.type === 'assignment' && (
                          <User className="h-4 w-4 text-amber-500" />
                        )}
                      </div>
                      <div className="flex-1">
                        <div className="text-sm">{activity.action}</div>
                        <div className="text-xs text-muted-foreground mt-1">
                          {activity.user} • {formatDateTime(activity.timestamp)}
                        </div>
                      </div>
                    </div>
                  ))}
                </div>
              </div>
            </TabsContent>
            
            <TabsContent value="substeps" className="mt-4">
              <div className="text-sm text-muted-foreground text-center py-8">
                No sub-steps defined for this task
              </div>
            </TabsContent>
            
            <TabsContent value="history" className="mt-4">
              <div className="space-y-3">
                <div className="p-3 bg-muted/30 rounded-md">
                  <div className="text-sm">Status changed from "In Progress" to "Ready for Review"</div>
                  <div className="text-xs text-muted-foreground mt-1">
                    David Kim • Sep 17, 2024 9:45 AM
                  </div>
                </div>
                <div className="p-3 bg-muted/30 rounded-md">
                  <div className="text-sm">Due date updated to Sep 25, 2024</div>
                  <div className="text-xs text-muted-foreground mt-1">
                    System • Sep 15, 2024 2:00 PM
                  </div>
                </div>
              </div>
            </TabsContent>
          </Tabs>
        </div>
      </SheetContent>
    </Sheet>
  );
}