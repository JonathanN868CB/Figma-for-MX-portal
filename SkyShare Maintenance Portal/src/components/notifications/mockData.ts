// Mock data for Notifications, Alerts, and SLA system

export interface User {
  id: string;
  name: string;
  email: string;
  avatar?: string;
  role: 'DOM' | 'QA' | 'MX Control' | 'RII' | 'Tech' | 'Admin';
  base: string;
}

export interface Notification {
  id: string;
  type: 'mention' | 'due_item' | 'overdue' | 'sla_breach' | 'assignment' | 'training_due' | 'vendor_audit' | 'finding';
  severity: 'info' | 'warning' | 'critical';
  title: string;
  message: string;
  sourceEntity: {
    type: 'step' | 'aircraft' | 'vendor' | 'inspector' | 'training' | 'workpack';
    id: string;
    name: string;
  };
  dueOn?: string;
  createdAt: string;
  recipients: string[]; // user IDs
  state: 'unread' | 'read' | 'acknowledged' | 'snoozed';
  escalationLevel: number;
  snoozedUntil?: string;
  acknowledgedBy?: string;
  acknowledgedAt?: string;
  audit: Array<{
    action: string;
    userId: string;
    timestamp: string;
  }>;
  module?: string;
  tail?: string;
  base?: string;
}

export interface SLARule {
  id: string;
  name: string;
  description: string;
  active: boolean;
  triggers: Array<{
    type: 'due_in_days' | 'overdue_by_days' | 'new_finding' | 'rii_expiring' | 'rts_gap' | 'c202_due' | 'c203_overdue' | 'training_due';
    value?: number;
    unit?: 'days' | 'hours';
  }>;
  conditions: {
    modules?: string[];
    aircraft?: string[];
    bases?: string[];
    severity?: string[];
    roles?: string[];
    vendors?: string[];
  };
  recipients: {
    roles: string[];
    users: string[];
    emails: string[];
    includeAssignee: boolean;
    includeWatchers: boolean;
  };
  escalation: Array<{
    afterHours: number;
    recipients: {
      roles: string[];
      users: string[];
      emails: string[];
    };
  }>;
  actions: {
    inApp: boolean;
    email: boolean;
    dailyDigest: boolean;
    weeklyDigest: boolean;
    requireAcknowledgement: boolean;
  };
  schedule: {
    activeDays: number[]; // 0-6, Sunday-Saturday
    activeHours: {
      start: string; // "09:00"
      end: string;   // "17:00"
    };
    timezone: string;
    respectDND: boolean;
  };
  createdAt: string;
  updatedAt: string;
  createdBy: string;
}

export interface Mention {
  id: string;
  userId: string;
  recordType: 'step' | 'comment' | 'note';
  recordId: string;
  position: number;
  createdAt: string;
  createdBy: string;
}

export interface RecordLink {
  id: string;
  fromType: 'step' | 'aircraft' | 'vendor' | 'inspector' | 'workpack';
  fromId: string;
  toType: 'step' | 'aircraft' | 'vendor' | 'inspector' | 'workpack';
  toId: string;
  toName: string;
  createdAt: string;
  createdBy: string;
}

export interface WatchedRecord {
  id: string;
  userId: string;
  recordType: 'step' | 'aircraft' | 'vendor' | 'inspector' | 'workpack';
  recordId: string;
  recordName: string;
  muted: boolean;
  createdAt: string;
}

