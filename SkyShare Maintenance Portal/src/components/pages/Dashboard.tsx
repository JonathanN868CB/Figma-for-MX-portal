import { Calendar, Wrench, FileText, TrendingUp } from 'lucide-react';
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from '../ui/card';
import { Skeleton } from '../ui/skeleton';

export function Dashboard() {
  return (
    <div className="space-y-6">
      {/* Clean Hero Section */}
      <div className="space-y-2">
        <h1 className="text-3xl font-bold text-skyshare-black">Welcome back to SkyShare</h1>
        <p className="text-skyshare-grey">
          Your maintenance operations overview for today
        </p>
      </div>

      {/* Clean Professional Stats */}
      <div className="grid gap-4 md:grid-cols-2 lg:grid-cols-4">
        <Card className="border-l-4 border-l-skyshare-red">
          <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
            <CardTitle className="text-sm font-medium">Active Aircraft</CardTitle>
            <div className="h-8 w-8 rounded-full bg-skyshare-red/10 flex items-center justify-center">
              <TrendingUp className="h-4 w-4 text-skyshare-red" />
            </div>
          </CardHeader>
          <CardContent>
            <div className="text-2xl font-bold text-skyshare-black">24</div>
            <p className="text-xs text-skyshare-success">
              +2 from last month
            </p>
          </CardContent>
        </Card>
        <Card className="border-l-4 border-l-skyshare-grey-dark">
          <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
            <CardTitle className="text-sm font-medium">Upcoming Checks</CardTitle>
            <div className="h-8 w-8 rounded-full bg-skyshare-grey/10 flex items-center justify-center">
              <Wrench className="h-4 w-4 text-skyshare-grey-dark" />
            </div>
          </CardHeader>
          <CardContent>
            <div className="text-2xl font-bold text-skyshare-black">8</div>
            <p className="text-xs text-skyshare-grey">
              Next 30 days
            </p>
          </CardContent>
        </Card>
        <Card className="border-l-4 border-l-skyshare-warning">
          <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
            <CardTitle className="text-sm font-medium">Open Issues</CardTitle>
            <div className="h-8 w-8 rounded-full bg-skyshare-warning/10 flex items-center justify-center">
              <Calendar className="h-4 w-4 text-skyshare-warning" />
            </div>
          </CardHeader>
          <CardContent>
            <div className="text-2xl font-bold text-skyshare-black">3</div>
            <p className="text-xs text-skyshare-success">
              -2 from yesterday
            </p>
          </CardContent>
        </Card>
        <Card className="border-l-4 border-l-skyshare-blue">
          <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
            <CardTitle className="text-sm font-medium">Documentation</CardTitle>
            <div className="h-8 w-8 rounded-full bg-skyshare-blue/10 flex items-center justify-center">
              <FileText className="h-4 w-4 text-skyshare-blue" />
            </div>
          </CardHeader>
          <CardContent>
            <div className="text-2xl font-bold text-skyshare-black">156</div>
            <p className="text-xs text-skyshare-grey">
              Total documents
            </p>
          </CardContent>
        </Card>
      </div>

      {/* Main Content Grid */}
      <div className="grid gap-6 md:grid-cols-2 lg:grid-cols-3">
        {/* Upcoming Events */}
        <Card>
          <CardHeader>
            <CardTitle>Upcoming Events</CardTitle>
            <CardDescription>
              Your next maintenance activities
            </CardDescription>
          </CardHeader>
          <CardContent className="space-y-4">
            <div className="text-center py-8 text-muted-foreground">
              <div className="h-12 w-12 rounded-full bg-skyshare-red/10 flex items-center justify-center mx-auto mb-3">
                <Calendar className="h-6 w-6 text-skyshare-red" />
              </div>
              <p>Looks quiet for now—your maintenance world will appear here soon.</p>
            </div>
            <div className="space-y-2">
              <Skeleton className="h-4 w-full" />
              <Skeleton className="h-4 w-3/4" />
              <Skeleton className="h-4 w-1/2" />
            </div>
          </CardContent>
        </Card>

        {/* Open 14-Day Checks */}
        <Card>
          <CardHeader>
            <CardTitle>Open 14-Day Checks</CardTitle>
            <CardDescription>
              Active inspection cycles
            </CardDescription>
          </CardHeader>
          <CardContent className="space-y-4">
            <div className="text-center py-8 text-muted-foreground">
              <div className="h-12 w-12 rounded-full bg-skyshare-grey/10 flex items-center justify-center mx-auto mb-3">
                <Wrench className="h-6 w-6 text-skyshare-grey-dark" />
              </div>
              <p>No active checks right now. New inspections will show up here.</p>
            </div>
            <div className="space-y-2">
              <Skeleton className="h-4 w-full" />
              <Skeleton className="h-4 w-5/6" />
              <Skeleton className="h-4 w-2/3" />
            </div>
          </CardContent>
        </Card>

        {/* Recent Notes */}
        <Card>
          <CardHeader>
            <CardTitle>Recent Notes</CardTitle>
            <CardDescription>
              Latest maintenance entries
            </CardDescription>
          </CardHeader>
          <CardContent className="space-y-4">
            <div className="text-center py-8 text-muted-foreground">
              <div className="h-12 w-12 rounded-full bg-skyshare-blue/10 flex items-center justify-center mx-auto mb-3">
                <FileText className="h-6 w-6 text-skyshare-blue" />
              </div>
              <p>Start documenting—your notes and updates will live here.</p>
            </div>
            <div className="space-y-2">
              <Skeleton className="h-4 w-full" />
              <Skeleton className="h-4 w-4/5" />
              <Skeleton className="h-4 w-3/5" />
            </div>
          </CardContent>
        </Card>
      </div>
    </div>
  );
}