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
  Edit3, 
  Save, 
  MessageSquare, 
  Paperclip, 
  Plus,
  Calendar,
  User,
  ExternalLink,
  FileText,
  CheckCircle2,
  Clock
} from 'lucide-react';
import { ConformityStatusChip, ConformityStatusType } from './ConformityStatusChip';
import { PriorityChip, PriorityType } from '../projects/PriorityChip';
import { AvatarGroup } from '../projects/AvatarGroup';
import { ConformityStep, mockUsers } from './mockData';

interface StepDetailPanelProps {
  step: ConformityStep;
  onClose: () => void;
}

interface Comment {
  id: string;
  author: string;
  content: string;
  timestamp: string;
}

const mockComments: Comment[] = [
  {
    id: '1',
    author: 'John Smith',
    content: 'Started documentation review. All initial paperwork appears complete.',
    timestamp: '2024-01-12T08:30:00Z'
  },
  {
    id: '2',
    author: 'Sarah Johnson',
    content: 'QA review completed. Ready for DOM sign-off.',
    timestamp: '2024-01-12T14:20:00Z'
  }
];

export function StepDetailPanel({ step, onClose }: StepDetailPanelProps) {
  const [isEditing, setIsEditing] = useState(false);
  const [editedStep, setEditedStep] = useState(step);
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
                value={editedStep.title}
                onChange={(e) => setEditedStep({ ...editedStep, title: e.target.value })}
                className="text-lg font-semibold"
              />
            ) : (
              <SheetTitle className="text-lg">{step.title}</SheetTitle>
            )}
            <div className="flex items-center gap-2 mt-2">
              <ConformityStatusChip status={step.status} />
              <PriorityChip priority={step.priority} />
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
          <div>
            <Label className="text-sm font-medium text-muted-foreground">Description</Label>
            {isEditing ? (
              <Textarea
                value={editedStep.description}
                onChange={(e) => setEditedStep({ ...editedStep, description: e.target.value })}
                placeholder="Add a description..."
                className="mt-1"
                rows={2}
              />
            ) : (
              <p className="mt-1 text-sm">{step.description}</p>
            )}
          </div>

          <div>
            <Label className="text-sm font-medium text-muted-foreground">Acceptance Criteria</Label>
            {isEditing ? (
              <Textarea
                value={editedStep.acceptanceCriteria}
                onChange={(e) => setEditedStep({ ...editedStep, acceptanceCriteria: e.target.value })}
                placeholder="Define acceptance criteria..."
                className="mt-1"
                rows={2}
              />
            ) : (
              <p className="mt-1 text-sm">{step.acceptanceCriteria}</p>
            )}
          </div>

          <div className="grid grid-cols-2 gap-4">
            <div>
              <Label className="text-sm font-medium text-muted-foreground">Status</Label>
              {isEditing ? (
                <Select value={editedStep.status} onValueChange={(value: ConformityStatusType) => 
                  setEditedStep({ ...editedStep, status: value })
                }>
                  <SelectTrigger className="mt-1">
                    <SelectValue />
                  </SelectTrigger>
                  <SelectContent>
                    <SelectItem value="not-started">Not Started</SelectItem>
                    <SelectItem value="in-progress">In Progress</SelectItem>
                    <SelectItem value="awaiting-faa">Awaiting FAA</SelectItem>
                    <SelectItem value="ready-for-signoff">Ready for Sign-off</SelectItem>
                    <SelectItem value="approved">Approved</SelectItem>
                  </SelectContent>
                </Select>
              ) : (
                <div className="mt-1">
                  <ConformityStatusChip status={step.status} />
                </div>
              )}
            </div>
            <div>
              <Label className="text-sm font-medium text-muted-foreground">Priority</Label>
              {isEditing ? (
                <Select value={editedStep.priority} onValueChange={(value: PriorityType) => 
                  setEditedStep({ ...editedStep, priority: value })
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
                  <PriorityChip priority={step.priority} />
                </div>
              )}
            </div>
          </div>

          <div className="grid grid-cols-2 gap-4">
            <div>
              <Label className="text-sm font-medium text-muted-foreground">Owner</Label>
              <div className="mt-1">
                {step.owner && <AvatarGroup users={[step.owner]} size="sm" />}
              </div>
            </div>
            <div>
              <Label className="text-sm font-medium text-muted-foreground">Due Date</Label>
              {isEditing ? (
                <Input
                  type="date"
                  value={editedStep.dueDate || ''}
                  onChange={(e) => setEditedStep({ ...editedStep, dueDate: e.target.value })}
                  className="mt-1"
                />
              ) : step.dueDate ? (
                <div className="mt-1 flex items-center gap-2">
                  <Calendar className="h-4 w-4 text-muted-foreground" />
                  <span className="text-sm">{new Date(step.dueDate).toLocaleDateString()}</span>
                </div>
              ) : (
                <p className="mt-1 text-sm text-muted-foreground">Not set</p>
              )}
            </div>
          </div>

          <div>
            <Label className="text-sm font-medium text-muted-foreground">Required Forms</Label>
            <div className="mt-1 flex gap-1 flex-wrap">
              {step.requiredForms.map(form => (
                <Badge key={form} variant="outline">
                  <FileText className="h-3 w-3 mr-1" />
                  {form}
                </Badge>
              ))}
            </div>
          </div>

          <div>
            <Label className="text-sm font-medium text-muted-foreground">Sign-offs</Label>
            <div className="mt-1 space-y-2">
              {step.signoffs.dom && (
                <div className="flex items-center gap-2 text-sm">
                  <CheckCircle2 className="h-4 w-4 text-skyshare-success" />
                  <Badge variant="outline">DOM</Badge>
                  <span>{step.signoffs.dom.user.name}</span>
                  <span className="text-muted-foreground">
                    {new Date(step.signoffs.dom.timestamp).toLocaleDateString()}
                  </span>
                </div>
              )}
              {step.signoffs.qa && (
                <div className="flex items-center gap-2 text-sm">
                  <CheckCircle2 className="h-4 w-4 text-skyshare-success" />
                  <Badge variant="outline">QA</Badge>
                  <span>{step.signoffs.qa.user.name}</span>
                  <span className="text-muted-foreground">
                    {new Date(step.signoffs.qa.timestamp).toLocaleDateString()}
                  </span>
                </div>
              )}
              {step.signoffs.mc && (
                <div className="flex items-center gap-2 text-sm">
                  <CheckCircle2 className="h-4 w-4 text-skyshare-success" />
                  <Badge variant="outline">MC</Badge>
                  <span>{step.signoffs.mc.user.name}</span>
                  <span className="text-muted-foreground">
                    {new Date(step.signoffs.mc.timestamp).toLocaleDateString()}
                  </span>
                </div>
              )}
              {!step.signoffs.dom && !step.signoffs.qa && !step.signoffs.mc && (
                <div className="flex items-center gap-2 text-sm text-muted-foreground">
                  <Clock className="h-4 w-4" />
                  <span>No sign-offs yet</span>
                </div>
              )}
            </div>
          </div>
        </div>

        {/* Quick Links */}
        <div className="flex gap-2">
          <Button variant="outline" size="sm">
            <ExternalLink className="h-4 w-4 mr-1" />
            Open Aircraft Info
          </Button>
          <Button variant="outline" size="sm">
            <FileText className="h-4 w-4 mr-1" />
            Open Documents
          </Button>
        </div>

        {/* Tabs */}
        <Tabs defaultValue="activity" className="space-y-4">
          <TabsList>
            <TabsTrigger value="activity">Activity</TabsTrigger>
            <TabsTrigger value="evidence">Evidence ({step.evidenceCount})</TabsTrigger>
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

          <TabsContent value="evidence">
            <div className="text-center py-8 text-muted-foreground">
              <Paperclip className="h-8 w-8 mx-auto mb-2 opacity-50" />
              <p>{step.evidenceCount} evidence file{step.evidenceCount !== 1 ? 's' : ''}</p>
              <Button variant="outline" size="sm" className="mt-2">
                <Plus className="h-4 w-4 mr-1" />
                Upload Evidence
              </Button>
            </div>
          </TabsContent>
        </Tabs>
      </div>
    </>
  );
}