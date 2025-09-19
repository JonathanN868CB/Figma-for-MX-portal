import { useState } from 'react';
import { 
  Users, 
  Plus, 
  Search, 
  Shield,
  AlertTriangle,
  Check,
  RotateCcw
} from 'lucide-react';
import { Button } from '../ui/button';
import { Card, CardContent } from '../ui/card';
import { Table, TableBody, TableCell, TableHead, TableHeader, TableRow } from '../ui/table';
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from '../ui/select';
import { Input } from '../ui/input';
import { Label } from '../ui/label';
import { Checkbox } from '../ui/checkbox';
import { Badge } from '../ui/badge';
import { Separator } from '../ui/separator';
import { Alert, AlertDescription } from '../ui/alert';
import { toast } from 'sonner@2.0.3';

// Mock user data
const initialUsers = [
  {
    id: 1,
    email: 'john.doe@skyshare.com',
    displayName: 'John Doe',
    role: 'admin',
    active: true,
    lastLogin: '2025-01-15T10:30:00Z'
  },
  {
    id: 2,
    email: 'sarah.chen@skyshare.com',
    displayName: 'Sarah Chen',
    role: 'manager',
    active: true,
    lastLogin: '2025-01-14T16:45:00Z'
  },
  {
    id: 3,
    email: 'mike.johnson@skyshare.com',
    displayName: 'Mike Johnson',
    role: 'technician',
    active: true,
    lastLogin: '2025-01-15T08:15:00Z'
  },
  {
    id: 4,
    email: 'lisa.park@skyshare.com',
    displayName: 'Lisa Park',
    role: 'technician',
    active: true,
    lastLogin: '2025-01-13T14:20:00Z'
  },
  {
    id: 5,
    email: 'david.rodriguez@skyshare.com',
    displayName: 'David Rodriguez',
    role: 'viewer',
    active: false,
    lastLogin: '2024-12-28T09:30:00Z'
  }
];

// Role permission defaults
const rolePermissions = {
  admin: {
    overview: { dashboard: true, aircraftInfo: true, aiAssistant: true },
    operations: { aircraftConformity: true, fourteenDayCheck: true, maintenancePlanning: true, tenOrMore: true, terminalOGD: true, maintenanceControl: true, projects: true, training: true, docsAndLinks: true },
    administration: { alertsNotifications: true, users: true, settings: true },
    development: { styleGuide: true },
    granular: { canExportData: true, canApproveSignOff: true, canManageTemplates: true, canViewPII: true }
  },
  manager: {
    overview: { dashboard: true, aircraftInfo: true, aiAssistant: true },
    operations: { aircraftConformity: true, fourteenDayCheck: true, maintenancePlanning: true, tenOrMore: true, terminalOGD: true, maintenanceControl: true, projects: true, training: true, docsAndLinks: true },
    administration: { alertsNotifications: true, users: false, settings: false },
    development: { styleGuide: false },
    granular: { canExportData: true, canApproveSignOff: true, canManageTemplates: true, canViewPII: false }
  },
  technician: {
    overview: { dashboard: true, aircraftInfo: true, aiAssistant: true },
    operations: { aircraftConformity: true, fourteenDayCheck: true, maintenancePlanning: false, tenOrMore: false, terminalOGD: true, maintenanceControl: false, projects: false, training: true, docsAndLinks: true },
    administration: { alertsNotifications: false, users: false, settings: false },
    development: { styleGuide: false },
    granular: { canExportData: false, canApproveSignOff: false, canManageTemplates: false, canViewPII: false }
  },
  viewer: {
    overview: { dashboard: true, aircraftInfo: true, aiAssistant: false },
    operations: { aircraftConformity: false, fourteenDayCheck: false, maintenancePlanning: false, tenOrMore: false, terminalOGD: false, maintenanceControl: false, projects: false, training: false, docsAndLinks: true },
    administration: { alertsNotifications: false, users: false, settings: false },
    development: { styleGuide: false },
    granular: { canExportData: false, canApproveSignOff: false, canManageTemplates: false, canViewPII: false }
  }
};

const roles = [
  { value: 'admin', label: 'Admin' },
  { value: 'manager', label: 'Manager' },
  { value: 'technician', label: 'Technician' },
  { value: 'viewer', label: 'Viewer' }
];

