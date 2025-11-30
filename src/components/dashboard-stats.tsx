import { Card, CardContent, CardHeader, CardTitle } from "./ui/card";
import { Badge } from "./ui/badge";
import { Progress } from "./ui/progress";
import { DollarSign, FileText, Trophy, Clock, TrendingUp } from "lucide-react";

interface DashboardStatsProps {
  stats: {
    totalApplications: number;
    pendingApplications: number;
    awardedScholarships: number;
    totalAwarded: string;
    averageAward: string;
    applicationSuccessRate: number;
    upcomingDeadlines: number;
  };
}

export function DashboardStats({ stats }: DashboardStatsProps) {
  return (
    <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
      <Card>
        <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
          <CardTitle className="text-sm font-medium">Total Applications</CardTitle>
          <FileText className="h-4 w-4 text-muted-foreground" />
        </CardHeader>
        <CardContent>
          <div className="text-2xl font-bold">{stats.totalApplications}</div>
          <div className="flex items-center gap-2 mt-2">
            <Badge variant="secondary" className="text-xs">
              {stats.pendingApplications} pending
            </Badge>
          </div>
        </CardContent>
      </Card>

      <Card>
        <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
          <CardTitle className="text-sm font-medium">Scholarships Awarded</CardTitle>
          <Trophy className="h-4 w-4 text-yellow-600" />
        </CardHeader>
        <CardContent>
          <div className="text-2xl font-bold">{stats.awardedScholarships}</div>
          <p className="text-xs text-muted-foreground mt-1">
            {stats.applicationSuccessRate}% success rate
          </p>
        </CardContent>
      </Card>

      <Card>
        <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
          <CardTitle className="text-sm font-medium">Total Awarded</CardTitle>
          <DollarSign className="h-4 w-4 text-green-600" />
        </CardHeader>
        <CardContent>
          <div className="text-2xl font-bold">{stats.totalAwarded}</div>
          <p className="text-xs text-muted-foreground mt-1">
            Avg: {stats.averageAward}
          </p>
        </CardContent>
      </Card>

      <Card>
        <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
          <CardTitle className="text-sm font-medium">Upcoming Deadlines</CardTitle>
          <Clock className="h-4 w-4 text-orange-600" />
        </CardHeader>
        <CardContent>
          <div className="text-2xl font-bold">{stats.upcomingDeadlines}</div>
          <p className="text-xs text-muted-foreground mt-1">
            Next 30 days
          </p>
        </CardContent>
      </Card>

      {/* Success Rate Progress */}
      <Card className="md:col-span-2">
        <CardHeader>
          <CardTitle className="text-sm font-medium flex items-center gap-2">
            <TrendingUp className="h-4 w-4" />
            Application Success Rate
          </CardTitle>
        </CardHeader>
        <CardContent>
          <div className="space-y-2">
            <div className="flex justify-between text-sm">
              <span>Current Success Rate</span>
              <span className="font-medium">{stats.applicationSuccessRate}%</span>
            </div>
            <Progress value={stats.applicationSuccessRate} className="h-2" />
            <p className="text-xs text-muted-foreground">
              Based on {stats.totalApplications} applications submitted
            </p>
          </div>
        </CardContent>
      </Card>

      {/* Quick Actions */}
      <Card className="md:col-span-2">
        <CardHeader>
          <CardTitle className="text-sm font-medium">Quick Actions</CardTitle>
        </CardHeader>
        <CardContent>
          <div className="grid grid-cols-2 gap-2">
            <div className="p-3 bg-blue-50 rounded-lg text-center">
              <FileText className="h-6 w-6 text-blue-600 mx-auto mb-1" />
              <p className="text-xs font-medium text-blue-800">Find Scholarships</p>
            </div>
            <div className="p-3 bg-green-50 rounded-lg text-center">
              <Trophy className="h-6 w-6 text-green-600 mx-auto mb-1" />
              <p className="text-xs font-medium text-green-800">Track Applications</p>
            </div>
            <div className="p-3 bg-orange-50 rounded-lg text-center">
              <Clock className="h-6 w-6 text-orange-600 mx-auto mb-1" />
              <p className="text-xs font-medium text-orange-800">Check Deadlines</p>
            </div>
            <div className="p-3 bg-purple-50 rounded-lg text-center">
              <DollarSign className="h-6 w-6 text-purple-600 mx-auto mb-1" />
              <p className="text-xs font-medium text-purple-800">View Awards</p>
            </div>
          </div>
        </CardContent>
      </Card>
    </div>
  );
}