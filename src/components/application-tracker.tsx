import { Badge } from "./ui/badge";
import { Button } from "./ui/button";
import { Card, CardContent, CardHeader, CardTitle } from "./ui/card";
import { Progress } from "./ui/progress";
import { Calendar, Eye, FileText, Clock } from "lucide-react";

interface Application {
  id: string;
  scholarshipTitle: string;
  organization: string;
  amount: string;
  appliedDate: string;
  deadline: string;
  status: 'submitted' | 'under_review' | 'interview' | 'awarded' | 'rejected';
  completionPercentage: number;
  nextStep?: string;
  documents: { name: string; uploaded: boolean }[];
}

interface ApplicationTrackerProps {
  applications: Application[];
  onViewApplication?: (id: string) => void;
  onUploadDocument?: (applicationId: string, documentName: string) => void;
}

export function ApplicationTracker({ applications, onViewApplication, onUploadDocument }: ApplicationTrackerProps) {
  const getStatusInfo = (status: string) => {
    switch (status) {
      case 'submitted':
        return { color: 'bg-blue-100 text-blue-800', label: 'Submitted' };
      case 'under_review':
        return { color: 'bg-yellow-100 text-yellow-800', label: 'Under Review' };
      case 'interview':
        return { color: 'bg-purple-100 text-purple-800', label: 'Interview Stage' };
      case 'awarded':
        return { color: 'bg-green-100 text-green-800', label: 'Awarded' };
      case 'rejected':
        return { color: 'bg-red-100 text-red-800', label: 'Rejected' };
      default:
        return { color: 'bg-gray-100 text-gray-800', label: 'Unknown' };
    }
  };

  const getDaysUntilDeadline = (deadline: string) => {
    const now = new Date();
    const deadlineDate = new Date(deadline);
    const diffTime = deadlineDate.getTime() - now.getTime();
    const diffDays = Math.ceil(diffTime / (1000 * 60 * 60 * 24));
    return diffDays;
  };

  return (
    <div className="space-y-4">
      {applications.map((application) => {
        const statusInfo = getStatusInfo(application.status);
        const daysLeft = getDaysUntilDeadline(application.deadline);
        const pendingDocs = application.documents.filter(doc => !doc.uploaded);

        return (
          <Card key={application.id}>
            <CardHeader>
              <div className="flex justify-between items-start">
                <div>
                  <CardTitle className="text-lg">{application.scholarshipTitle}</CardTitle>
                  <p className="text-muted-foreground">{application.organization}</p>
                </div>
                <Badge className={statusInfo.color}>
                  {statusInfo.label}
                </Badge>
              </div>
            </CardHeader>

            <CardContent className="space-y-4">
              <div className="grid grid-cols-1 md:grid-cols-3 gap-4 text-sm">
                <div className="flex items-center gap-2">
                  <Calendar className="h-4 w-4 text-blue-600" />
                  <span>Applied: {new Date(application.appliedDate).toLocaleDateString()}</span>
                </div>
                <div className="flex items-center gap-2">
                  <Clock className="h-4 w-4 text-orange-600" />
                  <span>Deadline: {new Date(application.deadline).toLocaleDateString()}</span>
                  {daysLeft > 0 && (
                    <span className="text-orange-600">({daysLeft} days left)</span>
                  )}
                </div>
                <div className="flex items-center gap-2">
                  <span className="font-medium">{application.amount}</span>
                </div>
              </div>

              {application.completionPercentage < 100 && (
                <div>
                  <div className="flex justify-between items-center mb-2">
                    <span className="text-sm font-medium">Application Completion</span>
                    <span className="text-sm text-muted-foreground">{application.completionPercentage}%</span>
                  </div>
                  <Progress value={application.completionPercentage} className="h-2" />
                </div>
              )}

              {pendingDocs.length > 0 && (
                <div className="bg-orange-50 p-3 rounded-lg">
                  <h4 className="font-medium text-orange-800 mb-2 flex items-center gap-2">
                    <FileText className="h-4 w-4" />
                    Pending Documents ({pendingDocs.length})
                  </h4>
                  <div className="space-y-2">
                    {pendingDocs.map((doc, index) => (
                      <div key={index} className="flex justify-between items-center">
                        <span className="text-sm text-orange-700">{doc.name}</span>
                        <Button
                          size="sm"
                          variant="outline"
                          onClick={() => onUploadDocument?.(application.id, doc.name)}
                        >
                          Upload
                        </Button>
                      </div>
                    ))}
                  </div>
                </div>
              )}

              {application.nextStep && (
                <div className="bg-blue-50 p-3 rounded-lg">
                  <h4 className="font-medium text-blue-800 mb-1">Next Step</h4>
                  <p className="text-sm text-blue-700">{application.nextStep}</p>
                </div>
              )}

              <div className="flex gap-2">
                <Button
                  variant="outline"
                  size="sm"
                  onClick={() => onViewApplication?.(application.id)}
                  className="flex items-center gap-2"
                >
                  <Eye className="h-4 w-4" />
                  View Details
                </Button>
              </div>
            </CardContent>
          </Card>
        );
      })}

      {applications.length === 0 && (
        <Card>
          <CardContent className="text-center py-8">
            <FileText className="h-12 w-12 text-muted-foreground mx-auto mb-4" />
            <h3 className="font-medium mb-2">No Applications Yet</h3>
            <p className="text-sm text-muted-foreground">
              Start by browsing available scholarships and submitting your first application.
            </p>
          </CardContent>
        </Card>
      )}
    </div>
  );
}