export const mockUsers: User[] = [
  {
    id: 'user-1',
    name: 'Jonathan Mitchell',
    email: 'jonathan@skyshare.com',
    avatar: 'JM',
    role: 'DOM',
    base: 'DEN'
  },
  {
    id: 'user-2',
    name: 'Sarah Johnson',
    email: 'sarah@skyshare.com',
    avatar: 'SJ',
    role: 'QA',
    base: 'PHX'
  },
  {
    id: 'user-3',
    name: 'Mike Chen',
    email: 'mike@skyshare.com',
    avatar: 'MC',
    role: 'MX Control',
    base: 'DEN'
  },
  {
    id: 'user-4',
    name: 'Tom Rodriguez',
    email: 'tom@skyshare.com',
    avatar: 'TR',
    role: 'RII',
    base: 'DEN'
  },
  {
    id: 'user-5',
    name: 'Lisa Park',
    email: 'lisa@skyshare.com',
    avatar: 'LP',
    role: 'Tech',
    base: 'PHX'
  },
  {
    id: 'user-6',
    name: 'David Kim',
    email: 'david@skyshare.com',
    avatar: 'DK',
    role: 'Admin',
    base: 'LAS'
  }
];

export const mockNotifications: Notification[] = [
  {
    id: 'notif-1',
    type: 'overdue',
    severity: 'critical',
    title: '100hr Inspection Overdue',
    message: 'N515RP has exceeded the 100hr inspection interval by 15.2 hours',
    sourceEntity: {
      type: 'aircraft',
      id: 'N515RP',
      name: 'N515RP - G450'
    },
    dueOn: '2024-09-15',
    createdAt: '2024-09-20T08:00:00Z',
    recipients: ['user-1', 'user-3'],
    state: 'unread',
    escalationLevel: 1,
    audit: [
      {
        action: 'Created by SLA rule: Inspection Overdue',
        userId: 'system',
        timestamp: '2024-09-20T08:00:00Z'
      },
      {
        action: 'Escalated to DOM (+24h)',
        userId: 'system',
        timestamp: '2024-09-21T08:00:00Z'
      }
    ],
    module: 'Maintenance Planning',
    tail: 'N515RP',
    base: 'LAS'
  },
  {
    id: 'notif-2',
    type: 'due_item',
    severity: 'warning',
    title: 'Project Milestone Due',
    message: 'Avionics Upgrade project milestone "Installation Complete" due in 2 days',
    sourceEntity: {
      type: 'workpack',
      id: 'proj-avionics-23',
      name: 'Avionics Upgrade - N868CB'
    },
    dueOn: '2024-09-22',
    createdAt: '2024-09-20T10:00:00Z',
    recipients: ['user-2', 'user-5'],
    state: 'read',
    escalationLevel: 0,
    audit: [
      {
        action: 'Created by project tracking system',
        userId: 'system',
        timestamp: '2024-09-20T10:00:00Z'
      }
    ],
    module: 'Projects',
    tail: 'N868CB',
    base: 'DEN'
  },
  {
    id: 'notif-3',
    type: 'finding',
    severity: 'info',
    title: 'Conformity Check Assigned',
    message: 'You have been assigned to review conformity check for N963CB engine module',
    sourceEntity: {
      type: 'step',
      id: 'conf-step-123',
      name: 'Engine Module Conformity'
    },
    createdAt: '2024-09-20T06:00:00Z',
    recipients: ['user-4'],
    state: 'unread',
    escalationLevel: 0,
    audit: [
      {
        action: 'Assignment created by Sarah Johnson',
        userId: 'user-2',
        timestamp: '2024-09-20T06:00:00Z'
      }
    ],
    module: 'Aircraft Conformity',
    tail: 'N963CB'
  },
  {
    id: 'notif-4',
    type: 'mention',
    severity: 'info',
    title: 'Mentioned in 14-Day Check',
    message: 'You were mentioned in a comment on the 14-day check for N868CB',
    sourceEntity: {
      type: 'step',
      id: 'check-14day-868',
      name: '14-Day Check - N868CB'
    },
    createdAt: '2024-09-19T14:30:00Z',
    recipients: ['user-3'],
    state: 'acknowledged',
    escalationLevel: 0,
    acknowledgedBy: 'user-3',
    acknowledgedAt: '2024-09-19T15:00:00Z',
    audit: [
      {
        action: 'Mentioned by Lisa Park in comment',
        userId: 'user-5',
        timestamp: '2024-09-19T14:30:00Z'
      },
      {
        action: 'Acknowledged by Mike Chen',
        userId: 'user-3',
        timestamp: '2024-09-19T15:00:00Z'
      }
    ],
    module: '14-Day Check',
    tail: 'N868CB',
    base: 'DEN'
  },
  {
    id: 'notif-5',
    type: 'training_due',
    severity: 'warning',
    title: 'Training Certification Expiring',
    message: 'Initial training certification expires in 14 days',
    sourceEntity: {
      type: 'training',
      id: 'training-initial-cert',
      name: 'Initial Maintenance Training'
    },
    dueOn: '2024-10-04',
    createdAt: '2024-09-17T09:00:00Z',
    recipients: ['user-5'],
    state: 'snoozed',
    escalationLevel: 0,
    snoozedUntil: '2024-09-25T09:00:00Z',
    audit: [
      {
        action: 'Created by training tracking system',
        userId: 'system',
        timestamp: '2024-09-17T09:00:00Z'
      },
      {
        action: 'Snoozed until Sep 25',
        userId: 'user-5',
        timestamp: '2024-09-18T11:00:00Z'
      }
    ],
    module: 'Training'
  },
  {
    id: 'notif-6',
    type: 'due_item',
    severity: 'critical',
    title: 'Document Review Overdue',
    message: 'Required maintenance manual review has been overdue for 3 days',
    sourceEntity: {
      type: 'step',
      id: 'doc-review-456',
      name: 'Manual Review - AMM Section 32'
    },
    dueOn: '2024-09-17',
    createdAt: '2024-09-16T12:00:00Z',
    recipients: ['user-1', 'user-2'],
    state: 'unread',
    escalationLevel: 0,
    audit: [
      {
        action: 'Review overdue notification triggered',
        userId: 'system',
        timestamp: '2024-09-16T12:00:00Z'
      }
    ],
    module: 'Docs and Links'
  },
  {
    id: 'notif-7',
    type: 'vendor_audit',
    severity: 'warning',
    title: 'Vendor Approval Expiring',
    message: 'Mountain Aviation Services approval expires in 30 days',
    sourceEntity: {
      type: 'vendor',
      id: 'vendor-mountain',
      name: 'Mountain Aviation Services'
    },
    dueOn: '2024-10-20',
    createdAt: '2024-09-18T08:00:00Z',
    recipients: ['user-1', 'user-2'],
    state: 'read',
    escalationLevel: 0,
    audit: [
      {
        action: 'Vendor approval expiry warning',
        userId: 'system',
        timestamp: '2024-09-18T08:00:00Z'
      }
    ],
    module: 'Ten or More',
    base: 'PHX'
  },
  {
    id: 'notif-8',
    type: 'sla_breach',
    severity: 'critical',
    title: 'SLA Response Time Exceeded',
    message: 'Aircraft grounding incident response time exceeded 4-hour SLA',
    sourceEntity: {
      type: 'aircraft',
      id: 'incident-789',
      name: 'Grounding Incident - N963CB'
    },
    createdAt: '2024-09-19T16:00:00Z',
    recipients: ['user-1'],
    state: 'acknowledged',
    escalationLevel: 2,
    acknowledgedBy: 'user-1',
    acknowledgedAt: '2024-09-19T16:30:00Z',
    audit: [
      {
        action: '4-hour SLA breach detected',
        userId: 'system',
        timestamp: '2024-09-19T16:00:00Z'
      },
      {
        action: 'Escalated to CEO level',
        userId: 'system',
        timestamp: '2024-09-19T16:15:00Z'
      },
      {
        action: 'Acknowledged by Jonathan Mitchell',
        userId: 'user-1',
        timestamp: '2024-09-19T16:30:00Z'
      }
    ],
    module: 'Maintenance Control',
    tail: 'N963CB'
  }
];

