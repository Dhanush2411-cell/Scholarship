import { Card, CardContent, CardHeader, CardTitle } from "../components/ui/card";
import { Button } from "../components/ui/button";
import { Badge } from "../components/ui/badge";
import { Clock, TrendingUp, Trophy, FileText, Bell, DollarSign, Plus } from "lucide-react";
import { DashboardStats } from "../components/dashboard-stats";
import { useScholarships } from "../contexts/ScholarshipContext";
import { useNavigate } from "react-router-dom";

export function Dashboard() {
  const { scholarships, applications, isLoading } = useScholarships();
  const navigate = useNavigate();

  const dashboardStats = {
    totalApplications: applications.length,
    pendingApplications: applications.filter(a => a.status === 'submitted' || a.status === 'under_review').length,
    awardedScholarships: applications.filter(a => a.status === 'awarded').length,
    totalAwarded: applications
      .filter(a => a.status === 'awarded')
      .reduce((sum, app) => {
        const amount = parseInt(app.amount.replace(/[₹,]/g, ''));
        return sum + amount;
      }, 0)
      .toLocaleString('en-IN', { style: 'currency', currency: 'INR', maximumFractionDigits: 0 }),
    averageAward: applications.filter(a => a.status === 'awarded').length > 0
      ? (applications
          .filter(a => a.status === 'awarded')
          .reduce((sum, app) => {
            const amount = parseInt(app.amount.replace(/[₹,]/g, ''));
            return sum + amount;
          }, 0) / applications.filter(a => a.status === 'awarded').length)
          .toLocaleString('en-IN', { style: 'currency', currency: 'INR', maximumFractionDigits: 0 })
      : '₹0',
    applicationSuccessRate: applications.length > 0
      ? Math.round((applications.filter(a => a.status === 'awarded').length / applications.length) * 100)
      : 0,
    upcomingDeadlines: scholarships.filter(s => {
      const deadline = new Date(s.deadline);
      const now = new Date();
      const daysLeft = Math.ceil((deadline.getTime() - now.getTime()) / (1000 * 60 * 60 * 24));
      return daysLeft > 0 && daysLeft <= 30;
    }).length
  };

  if (isLoading) {
    return (
      <div className="flex items-center justify-center h-64">
        <div className="text-muted-foreground">Loading dashboard...</div>
      </div>
    );
  }

  return (
    <div className="space-y-6">
      <DashboardStats stats={dashboardStats} />
      
      {/* Recent Activity */}
      <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
        <Card>
          <CardHeader>
            <CardTitle className="flex items-center gap-2">
              <Clock className="h-5 w-5" />
              Upcoming Deadlines
            </CardTitle>
          </CardHeader>
          <CardContent className="space-y-3">
            {scholarships.slice(0, 3).map(scholarship => {
              const daysLeft = Math.ceil((new Date(scholarship.deadline).getTime() - new Date().getTime()) / (1000 * 60 * 60 * 24));
              return (
                <div key={scholarship.id} className="flex items-center justify-between p-3 bg-muted/50 rounded-lg">
                  <div>
                    <p className="font-medium text-sm">{scholarship.title}</p>
                    <p className="text-xs text-muted-foreground">{scholarship.organization}</p>
                  </div>
                  <Badge variant={daysLeft <= 7 ? "destructive" : "outline"}>
                    {daysLeft} days
                  </Badge>
                </div>
              );
            })}
          </CardContent>
        </Card>

        <Card>
          <CardHeader>
            <CardTitle className="flex items-center gap-2">
              <TrendingUp className="h-5 w-5" />
              Recent Activity
            </CardTitle>
          </CardHeader>
          <CardContent className="space-y-3">
            {applications.slice(0, 3).map((app, index) => (
              <div
                key={app.id}
                className={`flex items-center gap-3 p-3 rounded-lg ${
                  app.status === 'awarded'
                    ? 'bg-green-50'
                    : app.status === 'under_review'
                    ? 'bg-blue-50'
                    : 'bg-orange-50'
                }`}
              >
                {app.status === 'awarded' ? (
                  <Trophy className="h-8 w-8 text-green-600" />
                ) : app.status === 'under_review' ? (
                  <FileText className="h-8 w-8 text-blue-600" />
                ) : (
                  <Bell className="h-8 w-8 text-orange-600" />
                )}
                <div>
                  <p className="font-medium text-sm">
                    {app.status === 'awarded' ? 'Scholarship Awarded!' : 
                     app.status === 'under_review' ? 'Application Under Review' : 
                     'Document Required'}
                  </p>
                  <p className="text-xs text-muted-foreground">{app.scholarshipTitle}</p>
                </div>
              </div>
            ))}
          </CardContent>
        </Card>
      </div>

      {/* Featured Scholarships */}
      <Card>
        <CardHeader>
          <div className="flex items-center justify-between">
            <CardTitle className="flex items-center gap-2">
              <DollarSign className="h-5 w-5" />
              Recommended Scholarships
            </CardTitle>
            <Button variant="outline" size="sm" onClick={() => navigate('/search')}>
              View All
            </Button>
          </div>
        </CardHeader>
        <CardContent>
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4">
            {scholarships.slice(0, 3).map(scholarship => (
              <div key={scholarship.id} className="border rounded-lg p-4 space-y-3">
                <div className="flex justify-between items-start">
                  <Badge variant="secondary">{scholarship.category}</Badge>
                  <span className="font-medium text-green-600">{scholarship.amount}</span>
                </div>
                <div>
                  <h4 className="font-medium">{scholarship.title}</h4>
                  <p className="text-sm text-muted-foreground">{scholarship.organization}</p>
                </div>
                <div className="flex gap-2">
                  <Button
                    size="sm"
                    variant="outline"
                    className="flex-1"
                    onClick={() => navigate(`/scholarship/${scholarship.id}`)}
                  >
                    View Details
                  </Button>
                  <Button
                    size="sm"
                    className="flex-1"
                    onClick={() => navigate('/applications/new')}
                  >
                    Apply
                  </Button>
                </div>
              </div>
            ))}
          </div>
        </CardContent>
      </Card>
    </div>
  );
}
