import { Card, CardContent, CardDescription, CardHeader, CardTitle } from '../ui/card';
import { Button } from '../ui/button';
import { Badge } from '../ui/badge';
import { Progress } from '../ui/progress';
import { GraduationCap, BookOpen, Award, Users, Clock, Play } from 'lucide-react';

export function Training() {
  return (
    <div className="space-y-6">
      <div>
        <h1>Training</h1>
        <p className="text-muted-foreground">
          Manage training programs, certifications, and professional development
        </p>
      </div>

      <div className="grid gap-4 md:grid-cols-2 lg:grid-cols-4">
        <Card>
          <CardContent className="flex items-center p-6">
            <GraduationCap className="h-8 w-8 text-skyshare-blue mr-4" />
            <div>
              <p className="text-2xl font-medium">24</p>
              <p className="text-sm text-muted-foreground">Active Courses</p>
            </div>
          </CardContent>
        </Card>

        <Card>
          <CardContent className="flex items-center p-6">
            <Award className="h-8 w-8 text-skyshare-success mr-4" />
            <div>
              <p className="text-2xl font-medium">156</p>
              <p className="text-sm text-muted-foreground">Certifications</p>
            </div>
          </CardContent>
        </Card>

        <Card>
          <CardContent className="flex items-center p-6">
            <Users className="h-8 w-8 text-skyshare-blue mr-4" />
            <div>
              <p className="text-2xl font-medium">32</p>
              <p className="text-sm text-muted-foreground">Trainees</p>
            </div>
          </CardContent>
        </Card>

        <Card>
          <CardContent className="flex items-center p-6">
            <Clock className="h-8 w-8 text-skyshare-warning mr-4" />
            <div>
              <p className="text-2xl font-medium">12</p>
              <p className="text-sm text-muted-foreground">Expiring Soon</p>
            </div>
          </CardContent>
        </Card>
      </div>

      <div className="grid gap-6 lg:grid-cols-2">
        <Card>
          <CardHeader>
            <CardTitle>My Training Progress</CardTitle>
            <CardDescription>
              Current training modules and completion status
            </CardDescription>
          </CardHeader>
          <CardContent>
            <div className="space-y-4">
              <div className="space-y-2">
                <div className="flex items-center justify-between">
                  <h4 className="font-medium">Aircraft Systems Fundamentals</h4>
                  <Badge className="bg-skyshare-success/10 text-skyshare-success">85%</Badge>
                </div>
                <Progress value={85} className="h-2" />
                <p className="text-xs text-muted-foreground">Due: Feb 15, 2024</p>
              </div>

              <div className="space-y-2">
                <div className="flex items-center justify-between">
                  <h4 className="font-medium">Safety Procedures Update</h4>
                  <Badge className="bg-skyshare-warning/10 text-skyshare-warning">60%</Badge>
                </div>
                <Progress value={60} className="h-2" />
                <p className="text-xs text-muted-foreground">Due: Jan 30, 2024</p>
              </div>

              <div className="space-y-2">
                <div className="flex items-center justify-between">
                  <h4 className="font-medium">Tool Certification Renewal</h4>
                  <Badge className="bg-skyshare-red/10 text-skyshare-red">Overdue</Badge>
                </div>
                <Progress value={0} className="h-2" />
                <p className="text-xs text-muted-foreground">Due: Jan 10, 2024</p>
              </div>

              <Button className="w-full mt-4">
                <Play className="h-4 w-4 mr-2" />
                Continue Learning
              </Button>
            </div>
          </CardContent>
        </Card>

        <Card>
          <CardHeader>
            <CardTitle>Available Courses</CardTitle>
            <CardDescription>
              Browse and enroll in new training programs
            </CardDescription>
          </CardHeader>
          <CardContent>
            <div className="space-y-4">
              <div className="flex items-center justify-between p-4 border rounded-lg">
                <div className="flex items-center gap-3">
                  <BookOpen className="h-5 w-5 text-skyshare-blue" />
                  <div>
                    <p className="font-medium">Advanced Avionics Troubleshooting</p>
                    <p className="text-sm text-muted-foreground">8 hours • Intermediate</p>
                  </div>
                </div>
                <Button size="sm">Enroll</Button>
              </div>

              <div className="flex items-center justify-between p-4 border rounded-lg">
                <div className="flex items-center gap-3">
                  <BookOpen className="h-5 w-5 text-skyshare-blue" />
                  <div>
                    <p className="font-medium">Composite Repair Techniques</p>
                    <p className="text-sm text-muted-foreground">12 hours • Advanced</p>
                  </div>
                </div>
                <Button size="sm">Enroll</Button>
              </div>

              <div className="flex items-center justify-between p-4 border rounded-lg">
                <div className="flex items-center gap-3">
                  <BookOpen className="h-5 w-5 text-skyshare-blue" />
                  <div>
                    <p className="font-medium">Regulatory Compliance 2024</p>
                    <p className="text-sm text-muted-foreground">4 hours • Required</p>
                  </div>
                </div>
                <Button size="sm">Enroll</Button>
              </div>
            </div>
          </CardContent>
        </Card>
      </div>

      <div className="grid gap-6 lg:grid-cols-3">
        <Card>
          <CardHeader>
            <CardTitle>Certifications</CardTitle>
            <CardDescription>
              Current certification status
            </CardDescription>
          </CardHeader>
          <CardContent>
            <div className="space-y-3">
              <div className="flex items-center justify-between">
                <div className="flex items-center gap-2">
                  <Award className="h-4 w-4 text-skyshare-success" />
                  <span className="text-sm">A&P License</span>
                </div>
                <Badge className="bg-skyshare-success/10 text-skyshare-success">Valid</Badge>
              </div>
              <div className="flex items-center justify-between">
                <div className="flex items-center gap-2">
                  <Award className="h-4 w-4 text-skyshare-success" />
                  <span className="text-sm">IA Certificate</span>
                </div>
                <Badge className="bg-skyshare-success/10 text-skyshare-success">Valid</Badge>
              </div>
              <div className="flex items-center justify-between">
                <div className="flex items-center gap-2">
                  <Award className="h-4 w-4 text-skyshare-warning" />
                  <span className="text-sm">Boeing 737 Type</span>
                </div>
                <Badge className="bg-skyshare-warning/10 text-skyshare-warning">Expires Soon</Badge>
              </div>
            </div>
          </CardContent>
        </Card>

        <Card>
          <CardHeader>
            <CardTitle>Team Training</CardTitle>
            <CardDescription>
              Department training overview
            </CardDescription>
          </CardHeader>
          <CardContent>
            <div className="space-y-3">
              <div className="flex justify-between">
                <span className="text-sm">Compliance Rate</span>
                <span className="font-medium text-skyshare-success">94%</span>
              </div>
              <div className="flex justify-between">
                <span className="text-sm">Active Trainees</span>
                <span className="font-medium">8</span>
              </div>
              <div className="flex justify-between">
                <span className="text-sm">Pending Reviews</span>
                <span className="font-medium text-skyshare-warning">3</span>
              </div>
            </div>
          </CardContent>
        </Card>

        <Card>
          <CardHeader>
            <CardTitle>Resources</CardTitle>
            <CardDescription>
              Training materials and tools
            </CardDescription>
          </CardHeader>
          <CardContent>
            <div className="space-y-2">
              <Button variant="outline" className="w-full justify-start">
                <BookOpen className="h-4 w-4 mr-2" />
                Training Library
              </Button>
              <Button variant="outline" className="w-full justify-start">
                <Award className="h-4 w-4 mr-2" />
                Certification Tracker
              </Button>
              <Button variant="outline" className="w-full justify-start">
                <Users className="h-4 w-4 mr-2" />
                Training Schedule
              </Button>
            </div>
          </CardContent>
        </Card>
      </div>
    </div>
  );
}