export const mockSLARules: SLARule[] = [
  {
    id: 'sla-1',
    name: 'Critical Inspection Overdue Escalation',
    description: 'Immediate escalation for any aircraft inspection that goes overdue',
    active: true,
    triggers: [
      { type: 'inspection_overdue', value: 1, unit: 'hours' },
      { type: 'overdue_by_days', value: 1, unit: 'days' }
    ],
    conditions: {
      modules: ['Maintenance Planning'],
      severity: ['critical']
    },
    recipients: {
      roles: ['DOM', 'MX Control'],
      users: [],
      emails: [],
      includeAssignee: true,
      includeWatchers: false
    },
    escalation: [
      {
        afterHours: 4,
        recipients: {
          roles: ['DOM'],
          users: ['user-1'],
          emails: ['ops@skyshare.com']
        }
      },
      {
        afterHours: 12,
        recipients: {
          roles: [],
          users: ['user-1'],
          emails: ['ceo@skyshare.com']
        }
      }
    ],
    actions: {
      inApp: true,
      email: true,
      dailyDigest: false,
      weeklyDigest: false,
      requireAcknowledgement: true
    },
    schedule: {
      activeDays: [0, 1, 2, 3, 4, 5, 6], // All days
      activeHours: {
        start: '00:00',
        end: '23:59'
      },
      timezone: 'America/Denver',
      respectDND: false
    },
    createdAt: '2024-01-15T10:00:00Z',
    updatedAt: '2024-09-01T14:00:00Z',
    createdBy: 'user-1'
  },
  {
    id: 'sla-2',
    name: 'Project Milestone Reminders',
    description: 'Notify project stakeholders of upcoming milestones',
    active: true,
    triggers: [
      { type: 'project_milestone', value: 3, unit: 'days' },
      { type: 'project_milestone', value: 1, unit: 'days' },
      { type: 'due_in_days', value: 0, unit: 'days' }
    ],
    conditions: {
      modules: ['Projects']
    },
    recipients: {
      roles: ['Tech', 'Admin'],
      users: [],
      emails: [],
      includeAssignee: true,
      includeWatchers: true
    },
    escalation: [
      {
        afterHours: 24,
        recipients: {
          roles: ['DOM'],
          users: [],
          emails: []
        }
      }
    ],
    actions: {
      inApp: true,
      email: false,
      dailyDigest: true,
      weeklyDigest: false,
      requireAcknowledgement: false
    },
    schedule: {
      activeDays: [1, 2, 3, 4, 5], // Monday-Friday
      activeHours: {
        start: '08:00',
        end: '17:00'
      },
      timezone: 'America/Denver',
      respectDND: true
    },
    createdAt: '2024-03-10T10:00:00Z',
    updatedAt: '2024-03-10T10:00:00Z',
    createdBy: 'user-2'
  },
  {
    id: 'sla-3',
    name: 'Training Expiry Notifications',
    description: 'Alert users and managers when training certifications are expiring',
    active: true,
    triggers: [
      { type: 'training_expiring', value: 30, unit: 'days' },
      { type: 'training_expiring', value: 14, unit: 'days' },
      { type: 'training_expiring', value: 7, unit: 'days' }
    ],
    conditions: {
      modules: ['Training']
    },
    recipients: {
      roles: ['Admin', 'QA'],
      users: [],
      emails: [],
      includeAssignee: true,
      includeWatchers: false
    },
    escalation: [
      {
        afterHours: 72,
        recipients: {
          roles: ['DOM'],
          users: [],
          emails: ['training@skyshare.com']
        }
      }
    ],
    actions: {
      inApp: true,
      email: true,
      dailyDigest: true,
      weeklyDigest: true,
      requireAcknowledgement: false
    },
    schedule: {
      activeDays: [1, 2, 3, 4, 5], // Monday-Friday
      activeHours: {
        start: '08:00',
        end: '18:00'
      },
      timezone: 'America/Denver',
      respectDND: true
    },
    createdAt: '2024-02-20T10:00:00Z',
    updatedAt: '2024-08-15T14:00:00Z',
    createdBy: 'user-1'
  }
];

