import { Palette, Type, Component, Layout, Moon, Sun, Check, X, AlertCircle, Info } from 'lucide-react';
import { Button } from '../ui/button';
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from '../ui/card';
import { Badge } from '../ui/badge';
import { Input } from '../ui/input';
import { Label } from '../ui/label';
import { Switch } from '../ui/switch';
import { Checkbox } from '../ui/checkbox';
import { RadioGroup, RadioGroupItem } from '../ui/radio-group';
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from '../ui/select';
import { Separator } from '../ui/separator';
import { Alert, AlertDescription, AlertTitle } from '../ui/alert';
import { Progress } from '../ui/progress';
import { Skeleton } from '../ui/skeleton';
import { Avatar, AvatarFallback, AvatarImage } from '../ui/avatar';
import { Tabs, TabsContent, TabsList, TabsTrigger } from '../ui/tabs';

export function StyleGuide() {
  const colors = [
    { name: 'Background', var: '--background', desc: 'Main background color' },
    { name: 'Foreground', var: '--foreground', desc: 'Primary text color' },
    { name: 'Primary', var: '--primary', desc: 'Brand primary color' },
    { name: 'Secondary', var: '--secondary', desc: 'Secondary background' },
    { name: 'Muted', var: '--muted', desc: 'Muted backgrounds' },
    { name: 'Accent', var: '--accent', desc: 'Accent backgrounds' },
    { name: 'Destructive', var: '--destructive', desc: 'Error/danger color' },
    { name: 'Border', var: '--border', desc: 'Border color' },
  ];

  const statusColors = [
    { name: 'Success', bg: 'bg-skyshare-success/10 dark:bg-skyshare-success/20', text: 'text-skyshare-success' },
    { name: 'Warning', bg: 'bg-skyshare-warning/10 dark:bg-skyshare-warning/20', text: 'text-skyshare-warning' },
    { name: 'Error', bg: 'bg-skyshare-red/10 dark:bg-skyshare-red/20', text: 'text-skyshare-red' },
    { name: 'Info', bg: 'bg-skyshare-blue/10 dark:bg-skyshare-blue/20', text: 'text-skyshare-blue' },
  ];

  return (
    <div className="space-y-8">
      {/* Header */}
      <div>
        <h1 className="text-3xl font-bold">Style Guide</h1>
        <p className="text-muted-foreground">
          Complete design system documentation and component library
        </p>
      </div>

      <Tabs defaultValue="tokens" className="space-y-4">
        <TabsList className="grid w-full grid-cols-5">
          <TabsTrigger value="tokens">Design Tokens</TabsTrigger>
          <TabsTrigger value="typography">Typography</TabsTrigger>
          <TabsTrigger value="components">Components</TabsTrigger>
          <TabsTrigger value="patterns">Patterns</TabsTrigger>
          <TabsTrigger value="states">States</TabsTrigger>
        </TabsList>

        {/* Design Tokens */}
        <TabsContent value="tokens" className="space-y-6">
          <Card>
            <CardHeader>
              <CardTitle className="flex items-center gap-2">
                <Palette className="h-5 w-5" />
                Color Tokens
              </CardTitle>
              <CardDescription>
                Semantic color variables that adapt to light and dark themes
              </CardDescription>
            </CardHeader>
            <CardContent>
              <div className="grid gap-4 md:grid-cols-2 lg:grid-cols-4">
                {colors.map((color) => (
                  <div key={color.name} className="space-y-2">
                    <div 
                      className="h-16 rounded border"
                      style={{ backgroundColor: `var(${color.var})` }}
                    />
                    <div>
                      <h4 className="font-medium">{color.name}</h4>
                      <p className="text-xs text-muted-foreground">{color.var}</p>
                      <p className="text-xs text-muted-foreground">{color.desc}</p>
                    </div>
                  </div>
                ))}
              </div>
            </CardContent>
          </Card>

          <Card>
            <CardHeader>
              <CardTitle>Status Colors</CardTitle>
              <CardDescription>
                Contextual colors for different states and feedback
              </CardDescription>
            </CardHeader>
            <CardContent>
              <div className="grid gap-4 md:grid-cols-2 lg:grid-cols-4">
                {statusColors.map((status) => (
                  <div key={status.name} className="space-y-2">
                    <div className={`h-16 rounded border ${status.bg}`} />
                    <div>
                      <h4 className="font-medium">{status.name}</h4>
                      <Badge className={`${status.bg} ${status.text}`}>
                        {status.name}
                      </Badge>
                    </div>
                  </div>
                ))}
              </div>
            </CardContent>
          </Card>

          <Card>
            <CardHeader>
              <CardTitle>Spacing & Radii</CardTitle>
              <CardDescription>
                Consistent spacing scale and border radius values
              </CardDescription>
            </CardHeader>
            <CardContent className="space-y-4">
              <div>
                <h4 className="font-medium mb-3">Border Radius</h4>
                <div className="flex gap-4 flex-wrap">
                  <div className="text-center">
                    <div className="w-16 h-16 bg-primary rounded-sm mb-2" />
                    <p className="text-xs">sm (6px)</p>
                  </div>
                  <div className="text-center">
                    <div className="w-16 h-16 bg-primary rounded-md mb-2" />
                    <p className="text-xs">md (8px)</p>
                  </div>
                  <div className="text-center">
                    <div className="w-16 h-16 bg-primary rounded-lg mb-2" />
                    <p className="text-xs">lg (10px)</p>
                  </div>
                  <div className="text-center">
                    <div className="w-16 h-16 bg-primary rounded-xl mb-2" />
                    <p className="text-xs">xl (14px)</p>
                  </div>
                </div>
              </div>
            </CardContent>
          </Card>
        </TabsContent>

        {/* Typography */}
        <TabsContent value="typography" className="space-y-6">
          <Card>
            <CardHeader>
              <CardTitle className="flex items-center gap-2">
                <Type className="h-5 w-5" />
                Typography Scale
              </CardTitle>
              <CardDescription>
                Consistent text sizing and hierarchy using Inter font family
              </CardDescription>
            </CardHeader>
            <CardContent className="space-y-6">
              <div className="space-y-4">
                <div>
                  <h1>Display Heading (H1)</h1>
                  <p className="text-sm text-muted-foreground">36px / 44px line-height</p>
                </div>
                <div>
                  <h2>Main Heading (H2)</h2>
                  <p className="text-sm text-muted-foreground">28px / 36px line-height</p>
                </div>
                <div>
                  <h3>Section Heading (H3)</h3>
                  <p className="text-sm text-muted-foreground">24px / 32px line-height</p>
                </div>
                <div>
                  <h4>Subsection Heading (H4)</h4>
                  <p className="text-sm text-muted-foreground">20px / 28px line-height</p>
                </div>
                <div>
                  <p>Body text provides the foundation for readable content across the application.</p>
                  <p className="text-sm text-muted-foreground">16px / 24px line-height</p>
                </div>
                <div>
                  <p className="text-sm">Small text for captions and helper content.</p>
                  <p className="text-sm text-muted-foreground">14px / 20px line-height</p>
                </div>
              </div>
            </CardContent>
          </Card>

          <Card>
            <CardHeader>
              <CardTitle>Text Utilities</CardTitle>
              <CardDescription>
                Font weights, colors, and text treatment examples
              </CardDescription>
            </CardHeader>
            <CardContent className="space-y-4">
              <div className="space-y-2">
                <p className="font-normal">Regular weight text (400)</p>
                <p className="font-medium">Medium weight text (500)</p>
                <p className="font-semibold">Semibold weight text (600)</p>
                <p className="font-bold">Bold weight text (700)</p>
              </div>
              <Separator />
              <div className="space-y-2">
                <p className="text-foreground">Foreground color</p>
                <p className="text-muted-foreground">Muted foreground color</p>
                <p className="text-destructive">Destructive color</p>
                <p className="text-primary">Primary color</p>
              </div>
            </CardContent>
          </Card>
        </TabsContent>

        {/* Components */}
        <TabsContent value="components" className="space-y-6">
          <Card>
            <CardHeader>
              <CardTitle className="flex items-center gap-2">
                <Component className="h-5 w-5" />
                Button Variants
              </CardTitle>
              <CardDescription>
                Different button styles and states for various use cases
              </CardDescription>
            </CardHeader>
            <CardContent>
              <div className="space-y-4">
                <div className="flex gap-2 flex-wrap">
                  <Button>Primary Button</Button>
                  <Button variant="secondary">Secondary</Button>
                  <Button variant="outline">Outline</Button>
                  <Button variant="ghost">Ghost</Button>
                  <Button variant="link">Link</Button>
                </div>
                <div className="flex gap-2 flex-wrap">
                  <Button size="sm">Small</Button>
                  <Button size="default">Default</Button>
                  <Button size="lg">Large</Button>
                  <Button size="icon">
                    <Check className="h-4 w-4" />
                  </Button>
                </div>
                <div className="flex gap-2 flex-wrap">
                  <Button disabled>Disabled</Button>
                  <Button variant="destructive">Destructive</Button>
                </div>
              </div>
            </CardContent>
          </Card>

          <Card>
            <CardHeader>
              <CardTitle>Form Components</CardTitle>
              <CardDescription>
                Input fields, selects, and form controls
              </CardDescription>
            </CardHeader>
            <CardContent className="space-y-6">
              <div className="grid gap-4 md:grid-cols-2">
                <div className="space-y-2">
                  <Label htmlFor="text-input">Text Input</Label>
                  <Input id="text-input" placeholder="Enter text..." />
                </div>
                <div className="space-y-2">
                  <Label htmlFor="select">Select</Label>
                  <Select>
                    <SelectTrigger>
                      <SelectValue placeholder="Choose option..." />
                    </SelectTrigger>
                    <SelectContent>
                      <SelectItem value="option1">Option 1</SelectItem>
                      <SelectItem value="option2">Option 2</SelectItem>
                    </SelectContent>
                  </Select>
                </div>
              </div>

              <div className="flex items-center space-x-4">
                <div className="flex items-center space-x-2">
                  <Checkbox id="checkbox" />
                  <Label htmlFor="checkbox">Checkbox</Label>
                </div>
                <div className="flex items-center space-x-2">
                  <Switch id="switch" />
                  <Label htmlFor="switch">Switch</Label>
                </div>
              </div>

              <div>
                <Label className="text-base font-medium">Radio Group</Label>
                <RadioGroup defaultValue="option1" className="mt-2">
                  <div className="flex items-center space-x-2">
                    <RadioGroupItem value="option1" id="radio1" />
                    <Label htmlFor="radio1">Option 1</Label>
                  </div>
                  <div className="flex items-center space-x-2">
                    <RadioGroupItem value="option2" id="radio2" />
                    <Label htmlFor="radio2">Option 2</Label>
                  </div>
                </RadioGroup>
              </div>
            </CardContent>
          </Card>

          <Card>
            <CardHeader>
              <CardTitle>Data Display</CardTitle>
              <CardDescription>
                Components for showing information and status
              </CardDescription>
            </CardHeader>
            <CardContent className="space-y-6">
              <div>
                <h4 className="font-medium mb-3">Badges</h4>
                <div className="flex gap-2 flex-wrap">
                  <Badge>Default</Badge>
                  <Badge variant="secondary">Secondary</Badge>
                  <Badge variant="outline">Outline</Badge>
                  <Badge variant="destructive">Destructive</Badge>
                </div>
              </div>

              <div>
                <h4 className="font-medium mb-3">Progress</h4>
                <Progress value={33} className="w-full" />
              </div>

              <div>
                <h4 className="font-medium mb-3">Avatar</h4>
                <div className="flex gap-2">
                  <Avatar>
                    <AvatarFallback>JD</AvatarFallback>
                  </Avatar>
                  <Avatar>
                    <AvatarFallback>SC</AvatarFallback>
                  </Avatar>
                  <Avatar>
                    <AvatarFallback>MJ</AvatarFallback>
                  </Avatar>
                </div>
              </div>
            </CardContent>
          </Card>
        </TabsContent>

        {/* Patterns */}
        <TabsContent value="patterns" className="space-y-6">
          <Card>
            <CardHeader>
              <CardTitle className="flex items-center gap-2">
                <Layout className="h-5 w-5" />
                Alert Patterns
              </CardTitle>
              <CardDescription>
                Consistent alert and notification patterns
              </CardDescription>
            </CardHeader>
            <CardContent className="space-y-4">
              <Alert>
                <Info className="h-4 w-4" />
                <AlertTitle>Information</AlertTitle>
                <AlertDescription>
                  This is an informational alert with additional context.
                </AlertDescription>
              </Alert>

              <Alert variant="destructive">
                <AlertCircle className="h-4 w-4" />
                <AlertTitle>Error</AlertTitle>
                <AlertDescription>
                  Something went wrong. Please try again or contact support.
                </AlertDescription>
              </Alert>
            </CardContent>
          </Card>

          <Card>
            <CardHeader>
              <CardTitle>Card Patterns</CardTitle>
              <CardDescription>
                Standard card layouts for consistent content presentation
              </CardDescription>
            </CardHeader>
            <CardContent>
              <div className="grid gap-4 md:grid-cols-2">
                <Card>
                  <CardHeader className="pb-3">
                    <CardTitle className="text-base">Metric Card</CardTitle>
                  </CardHeader>
                  <CardContent>
                    <div className="text-2xl font-bold">1,234</div>
                    <p className="text-xs text-muted-foreground">
                      +12% from last month
                    </p>
                  </CardContent>
                </Card>

                <Card>
                  <CardHeader>
                    <CardTitle className="text-base">Content Card</CardTitle>
                    <CardDescription>
                      With description and content
                    </CardDescription>
                  </CardHeader>
                  <CardContent>
                    <p className="text-sm">
                      Card content goes here with proper spacing and typography.
                    </p>
                  </CardContent>
                </Card>
              </div>
            </CardContent>
          </Card>
        </TabsContent>

        {/* States */}
        <TabsContent value="states" className="space-y-6">
          <Card>
            <CardHeader>
              <CardTitle>Loading States</CardTitle>
              <CardDescription>
                Skeleton loaders and loading indicators
              </CardDescription>
            </CardHeader>
            <CardContent className="space-y-4">
              <div className="space-y-2">
                <Skeleton className="h-4 w-full" />
                <Skeleton className="h-4 w-4/5" />
                <Skeleton className="h-4 w-3/5" />
              </div>
              
              <div className="flex items-center space-x-4">
                <Skeleton className="h-12 w-12 rounded-full" />
                <div className="space-y-2">
                  <Skeleton className="h-4 w-32" />
                  <Skeleton className="h-4 w-24" />
                </div>
              </div>
            </CardContent>
          </Card>

          <Card>
            <CardHeader>
              <CardTitle>Empty States</CardTitle>
              <CardDescription>
                Placeholder content when no data is available
              </CardDescription>
            </CardHeader>
            <CardContent>
              <div className="text-center py-8 border-2 border-dashed border-muted rounded-lg">
                <Component className="h-8 w-8 mx-auto mb-2 text-muted-foreground opacity-50" />
                <h3 className="font-medium">No data available</h3>
                <p className="text-sm text-muted-foreground mt-1">
                  Get started by adding your first item.
                </p>
                <Button className="mt-4" size="sm">
                  Add Item
                </Button>
              </div>
            </CardContent>
          </Card>

          <Card>
            <CardHeader>
              <CardTitle>Error States</CardTitle>
              <CardDescription>
                Error handling and feedback patterns
              </CardDescription>
            </CardHeader>
            <CardContent>
              <div className="text-center py-8">
                <X className="h-8 w-8 mx-auto mb-2 text-destructive" />
                <h3 className="font-medium">Something went wrong</h3>
                <p className="text-sm text-muted-foreground mt-1">
                  We couldn't load this content. Please try again.
                </p>
                <Button variant="outline" className="mt-4" size="sm">
                  Try Again
                </Button>
              </div>
            </CardContent>
          </Card>
        </TabsContent>
      </Tabs>

      {/* Developer Notes */}
      <Card>
        <CardHeader>
          <CardTitle>Developer Notes</CardTitle>
          <CardDescription>
            Implementation guidelines for developers
          </CardDescription>
        </CardHeader>
        <CardContent className="space-y-4">
          <div className="prose prose-sm max-w-none">
            <h4>Tailwind CSS Integration</h4>
            <ul className="list-disc pl-6 space-y-1 text-sm">
              <li>Design tokens are mapped to CSS custom properties in globals.css</li>
              <li>Components use semantic token names (e.g., `bg-background`, `text-foreground`)</li>
              <li>Dark mode is handled automatically via the `.dark` class</li>
            </ul>

            <h4>Component Library</h4>
            <ul className="list-disc pl-6 space-y-1 text-sm">
              <li>All components are built with shadcn/ui as the foundation</li>
              <li>Components include proper accessibility attributes and keyboard support</li>
              <li>Consistent spacing using the 4/8pt grid system</li>
            </ul>

            <h4>Intended Technology Stack</h4>
            <ul className="list-disc pl-6 space-y-1 text-sm">
              <li><strong>Frontend:</strong> Next.js 14+ with App Router</li>
              <li><strong>Styling:</strong> Tailwind CSS v4.0 with custom properties</li>
              <li><strong>Backend:</strong> Supabase (Auth, Postgres, Storage)</li>
              <li><strong>Components:</strong> shadcn/ui with Radix UI primitives</li>
            </ul>
          </div>
        </CardContent>
      </Card>
    </div>
  );
}