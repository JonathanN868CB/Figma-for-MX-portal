import { useState } from 'react';
import { useNavigate } from 'react-router-dom';
import { Button } from '../ui/button';
import { Input } from '../ui/input';
import { Label } from '../ui/label';
import { Textarea } from '../ui/textarea';
import { Card, CardContent, CardHeader, CardTitle } from '../ui/card';
import { Tabs, TabsContent, TabsList, TabsTrigger } from '../ui/tabs';
import { Checkbox } from '../ui/checkbox';
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from '../ui/select';
import { Badge } from '../ui/badge';
import { Switch } from '../ui/switch';
import { ArrowLeft, Plus, X, TestTube2, Save } from 'lucide-react';
import { triggerTypes, availableModules } from '../notifications/mockData';

export function SLARuleBuilder() {
  const navigate = useNavigate();
  const [currentStep, setCurrentStep] = useState(1);
  const [ruleName, setRuleName] = useState('');
  const [ruleDescription, setRuleDescription] = useState('');
  const [triggers, setTriggers] = useState<Array<{ type: string; value?: number; unit?: string }>>([]);
  const [selectedModules, setSelectedModules] = useState<string[]>([]);
  const [selectedBases, setSelectedBases] = useState<string[]>([]);
  const [recipientRoles, setRecipientRoles] = useState<string[]>([]);
  const [escalationSteps, setEscalationSteps] = useState<Array<{ afterHours: number; roles: string[]; users: string[]; emails: string[] }>>([]);
  const [actions, setActions] = useState({
    inApp: true,
    email: false,
    dailyDigest: false,
    weeklyDigest: false,
    requireAcknowledgement: false
  });

  const modules = availableModules;
  const bases = ['DEN', 'PHX', 'LAS', 'KOGD'];
  const roles = ['DOM', 'QA', 'MX Control', 'RII', 'Tech', 'Admin'];

  const addTrigger = () => {
    setTriggers([...triggers, { type: '', value: undefined, unit: 'days' }]);
  };

  const updateTrigger = (index: number, field: string, value: any) => {
    const newTriggers = [...triggers];
    newTriggers[index] = { ...newTriggers[index], [field]: value };
    setTriggers(newTriggers);
  };

  const removeTrigger = (index: number) => {
    setTriggers(triggers.filter((_, i) => i !== index));
  };

  const addEscalationStep = () => {
    setEscalationSteps([...escalationSteps, { afterHours: 24, roles: [], users: [], emails: [] }]);
  };

  const updateEscalationStep = (index: number, field: string, value: any) => {
    const newSteps = [...escalationSteps];
    newSteps[index] = { ...newSteps[index], [field]: value };
    setEscalationSteps(newSteps);
  };

  const removeEscalationStep = (index: number) => {
    setEscalationSteps(escalationSteps.filter((_, i) => i !== index));
  };

  const handleSave = () => {
    console.log('Saving SLA rule:', {
      name: ruleName,
      description: ruleDescription,
      triggers,
      conditions: { modules: selectedModules, bases: selectedBases },
      recipients: { roles: recipientRoles },
      escalation: escalationSteps,
      actions
    });
    navigate('/notifications');
  };

  const steps = [
    { id: 1, title: 'Trigger', description: 'When should this rule activate?' },
    { id: 2, title: 'Conditions', description: 'What conditions must be met?' },
    { id: 3, title: 'Recipients', description: 'Who should be notified?' },
    { id: 4, title: 'Actions', description: 'How should they be notified?' },
    { id: 5, title: 'Schedule', description: 'When should notifications be sent?' },
    { id: 6, title: 'Review', description: 'Review and save the rule' }
  ];

  return (
    <div className="space-y-6">
      {/* Header */}
      <div className="flex items-center gap-4">
        <Button
          variant="ghost"
          size="sm"
          onClick={() => navigate('/notifications')}
          className="flex items-center gap-2"
        >
          <ArrowLeft className="h-4 w-4" />
          Back to Notifications
        </Button>
        
        <div className="border-l pl-4">
          <h1>Create SLA Rule</h1>
          <p className="text-muted-foreground">
            Set up automated alerts and escalation rules
          </p>
        </div>
      </div>

      {/* Progress Steps */}
      <div className="flex items-center justify-between bg-card rounded-lg border p-4">
        {steps.map((step, index) => (
          <div key={step.id} className="flex items-center">
            <div className={`
              flex items-center justify-center w-8 h-8 rounded-full text-sm font-medium
              ${currentStep >= step.id 
                ? 'bg-primary text-primary-foreground' 
                : 'bg-muted text-muted-foreground'
              }
            `}>
              {step.id}
            </div>
            <div className="ml-3">
              <div className="font-medium text-sm">{step.title}</div>
              <div className="text-xs text-muted-foreground">{step.description}</div>
            </div>
            {index < steps.length - 1 && (
              <div className="mx-4 h-px bg-border flex-1" />
            )}
          </div>
        ))}
      </div>

      <div className="grid grid-cols-3 gap-6">
        {/* Main Content */}
        <div className="col-span-2">
          {currentStep === 1 && (
            <Card>
              <CardHeader>
                <CardTitle>Step 1: Trigger Conditions</CardTitle>
              </CardHeader>
              <CardContent className="space-y-4">
                <div>
                  <Label htmlFor="ruleName">Rule Name</Label>
                  <Input
                    id="ruleName"
                    value={ruleName}
                    onChange={(e) => setRuleName(e.target.value)}
                    placeholder="e.g., RII Expiry Notifications"
                  />
                </div>
                
                <div>
                  <Label htmlFor="ruleDescription">Description</Label>
                  <Textarea
                    id="ruleDescription"
                    value={ruleDescription}
                    onChange={(e) => setRuleDescription(e.target.value)}
                    placeholder="Describe what this rule does..."
                  />
                </div>

                <div>
                  <div className="flex items-center justify-between mb-3">
                    <Label>Triggers</Label>
                    <Button size="sm" onClick={addTrigger}>
                      <Plus className="h-4 w-4 mr-2" />
                      Add Trigger
                    </Button>
                  </div>
                  
                  <div className="space-y-3">
                    {triggers.map((trigger, index) => (
                      <div key={index} className="flex items-center gap-3 p-3 bg-muted/30 rounded-lg">
                        <Select
                          value={trigger.type}
                          onValueChange={(value) => updateTrigger(index, 'type', value)}
                        >
                          <SelectTrigger className="flex-1">
                            <SelectValue placeholder="Select trigger type" />
                          </SelectTrigger>
                          <SelectContent>
                            {triggerTypes.map((type) => (
                              <SelectItem key={type.value} value={type.value}>
                                {type.label}
                              </SelectItem>
                            ))}
                          </SelectContent>
                        </Select>
                        
                        {trigger.type && (trigger.type.includes('days') || trigger.type.includes('hours')) && (
                          <>
                            <Input
                              type="number"
                              value={trigger.value || ''}
                              onChange={(e) => updateTrigger(index, 'value', parseInt(e.target.value))}
                              placeholder="Value"
                              className="w-20"
                            />
                            <Select
                              value={trigger.unit || 'days'}
                              onValueChange={(value) => updateTrigger(index, 'unit', value)}
                            >
                              <SelectTrigger className="w-24">
                                <SelectValue />
                              </SelectTrigger>
                              <SelectContent>
                                <SelectItem value="days">Days</SelectItem>
                                <SelectItem value="hours">Hours</SelectItem>
                              </SelectContent>
                            </Select>
                          </>
                        )}
                        
                        <Button
                          variant="ghost"
                          size="sm"
                          onClick={() => removeTrigger(index)}
                        >
                          <X className="h-4 w-4" />
                        </Button>
                      </div>
                    ))}
                  </div>
                </div>
              </CardContent>
            </Card>
          )}

          {currentStep === 2 && (
            <Card>
              <CardHeader>
                <CardTitle>Step 2: Filter Conditions</CardTitle>
              </CardHeader>
              <CardContent className="space-y-4">
                <div>
                  <Label>Modules</Label>
                  <div className="grid grid-cols-2 gap-2 mt-2">
                    {modules.map((module) => (
                      <div key={module} className="flex items-center space-x-2">
                        <Checkbox
                          id={`module-${module}`}
                          checked={selectedModules.includes(module)}
                          onCheckedChange={(checked) => {
                            if (checked) {
                              setSelectedModules([...selectedModules, module]);
                            } else {
                              setSelectedModules(selectedModules.filter(m => m !== module));
                            }
                          }}
                        />
                        <Label htmlFor={`module-${module}`} className="text-sm">
                          {module}
                        </Label>
                      </div>
                    ))}
                  </div>
                </div>

                <div>
                  <Label>Bases</Label>
                  <div className="grid grid-cols-4 gap-2 mt-2">
                    {bases.map((base) => (
                      <div key={base} className="flex items-center space-x-2">
                        <Checkbox
                          id={`base-${base}`}
                          checked={selectedBases.includes(base)}
                          onCheckedChange={(checked) => {
                            if (checked) {
                              setSelectedBases([...selectedBases, base]);
                            } else {
                              setSelectedBases(selectedBases.filter(b => b !== base));
                            }
                          }}
                        />
                        <Label htmlFor={`base-${base}`} className="text-sm">
                          {base}
                        </Label>
                      </div>
                    ))}
                  </div>
                </div>
              </CardContent>
            </Card>
          )}

          {currentStep === 3 && (
            <Card>
              <CardHeader>
                <CardTitle>Step 3: Recipients & Escalation</CardTitle>
              </CardHeader>
              <CardContent className="space-y-4">
                <div>
                  <Label>Initial Recipients (Roles)</Label>
                  <div className="grid grid-cols-3 gap-2 mt-2">
                    {roles.map((role) => (
                      <div key={role} className="flex items-center space-x-2">
                        <Checkbox
                          id={`role-${role}`}
                          checked={recipientRoles.includes(role)}
                          onCheckedChange={(checked) => {
                            if (checked) {
                              setRecipientRoles([...recipientRoles, role]);
                            } else {
                              setRecipientRoles(recipientRoles.filter(r => r !== role));
                            }
                          }}
                        />
                        <Label htmlFor={`role-${role}`} className="text-sm">
                          {role}
                        </Label>
                      </div>
                    ))}
                  </div>
                </div>

                <div>
                  <div className="flex items-center justify-between mb-3">
                    <Label>Escalation Steps</Label>
                    <Button size="sm" onClick={addEscalationStep}>
                      <Plus className="h-4 w-4 mr-2" />
                      Add Step
                    </Button>
                  </div>
                  
                  <div className="space-y-3">
                    {escalationSteps.map((step, index) => (
                      <div key={index} className="p-3 bg-muted/30 rounded-lg">
                        <div className="flex items-center gap-3 mb-3">
                          <Label className="text-sm">After</Label>
                          <Input
                            type="number"
                            value={step.afterHours}
                            onChange={(e) => updateEscalationStep(index, 'afterHours', parseInt(e.target.value))}
                            className="w-20"
                          />
                          <Label className="text-sm">hours, notify:</Label>
                          <Button
                            variant="ghost"
                            size="sm"
                            onClick={() => removeEscalationStep(index)}
                            className="ml-auto"
                          >
                            <X className="h-4 w-4" />
                          </Button>
                        </div>
                        
                        <div className="grid grid-cols-3 gap-2">
                          {roles.map((role) => (
                            <div key={role} className="flex items-center space-x-2">
                              <Checkbox
                                id={`escalation-${index}-${role}`}
                                checked={step.roles.includes(role)}
                                onCheckedChange={(checked) => {
                                  const newRoles = checked
                                    ? [...step.roles, role]
                                    : step.roles.filter(r => r !== role);
                                  updateEscalationStep(index, 'roles', newRoles);
                                }}
                              />
                              <Label htmlFor={`escalation-${index}-${role}`} className="text-xs">
                                {role}
                              </Label>
                            </div>
                          ))}
                        </div>
                      </div>
                    ))}
                  </div>
                </div>
              </CardContent>
            </Card>
          )}

          {currentStep === 4 && (
            <Card>
              <CardHeader>
                <CardTitle>Step 4: Notification Actions</CardTitle>
              </CardHeader>
              <CardContent className="space-y-4">
                <div className="space-y-3">
                  <div className="flex items-center justify-between">
                    <div>
                      <Label>In-app alert</Label>
                      <p className="text-sm text-muted-foreground">Show notification in the app</p>
                    </div>
                    <Switch
                      checked={actions.inApp}
                      onCheckedChange={(checked) => setActions({ ...actions, inApp: checked })}
                    />
                  </div>

                  <div className="flex items-center justify-between">
                    <div>
                      <Label>Email notification</Label>
                      <p className="text-sm text-muted-foreground">Send immediate email</p>
                    </div>
                    <Switch
                      checked={actions.email}
                      onCheckedChange={(checked) => setActions({ ...actions, email: checked })}
                    />
                  </div>

                  <div className="flex items-center justify-between">
                    <div>
                      <Label>Daily digest</Label>
                      <p className="text-sm text-muted-foreground">Include in daily summary email</p>
                    </div>
                    <Switch
                      checked={actions.dailyDigest}
                      onCheckedChange={(checked) => setActions({ ...actions, dailyDigest: checked })}
                    />
                  </div>

                  <div className="flex items-center justify-between">
                    <div>
                      <Label>Require acknowledgement</Label>
                      <p className="text-sm text-muted-foreground">Recipients must acknowledge the alert</p>
                    </div>
                    <Switch
                      checked={actions.requireAcknowledgement}
                      onCheckedChange={(checked) => setActions({ ...actions, requireAcknowledgement: checked })}
                    />
                  </div>
                </div>
              </CardContent>
            </Card>
          )}

          {currentStep === 6 && (
            <Card>
              <CardHeader>
                <CardTitle>Step 6: Review & Test</CardTitle>
              </CardHeader>
              <CardContent className="space-y-4">
                <div className="bg-muted/30 p-4 rounded-lg">
                  <h4 className="font-medium mb-2">Rule Summary</h4>
                  <div className="space-y-2 text-sm">
                    <div><strong>Name:</strong> {ruleName || 'Untitled Rule'}</div>
                    <div><strong>Description:</strong> {ruleDescription || 'No description'}</div>
                    <div><strong>Triggers:</strong> {triggers.length} configured</div>
                    <div><strong>Modules:</strong> {selectedModules.join(', ') || 'All'}</div>
                    <div><strong>Recipients:</strong> {recipientRoles.join(', ') || 'None'}</div>
                    <div><strong>Escalation Steps:</strong> {escalationSteps.length}</div>
                  </div>
                </div>

                <div className="flex gap-2">
                  <Button variant="outline" className="flex-1">
                    <TestTube2 className="h-4 w-4 mr-2" />
                    Test with Sample Record
                  </Button>
                </div>
              </CardContent>
            </Card>
          )}
        </div>

        {/* Sidebar Preview */}
        <div className="col-span-1">
          <Card className="sticky top-6">
            <CardHeader>
              <CardTitle className="text-base">Preview</CardTitle>
            </CardHeader>
            <CardContent>
              <div className="space-y-3 text-sm">
                <div>
                  <div className="font-medium">Rule Name</div>
                  <div className="text-muted-foreground">{ruleName || 'Untitled Rule'}</div>
                </div>
                
                <div>
                  <div className="font-medium">Triggers ({triggers.length})</div>
                  <div className="space-y-1">
                    {triggers.map((trigger, index) => (
                      <Badge key={index} variant="outline" className="text-xs">
                        {trigger.type}
                      </Badge>
                    ))}
                  </div>
                </div>

                <div>
                  <div className="font-medium">Selected Modules</div>
                  <div className="space-y-1">
                    {selectedModules.map((module) => (
                      <Badge key={module} variant="secondary" className="text-xs mr-1">
                        {module}
                      </Badge>
                    ))}
                  </div>
                </div>

                <div>
                  <div className="font-medium">Recipients</div>
                  <div className="space-y-1">
                    {recipientRoles.map((role) => (
                      <Badge key={role} variant="outline" className="text-xs mr-1">
                        {role}
                      </Badge>
                    ))}
                  </div>
                </div>
              </div>
            </CardContent>
          </Card>
        </div>
      </div>

      {/* Navigation */}
      <div className="flex items-center justify-between">
        <Button
          variant="outline"
          onClick={() => setCurrentStep(Math.max(1, currentStep - 1))}
          disabled={currentStep === 1}
        >
          Previous
        </Button>

        <div className="flex gap-2">
          {currentStep < 6 ? (
            <Button onClick={() => setCurrentStep(Math.min(6, currentStep + 1))}>
              Next
            </Button>
          ) : (
            <Button onClick={handleSave}>
              <Save className="h-4 w-4 mr-2" />
              Save Rule
            </Button>
          )}
        </div>
      </div>
    </div>
  );
}