export const mockWatchedRecords: WatchedRecord[] = [
  {
    id: 'watch-1',
    userId: 'user-2',
    recordType: 'step',
    recordId: 'step-1',
    recordName: 'RII Inspector Currency Verification',
    muted: false,
    createdAt: '2024-09-10T10:00:00Z'
  },
  {
    id: 'watch-2',
    userId: 'user-3',
    recordType: 'aircraft',
    recordId: 'N963CB',
    recordName: 'N963CB',
    muted: false,
    createdAt: '2024-09-12T14:00:00Z'
  },
  {
    id: 'watch-3',
    userId: 'user-1',
    recordType: 'vendor',
    recordId: 'vendor-western',
    recordName: 'Western Aircraft Services',
    muted: true,
    createdAt: '2024-08-15T09:00:00Z'
  }
];

export const mockRecordLinks: RecordLink[] = [
  {
    id: 'link-1',
    fromType: 'step',
    fromId: 'step-1',
    toType: 'inspector',
    toId: 'rii-1',
    toName: 'Tom Rodriguez (RII)',
    createdAt: '2024-09-15T11:00:00Z',
    createdBy: 'user-2'
  },
  {
    id: 'link-2',
    fromType: 'step',
    fromId: 'step-3',
    toType: 'vendor',
    toId: 'vendor-1',
    toName: 'Pilatus Aircraft Ltd.',
    createdAt: '2024-09-16T15:30:00Z',
    createdBy: 'user-6'
  }
];