const permissionGroups = [
  {
    title: 'Overview',
    key: 'overview',
    permissions: [
      { key: 'dashboard', label: 'Dashboard' },
      { key: 'aircraftInfo', label: 'Aircraft Info' },
      { key: 'aiAssistant', label: 'AI Assistant' }
    ]
  },
  {
    title: 'Operations',
    key: 'operations',
    permissions: [
      { key: 'aircraftConformity', label: 'Aircraft Conformity' },
      { key: 'fourteenDayCheck', label: '14-Day Check' },
      { key: 'maintenancePlanning', label: 'Maintenance Planning' },
      { key: 'tenOrMore', label: 'Ten or More' },
      { key: 'terminalOGD', label: 'Terminal-OGD' },
      { key: 'maintenanceControl', label: 'Maintenance Control' },
      { key: 'projects', label: 'Projects' },
      { key: 'training', label: 'Training' },
      { key: 'docsAndLinks', label: 'Docs & Links' }
    ]
  },
  {
    title: 'Administration',
    key: 'administration',
    permissions: [
      { key: 'alertsNotifications', label: 'Alerts & Notifications' },
      { key: 'users', label: 'Users' },
      { key: 'settings', label: 'Settings' }
    ]
  },
  {
    title: 'Development',
    key: 'development',
    permissions: [
      { key: 'styleGuide', label: 'Style Guide' }
    ]
  }
];

const additionalPermissions = [
  { key: 'canExportData', label: 'Can export data' },
  { key: 'canApproveSignOff', label: 'Can approve/sign-off' },
  { key: 'canManageTemplates', label: 'Can manage templates/SOPs' },
  { key: 'canViewPII', label: 'Can view PII (masked otherwise)' }
];

interface EmploymentStatusProps {
  value: boolean;
  onChange: (active: boolean) => void;
  userName: string;
}

function EmploymentStatus({ value, onChange, userName }: EmploymentStatusProps) {
  const handleStatusChange = (active: boolean) => {
    onChange(active);
    toast.success(`${userName} is now ${active ? 'Active' : 'Inactive'}.`);
  };

  return (
    <div className="flex items-center gap-1 p-1 bg-muted rounded-md">
      <Button
        variant={value ? 'default' : 'ghost'}
        size="sm"
        onClick={() => handleStatusChange(true)}
        className="flex-1 min-h-[44px]"
      >
        Active
      </Button>
      <Button
        variant={!value ? 'default' : 'ghost'}
        size="sm"
        onClick={() => handleStatusChange(false)}
        className="flex-1 min-h-[44px]"
      >
        Inactive
      </Button>
    </div>
  );
}

