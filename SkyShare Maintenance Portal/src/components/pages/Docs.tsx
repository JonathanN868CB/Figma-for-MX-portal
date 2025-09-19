import { ExternalLink, FileText, Pin, Book, Settings, Wrench } from 'lucide-react';
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from '../ui/card';
import { Button } from '../ui/button';

export function Docs() {
  const pinnedLinks = [
    {
      title: 'Traxol',
      description: 'Aircraft maintenance tracking system',
      url: 'https://traxol.com',
      icon: Settings,
      category: 'External'
    },
    {
      title: 'CAMP Systems',
      description: 'Maintenance program management',
      url: 'https://camp.aero',
      icon: Wrench,
      category: 'External'
    },
    {
      title: 'Cessna Service Center',
      description: 'OEM support and documentation',
      url: 'https://cessna.txtav.com',
      icon: FileText,
      category: 'OEM'
    },
    {
      title: 'Gulfstream Support',
      description: 'Technical publications and service',
      url: 'https://gulfstream.com',
      icon: FileText,
      category: 'OEM'
    }
  ];

  const internalDocs = [
    {
      title: 'Maintenance Procedures Manual',
      description: 'Standard operating procedures for all maintenance activities',
      lastUpdated: '2024-12-15',
      category: 'Procedures'
    },
    {
      title: 'Safety Guidelines',
      description: 'Safety protocols and emergency procedures',
      lastUpdated: '2024-11-28',
      category: 'Safety'
    },
    {
      title: 'Tool Calibration Records',
      description: 'Equipment calibration logs and schedules',
      lastUpdated: '2025-01-02',
      category: 'Equipment'
    },
    {
      title: 'Vendor Contact Directory',
      description: 'Authorized service providers and parts suppliers',
      lastUpdated: '2024-12-22',
      category: 'Contacts'
    },
    {
      title: 'Training Requirements',
      description: 'Certification and training documentation',
      lastUpdated: '2024-10-14',
      category: 'Training'
    }
  ];

  const getCategoryColor = (category: string) => {
    switch (category) {
      case 'External': return 'bg-blue-100 text-blue-800 dark:bg-blue-900 dark:text-blue-300';
      case 'OEM': return 'bg-green-100 text-green-800 dark:bg-green-900 dark:text-green-300';
      case 'Procedures': return 'bg-purple-100 text-purple-800 dark:bg-purple-900 dark:text-purple-300';
      case 'Safety': return 'bg-red-100 text-red-800 dark:bg-red-900 dark:text-red-300';
      case 'Equipment': return 'bg-yellow-100 text-yellow-800 dark:bg-yellow-900 dark:text-yellow-300';
      case 'Contacts': return 'bg-indigo-100 text-indigo-800 dark:bg-indigo-900 dark:text-indigo-300';
      case 'Training': return 'bg-pink-100 text-pink-800 dark:bg-pink-900 dark:text-pink-300';
      default: return 'bg-gray-100 text-gray-800 dark:bg-gray-900 dark:text-gray-300';
    }
  };

  return (
    <div className="space-y-6">
      {/* Header */}
      <div>
        <h1 className="text-3xl font-bold">Documentation & Quick Links</h1>
        <p className="text-muted-foreground">
          Access maintenance documentation, external systems, and quick references
        </p>
      </div>

      {/* Pinned Links */}
      <section>
        <div className="flex items-center gap-2 mb-4">
          <Pin className="h-5 w-5 text-muted-foreground" />
          <h2 className="text-xl font-semibold">Pinned Links</h2>
        </div>
        
        <div className="grid gap-4 md:grid-cols-2 lg:grid-cols-4">
          {pinnedLinks.map((link, index) => (
            <Card key={index} className="hover:shadow-md transition-shadow cursor-pointer">
              <CardHeader className="pb-3">
                <div className="flex items-start justify-between">
                  <div className="flex items-center gap-3">
                    <div className="flex h-10 w-10 items-center justify-center rounded-lg bg-primary/10">
                      <link.icon className="h-5 w-5 text-primary" />
                    </div>
                    <div className="flex-1 min-w-0">
                      <CardTitle className="text-base truncate">{link.title}</CardTitle>
                      <span className={`inline-block px-2 py-1 text-xs rounded-full mt-1 ${getCategoryColor(link.category)}`}>
                        {link.category}
                      </span>
                    </div>
                  </div>
                  <ExternalLink className="h-4 w-4 text-muted-foreground" />
                </div>
              </CardHeader>
              <CardContent>
                <p className="text-sm text-muted-foreground">{link.description}</p>
              </CardContent>
            </Card>
          ))}
        </div>

        {/* Empty State for More Links */}
        <Card className="mt-4 border-dashed">
          <CardContent className="pt-6">
            <div className="text-center py-4">
              <ExternalLink className="h-8 w-8 mx-auto mb-2 text-muted-foreground opacity-50" />
              <p className="text-muted-foreground">
                More external systems and OEM portals will be added here as needed.
              </p>
            </div>
          </CardContent>
        </Card>
      </section>

      {/* Internal Documentation */}
      <section>
        <div className="flex items-center gap-2 mb-4">
          <Book className="h-5 w-5 text-muted-foreground" />
          <h2 className="text-xl font-semibold">Internal Documentation</h2>
        </div>

        <Card>
          <CardHeader>
            <CardTitle>Maintenance Documentation Library</CardTitle>
            <CardDescription>
              Standard procedures, safety guidelines, and reference materials
            </CardDescription>
          </CardHeader>
          <CardContent>
            <div className="space-y-4">
              {internalDocs.map((doc, index) => (
                <div key={index} className="flex items-center justify-between p-4 border rounded-lg hover:bg-muted/50 transition-colors">
                  <div className="flex items-center gap-3">
                    <FileText className="h-5 w-5 text-muted-foreground" />
                    <div>
                      <h4 className="font-medium">{doc.title}</h4>
                      <p className="text-sm text-muted-foreground">{doc.description}</p>
                      <div className="flex items-center gap-2 mt-1">
                        <span className={`px-2 py-1 text-xs rounded-full ${getCategoryColor(doc.category)}`}>
                          {doc.category}
                        </span>
                        <span className="text-xs text-muted-foreground">
                          Updated {new Date(doc.lastUpdated).toLocaleDateString()}
                        </span>
                      </div>
                    </div>
                  </div>
                  <Button variant="ghost" size="sm">
                    View
                  </Button>
                </div>
              ))}
            </div>

            {/* Empty State */}
            <div className="text-center py-8 border-2 border-dashed border-muted rounded-lg mt-6">
              <FileText className="h-8 w-8 mx-auto mb-2 text-muted-foreground opacity-50" />
              <p className="text-muted-foreground">
                Additional documentation will be organized here as the system grows.
              </p>
              <Button variant="outline" className="mt-3" size="sm">
                Upload Document
              </Button>
            </div>
          </CardContent>
        </Card>
      </section>

      {/* Quick Reference */}
      <section>
        <h2 className="text-xl font-semibold mb-4">Quick Reference</h2>
        
        <div className="grid gap-4 md:grid-cols-3">
          <Card>
            <CardHeader className="pb-3">
              <CardTitle className="text-base">Emergency Contacts</CardTitle>
            </CardHeader>
            <CardContent className="space-y-2 text-sm">
              <div className="flex justify-between">
                <span>Maintenance Control:</span>
                <span className="font-medium">+1-617-555-0123</span>
              </div>
              <div className="flex justify-between">
                <span>Safety Officer:</span>
                <span className="font-medium">+1-617-555-0124</span>
              </div>
              <div className="flex justify-between">
                <span>24/7 Support:</span>
                <span className="font-medium">+1-800-555-HELP</span>
              </div>
            </CardContent>
          </Card>

          <Card>
            <CardHeader className="pb-3">
              <CardTitle className="text-base">Base Operations</CardTitle>
            </CardHeader>
            <CardContent className="space-y-2 text-sm">
              <div className="flex justify-between">
                <span>KBOS (Boston):</span>
                <span className="font-medium">+1-617-555-0201</span>
              </div>
              <div className="flex justify-between">
                <span>KJFK (New York):</span>
                <span className="font-medium">+1-718-555-0202</span>
              </div>
              <div className="flex justify-between">
                <span>KDCA (Washington):</span>
                <span className="font-medium">+1-202-555-0203</span>
              </div>
            </CardContent>
          </Card>

          <Card>
            <CardHeader className="pb-3">
              <CardTitle className="text-base">System Status</CardTitle>
            </CardHeader>
            <CardContent className="space-y-2 text-sm">
              <div className="flex justify-between items-center">
                <span>Traxol:</span>
                <div className="flex items-center gap-1">
                  <div className="w-2 h-2 bg-green-500 rounded-full"></div>
                  <span className="text-green-600">Online</span>
                </div>
              </div>
              <div className="flex justify-between items-center">
                <span>CAMP:</span>
                <div className="flex items-center gap-1">
                  <div className="w-2 h-2 bg-green-500 rounded-full"></div>
                  <span className="text-green-600">Online</span>
                </div>
              </div>
              <div className="flex justify-between items-center">
                <span>Weather Data:</span>
                <div className="flex items-center gap-1">
                  <div className="w-2 h-2 bg-yellow-500 rounded-full"></div>
                  <span className="text-yellow-600">Delayed</span>
                </div>
              </div>
            </CardContent>
          </Card>
        </div>
      </section>
    </div>
  );
}