// Helper functions
export const getUnreadCount = (notifications: Notification[], userId: string): number => {
  return notifications.filter(n => 
    n.recipients.includes(userId) && n.state === 'unread'
  ).length;
};

export const getNotificationsByUser = (notifications: Notification[], userId: string): Notification[] => {
  return notifications.filter(n => n.recipients.includes(userId));
};

export const getSeverityColor = (severity: 'info' | 'warning' | 'critical'): string => {
  switch (severity) {
    case 'info': return 'border-l-blue-500';
    case 'warning': return 'border-l-amber-500';
    case 'critical': return 'border-l-red-500';
    default: return 'border-l-slate-500';
  }
};

export const getNotificationIcon = (type: string): string => {
  switch (type) {
    case 'mention': return 'at-sign';
    case 'due_item': return 'calendar';
    case 'overdue': return 'alert-triangle';
    case 'sla_breach': return 'alert-circle';
    case 'assignment': return 'user';
    case 'training_due': return 'graduation-cap';
    case 'vendor_audit': return 'building';
    case 'finding': return 'search';
    default: return 'bell';
  }
};

export const triggerTypes = [
  { value: 'due_in_days', label: 'Due in ≤X days', module: 'Any' },
  { value: 'overdue_by_days', label: 'Overdue by ≥X days', module: 'Any' },
  { value: 'inspection_due', label: 'Inspection due', module: 'Maintenance Planning' },
  { value: 'inspection_overdue', label: 'Inspection overdue', module: 'Maintenance Planning' },
  { value: 'project_milestone', label: 'Project milestone due', module: 'Projects' },
  { value: 'conformity_assigned', label: 'Conformity step assigned', module: 'Aircraft Conformity' },
  { value: 'check_due', label: '14-day check due', module: '14-Day Check' },
  { value: 'training_expiring', label: 'Training certification expiring', module: 'Training' },
  { value: 'document_review', label: 'Document review required', module: 'Docs and Links' },
  { value: 'vendor_approval_expiring', label: 'Vendor approval expiring', module: 'Ten or More' },
  { value: 'sla_response_time', label: 'SLA response time exceeded', module: 'Maintenance Control' },
  { value: 'new_finding', label: 'New finding created', module: 'Any' },
  { value: 'user_mention', label: 'User mentioned in comment', module: 'Any' },
  { value: 'assignment_created', label: 'Task assigned to user', module: 'Any' }
];

export const availableModules = [
  'Dashboard',
  'Aircraft Info', 
  'Maintenance Planning',
  'Projects',
  'Aircraft Conformity',
  '14-Day Check',
  'Training',
  'Docs and Links',
  'Ten or More',
  'Maintenance Control'
];