export function AdminUsers() {
  const [users, setUsers] = useState(initialUsers);
  const [selectedUserId, setSelectedUserId] = useState<number | null>(null);
  const [selectedRole, setSelectedRole] = useState<string>('admin');
  const [currentPermissions, setCurrentPermissions] = useState<any>(rolePermissions.admin);
  const [searchQuery, setSearchQuery] = useState('');

  const formatLastLogin = (dateString: string) => {
    const date = new Date(dateString);
    const now = new Date();
    const diffInHours = Math.floor((now.getTime() - date.getTime()) / (1000 * 60 * 60));
    
    if (diffInHours < 1) return 'Just now';
    if (diffInHours < 24) return `${diffInHours}h ago`;
    if (diffInHours < 168) return `${Math.floor(diffInHours / 24)}d ago`;
    return date.toLocaleDateString();
  };

  const handleEmploymentStatusChange = (userId: number, active: boolean) => {
    setUsers(users.map(user => 
      user.id === userId ? { ...user, active } : user
    ));
  };

  const handleRoleChange = (userId: number, newRole: string) => {
    setUsers(users.map(user => 
      user.id === userId ? { ...user, role: newRole } : user
    ));
    toast.success('Role updated.');
  };

  const handleUserSelect = (userId: number) => {
    setSelectedUserId(selectedUserId === userId ? null : userId);
  };

  const handleRoleSelect = (role: string) => {
    setSelectedRole(role);
    setCurrentPermissions(rolePermissions[role as keyof typeof rolePermissions]);
  };

  const handlePermissionChange = (section: string, permission: string, checked: boolean) => {
    setCurrentPermissions((prev: any) => ({
      ...prev,
      [section]: {
        ...prev[section],
        [permission]: checked
      }
    }));
  };

  const handleSavePermissions = () => {
    // In a real app, this would update the role definition in the backend
    toast.success('Role permissions updated.');
  };

  const handleResetToDefaults = () => {
    setCurrentPermissions(rolePermissions[selectedRole as keyof typeof rolePermissions]);
    toast.success('Reset to defaults.');
  };

  const handleSelectAllInGroup = (groupKey: string, checked: boolean) => {
    const group = permissionGroups.find(g => g.key === groupKey);
    if (!group) return;

    setCurrentPermissions((prev: any) => {
      const newGroupPerms = { ...prev[groupKey] };
      group.permissions.forEach(perm => {
        newGroupPerms[perm.key] = checked;
      });
      
      return {
        ...prev,
        [groupKey]: newGroupPerms
      };
    });
  };

  const filteredUsers = users.filter(user => {
    if (searchQuery && !user.displayName.toLowerCase().includes(searchQuery.toLowerCase()) && 
        !user.email.toLowerCase().includes(searchQuery.toLowerCase())) {
      return false;
    }
    return true;
  });

  return (
    <div className="flex flex-col h-full bg-background">
      {/* Page Header */}
      <div className="p-6 border-b border-border">
        <h1>User Management</h1>
        <p className="text-muted-foreground">
          Manage user access, roles, and permissions
        </p>
      </div>

      <div className="flex-1 flex flex-col overflow-hidden">
        {/* Section A - Users */}
        <div className="flex-1 flex flex-col overflow-hidden">
          {/* Users Section Header - Sticky */}
          <div className="sticky top-0 z-10 bg-background border-b border-border shadow-sm">
            <div className="p-6 pb-4">
              <div className="flex items-center justify-between mb-4">
                <h2 className="text-lg font-medium">Users</h2>
                <Button>
                  <Plus className="h-4 w-4 mr-2" />
                  Add User
                </Button>
              </div>

              {/* Filters Bar */}
              <div className="flex items-center gap-4">
                <div className="relative flex-1 max-w-md">
                  <Search className="absolute left-3 top-1/2 transform -translate-y-1/2 text-muted-foreground h-4 w-4" />
                  <Input
                    placeholder="Search users..."
                    value={searchQuery}
                    onChange={(e) => setSearchQuery(e.target.value)}
                    className="pl-10"
                  />
                </div>
                
                <Badge variant="outline">All Roles</Badge>
                <Badge variant="outline">All Status</Badge>
              </div>
            </div>
          </div>

          {/* Users Table - Scrollable */}
          <div className="flex-1 overflow-auto">
            <div className="p-6 pt-0">
              <Card className="rounded-lg shadow-sm">
                <CardContent className="p-0">
                  <Table>
                    <TableHeader className="sticky top-0 bg-card z-10">
                      <TableRow>
                        <TableHead>User</TableHead>
                        <TableHead>Role</TableHead>
                        <TableHead>Employment Status</TableHead>
                        <TableHead>Last Login</TableHead>
                      </TableRow>
                    </TableHeader>
                    <TableBody>
                      {filteredUsers.map((user) => (
                        <TableRow 
                          key={user.id} 
                          className={`min-h-[48px] cursor-pointer hover:bg-muted/50 ${
                            selectedUserId === user.id ? 'bg-muted border-l-2 border-l-primary' : ''
                          }`}
                          onClick={() => handleUserSelect(user.id)}
                        >
                          <TableCell>
                            <div className="flex flex-col">
                              <span className="font-medium">{user.displayName}</span>
                              <span className="text-sm text-muted-foreground">{user.email}</span>
                            </div>
                          </TableCell>
                          <TableCell onClick={(e) => e.stopPropagation()}>
                            <Select
                              value={user.role}
                              onValueChange={(value) => handleRoleChange(user.id, value)}
                            >
                              <SelectTrigger className="w-[130px]">
                                <SelectValue />
                              </SelectTrigger>
                              <SelectContent>
                                {roles.map((role) => (
                                  <SelectItem key={role.value} value={role.value}>
                                    {role.label}
                                  </SelectItem>
                                ))}
                              </SelectContent>
                            </Select>
                          </TableCell>
                          <TableCell onClick={(e) => e.stopPropagation()}>
                            <EmploymentStatus
                              value={user.active}
                              onChange={(active) => handleEmploymentStatusChange(user.id, active)}
                              userName={user.displayName}
                            />
                          </TableCell>
                          <TableCell className="text-sm text-muted-foreground">
                            {formatLastLogin(user.lastLogin)}
                          </TableCell>
                        </TableRow>
                      ))}
                    </TableBody>
                  </Table>
                  
                  {filteredUsers.length === 0 && (
                    <div className="text-center py-12 text-muted-foreground">
                      <Users className="h-12 w-12 mx-auto mb-4 opacity-50" />
                      <p>No users found.</p>
                    </div>
                  )}
                </CardContent>
              </Card>
            </div>
          </div>
        </div>

        {/* Section B - Permissions */}
        <div className="flex-1 flex flex-col overflow-hidden border-t border-border">
          {/* Permissions Section Header - Sticky */}
          <div className="sticky top-0 z-10 bg-background border-b border-border shadow-sm">
            <div className="p-6 pb-4">
              <div className="flex items-center justify-between mb-4">
                <h2 className="text-lg font-medium">Permissions</h2>
                <Badge variant="secondary">Role Defaults</Badge>
              </div>

              {/* Role Selector - Segmented Buttons */}
              <div className="flex items-center gap-1 p-1 bg-muted rounded-md w-fit">
                {roles.map((role) => (
                  <Button
                    key={role.value}
                    variant={selectedRole === role.value ? 'default' : 'ghost'}
                    size="sm"
                    onClick={() => handleRoleSelect(role.value)}
                    className="flex-1"
                  >
                    {role.label}
                  </Button>
                ))}
              </div>
            </div>
          </div>

          {/* Permissions Content - Scrollable */}
          <div className="flex-1 overflow-auto">
            <div className="p-6 pt-4">
              <Card className="rounded-lg shadow-sm">
                <CardContent className="p-6">
                  {/* Admin Lock Banner */}
                  {selectedRole === 'admin' && (
                    <Alert className="mb-6">
                      <Shield className="h-4 w-4" />
                      <AlertDescription>
                        Admin permissions are fixed and cannot be modified.
                      </AlertDescription>
                    </Alert>
                  )}

                  {/* Permissions Matrix */}
                  <div className="space-y-6">
                    {permissionGroups.map((group) => (
                      <div key={group.key}>
                        <div className="flex items-center justify-between mb-3">
                          <h3 className="font-medium">{group.title}</h3>
                          <Button
                            variant="ghost"
                            size="sm"
                            onClick={() => {
                              const allChecked = group.permissions.every(perm => 
                                currentPermissions[group.key]?.[perm.key] || false
                              );
                              handleSelectAllInGroup(group.key, !allChecked);
                            }}
                            disabled={selectedRole === 'admin'}
                            className="text-sm"
                          >
                            Select All
                          </Button>
                        </div>
                        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-3 pl-4">
                          {group.permissions.map((permission) => (
                            <div key={permission.key} className="flex items-center space-x-2">
                              <Checkbox 
                                id={`${group.key}-${permission.key}`}
                                checked={currentPermissions[group.key]?.[permission.key] || false}
                                onCheckedChange={(checked) => handlePermissionChange(group.key, permission.key, !!checked)}
                                disabled={selectedRole === 'admin'}
                              />
                              <Label 
                                htmlFor={`${group.key}-${permission.key}`} 
                                className="text-sm cursor-pointer"
                              >
                                {permission.label}
                              </Label>
                            </div>
                          ))}
                        </div>
                        {group !== permissionGroups[permissionGroups.length - 1] && (
                          <Separator className="mt-6" />
                        )}
                      </div>
                    ))}

                    <Separator />

                    {/* Additional Permissions */}
                    <div>
                      <div className="flex items-center justify-between mb-3">
                        <h3 className="font-medium">Additional Permissions</h3>
                        <Button
                          variant="ghost"
                          size="sm"
                          onClick={() => {
                            const allChecked = additionalPermissions.every(perm => 
                              currentPermissions.granular?.[perm.key] || false
                            );
                            const newGranularPerms = { ...currentPermissions.granular };
                            additionalPermissions.forEach(perm => {
                              newGranularPerms[perm.key] = !allChecked;
                            });
                            setCurrentPermissions((prev: any) => ({
                              ...prev,
                              granular: newGranularPerms
                            }));
                          }}
                          disabled={selectedRole === 'admin'}
                          className="text-sm"
                        >
                          Select All
                        </Button>
                      </div>
                      <div className="grid grid-cols-1 md:grid-cols-2 gap-3 pl-4">
                        {additionalPermissions.map((permission) => (
                          <div key={permission.key} className="flex items-center space-x-2">
                            <Checkbox 
                              id={`granular-${permission.key}`}
                              checked={currentPermissions.granular?.[permission.key] || false}
                              onCheckedChange={(checked) => handlePermissionChange('granular', permission.key, !!checked)}
                              disabled={selectedRole === 'admin'}
                            />
                            <Label 
                              htmlFor={`granular-${permission.key}`} 
                              className="text-sm cursor-pointer"
                            >
                              {permission.label}
                            </Label>
                          </div>
                        ))}
                      </div>
                    </div>
                  </div>

                  {/* Actions */}
                  <div className="flex items-center gap-3 pt-6 border-t mt-6">
                    <Button 
                      onClick={handleSavePermissions}
                      disabled={selectedRole === 'admin'}
                    >
                      <Check className="h-4 w-4 mr-2" />
                      Save
                    </Button>
                    <Button 
                      variant="secondary"
                      onClick={handleResetToDefaults}
                      disabled={selectedRole === 'admin'}
                    >
                      <RotateCcw className="h-4 w-4 mr-2" />
                      Reset Role to Defaults
                    </Button>
                    <Button variant="ghost">
                      Cancel
                    </Button>
                  </div>
                </CardContent>
              </Card>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}