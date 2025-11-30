import { Button } from "../components/ui/button";
import { Plus } from "lucide-react";
import { ApplicationTracker } from "../components/application-tracker";
import { useScholarships } from "../contexts/ScholarshipContext";
import { useNavigate } from "react-router-dom";

export function ApplicationsPage() {
  const { applications, isLoading } = useScholarships();
  const navigate = useNavigate();

  const handleViewApplication = (applicationId: string) => {
    navigate(`/application/${applicationId}`);
  };

  const handleUploadDocument = (applicationId: string, documentName: string) => {
    console.log("Uploading document:", documentName, "for application:", applicationId);
    // In a real app, this would open a file upload dialog
  };

  if (isLoading) {
    return (
      <div className="flex items-center justify-center h-64">
        <div className="text-muted-foreground">Loading applications...</div>
      </div>
    );
  }

  return (
    <div className="space-y-6">
      <div className="flex items-center justify-between">
        <div>
          <h2 className="text-3xl font-bold">My Applications</h2>
          <p className="text-muted-foreground mt-1">
            Track and manage your scholarship applications
          </p>
        </div>
        <Button className="flex items-center gap-2" onClick={() => navigate('/search')}>
          <Plus className="h-4 w-4" />
          New Application
        </Button>
      </div>
      <ApplicationTracker
        applications={applications}
        onViewApplication={handleViewApplication}
        onUploadDocument={handleUploadDocument}
      />
    </div>
  );
}
