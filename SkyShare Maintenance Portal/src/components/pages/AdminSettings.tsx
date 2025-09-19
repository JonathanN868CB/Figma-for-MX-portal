import { useState } from 'react';
import { Settings, Upload, Palette, Mail, Save, Moon, Sun } from 'lucide-react';
import { Button } from '../ui/button';
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from '../ui/card';
import { Input } from '../ui/input';
import { Label } from '../ui/label';
import { Separator } from '../ui/separator';
import { Switch } from '../ui/switch';
import { toast } from 'sonner@2.0.3';

export function AdminSettings() {
  const [settings, setSettings] = useState({
    appName: 'SkyShare Maintenance Portal',
    allowedDomain: 'skyshare.com',
    primaryColor: '#c10230',
    enableNotifications: true,
    enableDarkMode: true,
    autoBackup: true,
    maintenanceMode: false,
    smtpHost: 'smtp.skyshare.com',
    smtpPort: '587',
    smtpUser: 'noreply@skyshare.com',
    smtpFrom: 'SkyShare Maintenance <noreply@skyshare.com>'
  });

  const handleSave = () => {
    toast.success('Settings saved successfully');
  };

  const handleTestEmail = () => {
    toast.success('Test email sent to your address');
  };

  const handleColorChange = (color: string) => {
    setSettings({ ...settings, primaryColor: color });
  };

  const predefinedColors = [
    '#c10230', // SkyShare Red
    '#0d2c43', // SkyShare Blue
    '#059669', // Green
    '#7c3aed', // Purple
    '#ea580c', // Orange
    '#be123c', // Rose
    '#0891b2', // Cyan
    '#4338ca', // Indigo
  ];

  return (
    <div className="space-y-6">
      {/* Header */}
      <div>
        <h1 className="text-3xl font-bold">System Settings</h1>
        <p className="text-muted-foreground">
          Configure organization settings and system preferences
        </p>
      </div>

      <div className="grid gap-6 lg:grid-cols-2">
        {/* Organization Settings */}
        <div className="space-y-6">
          <Card>
            <CardHeader>
              <CardTitle className="flex items-center gap-2">
                <Settings className="h-5 w-5" />
                Organization Settings
              </CardTitle>
              <CardDescription>
                Basic organization information and access controls
              </CardDescription>
            </CardHeader>
            <CardContent className="space-y-4">
              <div className="space-y-2">
                <Label htmlFor="appName">Application Name</Label>
                <Input
                  id="appName"
                  value={settings.appName}
                  onChange={(e) => setSettings({ ...settings, appName: e.target.value })}
                />
              </div>

              <div className="space-y-2">
                <Label htmlFor="allowedDomain">Allowed Email Domain</Label>
                <Input
                  id="allowedDomain"
                  value={settings.allowedDomain}
                  onChange={(e) => setSettings({ ...settings, allowedDomain: e.target.value })}
                  placeholder="company.com"
                />
                <p className="text-xs text-muted-foreground">
                  Only users with emails from this domain can sign in
                </p>
              </div>

              <Separator />

              <div className="space-y-4">
                <h4 className="font-medium">System Options</h4>
                
                <div className="flex items-center justify-between">
                  <div>
                    <Label htmlFor="notifications">Email Notifications</Label>
                    <p className="text-sm text-muted-foreground">
                      Send system alerts and updates via email
                    </p>
                  </div>
                  <Switch
                    id="notifications"
                    checked={settings.enableNotifications}
                    onCheckedChange={(checked) => setSettings({ ...settings, enableNotifications: checked })}
                  />
                </div>

                <div className="flex items-center justify-between">
                  <div>
                    <Label htmlFor="darkMode">Dark Mode Support</Label>
                    <p className="text-sm text-muted-foreground">
                      Allow users to switch between light and dark themes
                    </p>
                  </div>
                  <Switch
                    id="darkMode"
                    checked={settings.enableDarkMode}
                    onCheckedChange={(checked) => setSettings({ ...settings, enableDarkMode: checked })}
                  />
                </div>

                <div className="flex items-center justify-between">
                  <div>
                    <Label htmlFor="autoBackup">Automatic Backups</Label>
                    <p className="text-sm text-muted-foreground">
                      Daily backup of system data and configurations
                    </p>
                  </div>
                  <Switch
                    id="autoBackup"
                    checked={settings.autoBackup}
                    onCheckedChange={(checked) => setSettings({ ...settings, autoBackup: checked })}
                  />
                </div>

                <div className="flex items-center justify-between">
                  <div>
                    <Label htmlFor="maintenance">Maintenance Mode</Label>
                    <p className="text-sm text-muted-foreground">
                      Temporarily disable access for system updates
                    </p>
                  </div>
                  <Switch
                    id="maintenance"
                    checked={settings.maintenanceMode}
                    onCheckedChange={(checked) => setSettings({ ...settings, maintenanceMode: checked })}
                  />
                </div>
              </div>

              <Button onClick={handleSave} className="w-full">
                <Save className="h-4 w-4 mr-2" />
                Save Organization Settings
              </Button>
            </CardContent>
          </Card>

          {/* Email Configuration */}
          <Card>
            <CardHeader>
              <CardTitle className="flex items-center gap-2">
                <Mail className="h-5 w-5" />
                Email Configuration
              </CardTitle>
              <CardDescription>
                Configure SMTP settings for system notifications
              </CardDescription>
            </CardHeader>
            <CardContent className="space-y-4">
              <div className="grid grid-cols-2 gap-4">
                <div className="space-y-2">
                  <Label htmlFor="smtpHost">SMTP Host</Label>
                  <Input
                    id="smtpHost"
                    placeholder="smtp.gmail.com"
                    value={settings.smtpHost}
                    onChange={(e) => setSettings({ ...settings, smtpHost: e.target.value })}
                  />
                </div>
                <div className="space-y-2">
                  <Label htmlFor="smtpPort">Port</Label>
                  <Input
                    id="smtpPort"
                    placeholder="587"
                    value={settings.smtpPort}
                    onChange={(e) => setSettings({ ...settings, smtpPort: e.target.value })}
                  />
                </div>
              </div>

              <div className="space-y-2">
                <Label htmlFor="smtpUser">Username</Label>
                <Input
                  id="smtpUser"
                  placeholder="noreply@skyshare.com"
                  value={settings.smtpUser}
                  onChange={(e) => setSettings({ ...settings, smtpUser: e.target.value })}
                />
              </div>

              <div className="space-y-2">
                <Label htmlFor="smtpFrom">From Address</Label>
                <Input
                  id="smtpFrom"
                  placeholder="SkyShare Maintenance <noreply@skyshare.com>"
                  value={settings.smtpFrom}
                  onChange={(e) => setSettings({ ...settings, smtpFrom: e.target.value })}
                />
              </div>

              <Button onClick={handleTestEmail} variant="outline" className="w-full">
                Send Test Email
              </Button>
            </CardContent>
          </Card>
        </div>

        {/* Branding & Theme */}
        <div className="space-y-6">
          <Card>
            <CardHeader>
              <CardTitle className="flex items-center gap-2">
                <Palette className="h-5 w-5" />
                Branding & Theme
              </CardTitle>
              <CardDescription>
                Customize the appearance and branding of your portal
              </CardDescription>
            </CardHeader>
            <CardContent className="space-y-6">
              {/* Logo Upload */}
              <div className="space-y-3">
                <Label>Organization Logo</Label>
                <div className="border-2 border-dashed border-muted rounded-lg p-6 text-center">
                  <Upload className="h-8 w-8 mx-auto mb-2 text-muted-foreground opacity-50" />
                  <p className="text-sm text-muted-foreground mb-2">
                    Upload your organization logo
                  </p>
                  <Button variant="outline" size="sm">
                    Choose File
                  </Button>
                  <p className="text-xs text-muted-foreground mt-2">
                    Recommended: SVG, PNG or JPG up to 2MB
                  </p>
                </div>
              </div>

              {/* Primary Color */}
              <div className="space-y-3">
                <Label>Primary Color</Label>
                <div className="space-y-3">
                  <div className="flex items-center gap-3">
                    <div 
                      className="w-10 h-10 rounded border-2 border-muted"
                      style={{ backgroundColor: settings.primaryColor }}
                    />
                    <Input
                      value={settings.primaryColor}
                      onChange={(e) => handleColorChange(e.target.value)}
                      placeholder="#C3002F"
                      className="font-mono"
                    />
                  </div>
                  
                  <div className="grid grid-cols-8 gap-2">
                    {predefinedColors.map((color) => (
                      <button
                        key={color}
                        className={`w-8 h-8 rounded border-2 transition-all ${
                          settings.primaryColor === color 
                            ? 'border-primary scale-110' 
                            : 'border-muted hover:scale-105'
                        }`}
                        style={{ backgroundColor: color }}
                        onClick={() => handleColorChange(color)}
                      />
                    ))}
                  </div>
                </div>
              </div>

              {/* Theme Preview */}
              <div className="space-y-3">
                <Label>Theme Preview</Label>
                <div className="grid grid-cols-2 gap-3">
                  {/* Light Theme Preview */}
                  <div className="border rounded-lg p-3 bg-white">
                    <div className="flex items-center gap-2 mb-2">
                      <Sun className="h-3 w-3 text-gray-600" />
                      <span className="text-xs font-medium text-gray-600">Light Theme</span>
                    </div>
                    <div className="space-y-2">
                      <div className="h-2 bg-gray-100 rounded"></div>
                      <div className="h-2 bg-gray-200 rounded w-3/4"></div>
                      <div 
                        className="h-2 rounded w-1/2"
                        style={{ backgroundColor: settings.primaryColor }}
                      ></div>
                    </div>
                  </div>

                  {/* Dark Theme Preview */}
                  <div className="border rounded-lg p-3 bg-gray-900">
                    <div className="flex items-center gap-2 mb-2">
                      <Moon className="h-3 w-3 text-gray-400" />
                      <span className="text-xs font-medium text-gray-400">Dark Theme</span>
                    </div>
                    <div className="space-y-2">
                      <div className="h-2 bg-gray-700 rounded"></div>
                      <div className="h-2 bg-gray-600 rounded w-3/4"></div>
                      <div 
                        className="h-2 rounded w-1/2"
                        style={{ backgroundColor: settings.primaryColor }}
                      ></div>
                    </div>
                  </div>
                </div>
              </div>

              <Button onClick={handleSave} className="w-full">
                Save Branding Settings
              </Button>
            </CardContent>
          </Card>

          {/* System Information */}
          <Card>
            <CardHeader>
              <CardTitle>System Information</CardTitle>
              <CardDescription>
                Current system status and version information
              </CardDescription>
            </CardHeader>
            <CardContent className="space-y-3">
              <div className="flex justify-between text-sm">
                <span className="text-muted-foreground">Application Version:</span>
                <span className="font-medium">v1.0.0-framework</span>
              </div>
              <div className="flex justify-between text-sm">
                <span className="text-muted-foreground">Database Status:</span>
                <span className="font-medium text-green-600">Connected</span>
              </div>
              <div className="flex justify-between text-sm">
                <span className="text-muted-foreground">Last Backup:</span>
                <span className="font-medium">Today, 3:00 AM</span>
              </div>
              <div className="flex justify-between text-sm">
                <span className="text-muted-foreground">Active Users:</span>
                <span className="font-medium">5 online</span>
              </div>
              <div className="flex justify-between text-sm">
                <span className="text-muted-foreground">System Uptime:</span>
                <span className="font-medium">15 days, 7 hours</span>
              </div>
            </CardContent>
          </Card>
        </div>
      </div>
    </div>
  );
}