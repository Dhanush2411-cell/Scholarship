import { useParams, useNavigate } from "react-router-dom";
import { useScholarships } from "../contexts/ScholarshipContext";
import { Card, CardContent, CardHeader, CardTitle } from "../components/ui/card";
import { Button } from "../components/ui/button";
import { Badge } from "../components/ui/badge";
import { Progress } from "../components/ui/progress";
import { Separator } from "../components/ui/separator";
import {
  ArrowLeft,
  Calendar,
  DollarSign,
  Building2,
  Upload,
  CheckCircle2,
  Clock,
  AlertCircle,
  FileText,
  Download,
} from "lucide-react";
import { toast } from "sonner";
import { useState } from "react";

export function ApplicationDetailPage() {
  const { id } = useParams<{ id: string }>();
  const navigate = useNavigate();
  const { applications, updateApplication } = useScholarships();
  const [uploadingDoc, setUploadingDoc] = useState<string | null>(null);

  const application = applications.find(a => a.id === id);

  if (!application) {
    return (
      <div className="flex flex-col items-center justify-center h-64 space-y-4">
        <p className="text-muted-foreground">Application not found</p>
        <Button onClick={() => navigate('/applications')}>
          <ArrowLeft className="h-4 w-4 mr-2" />
          Back to Applications
        </Button>
      </div>
    );
  }

  const getStatusInfo = (status: string) => {
    switch (status) {
      case 'submitted':
        return {
          color: 'text-blue-600',
          bg: 'bg-blue-50 dark:bg-blue-900/20',
          border: 'border-blue-200 dark:border-blue-900',
          icon: <Clock className="h-5 w-5" />,
          label: 'Submitted',
          description: 'Your application is being processed'
        };
      case 'under_review':
        return {
          color: 'text-orange-600',
          bg: 'bg-orange-50 dark:bg-orange-900/20',
          border: 'border-orange-200 dark:border-orange-900',
          icon: <FileText className="h-5 w-5" />,
          label: 'Under Review',
          description: 'Committee is reviewing your application'
        };
      case 'interview':
        return {
          color: 'text-purple-600',
          bg: 'bg-purple-50 dark:bg-purple-900/20',
          border: 'border-purple-200 dark:border-purple-900',
          icon: <AlertCircle className="h-5 w-5" />,
          label: 'Interview Scheduled',
          description: 'Prepare for your interview'
        };
      case 'awarded':
        return {
          color: 'text-green-600',
          bg: 'bg-green-50 dark:bg-green-900/20',
          border: 'border-green-200 dark:border-green-900',
          icon: <CheckCircle2 className="h-5 w-5" />,
          label: 'Awarded',
          description: 'Congratulations! You received this scholarship'
        };
      case 'rejected':
        return {
          color: 'text-red-600',
          bg: 'bg-red-50 dark:bg-red-900/20',
          border: 'border-red-200 dark:border-red-900',
          icon: <AlertCircle className="h-5 w-5" />,
          label: 'Not Selected',
          description: 'Keep applying to other opportunities'
        };
      default:
        return {
          color: 'text-gray-600',
          bg: 'bg-gray-50',
          border: 'border-gray-200',
          icon: <Clock className="h-5 w-5" />,
          label: 'Unknown',
          description: 'Status unknown'
        };
    }
  };

  const statusInfo = getStatusInfo(application.status);
  const deadline = new Date(application.deadline);
  const appliedDate = new Date(application.appliedDate);

  const handleDocumentUpload = (docName: string) => {
    setUploadingDoc(docName);
    
    // Simulate upload delay
    setTimeout(() => {
      const updatedDocs = application.documents.map(doc =>
        doc.name === docName ? { ...doc, uploaded: true } : doc
      );
      
      const uploadedCount = updatedDocs.filter(d => d.uploaded).length;
      const newPercentage = Math.round((uploadedCount / updatedDocs.length) * 100);
      
      updateApplication(application.id, {
        documents: updatedDocs,
        completionPercentage: newPercentage
      });
      
      setUploadingDoc(null);
      toast.success(`${docName} uploaded successfully!`);
    }, 1500);
  };

  const handleDownloadReceipt = () => {
    toast.info("Receipt downloaded successfully");
  };

  return (
    <div className="space-y-6">
      {/* Header */}
      <div className="flex items-center justify-between">
        <Button
          variant="ghost"
          onClick={() => navigate('/applications')}
          className="gap-2"
        >
          <ArrowLeft className="h-4 w-4" />
          Back to Applications
        </Button>
        <Badge variant={application.status === 'awarded' ? 'default' : 'secondary'}>
          {statusInfo.label}
        </Badge>
      </div>

      {/* Main Content */}
      <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
        {/* Left Column - Application Details */}
        <div className="lg:col-span-2 space-y-6">
          <Card>
            <CardHeader>
              <CardTitle className="text-2xl">{application.scholarshipTitle}</CardTitle>
              <div className="flex items-center gap-2 text-muted-foreground">
                <Building2 className="h-4 w-4" />
                {application.organization}
              </div>
            </CardHeader>
            <CardContent className="space-y-6">
              {/* Status Banner */}
              <div className={`p-4 rounded-lg border ${statusInfo.bg} ${statusInfo.border}`}>
                <div className="flex items-start gap-3">
                  <div className={statusInfo.color}>
                    {statusInfo.icon}
                  </div>
                  <div>
                    <p className={`font-medium ${statusInfo.color}`}>
                      {statusInfo.label}
                    </p>
                    <p className="text-sm text-muted-foreground mt-1">
                      {statusInfo.description}
                    </p>
                  </div>
                </div>
              </div>

              {/* Application Progress */}
              <div className="space-y-3">
                <div className="flex items-center justify-between">
                  <h3 className="font-semibold">Application Progress</h3>
                  <span className="text-sm font-medium">{application.completionPercentage}%</span>
                </div>
                <Progress value={application.completionPercentage} className="h-2" />
                {application.nextStep && (
                  <p className="text-sm text-muted-foreground flex items-start gap-2">
                    <AlertCircle className="h-4 w-4 mt-0.5 flex-shrink-0" />
                    <span><strong>Next Step:</strong> {application.nextStep}</span>
                  </p>
                )}
              </div>

              <Separator />

              {/* Documents */}
              <div className="space-y-4">
                <h3 className="font-semibold">Required Documents</h3>
                <div className="space-y-3">
                  {application.documents.map((doc, index) => (
                    <div
                      key={index}
                      className="flex items-center justify-between p-3 border rounded-lg"
                    >
                      <div className="flex items-center gap-3">
                        {doc.uploaded ? (
                          <CheckCircle2 className="h-5 w-5 text-green-600" />
                        ) : (
                          <FileText className="h-5 w-5 text-muted-foreground" />
                        )}
                        <div>
                          <p className="font-medium text-sm">{doc.name}</p>
                          <p className="text-xs text-muted-foreground">
                            {doc.uploaded ? 'Uploaded' : 'Not uploaded'}
                          </p>
                        </div>
                      </div>
                      {doc.uploaded ? (
                        <Button variant="ghost" size="sm">
                          <Download className="h-4 w-4" />
                        </Button>
                      ) : (
                        <Button
                          size="sm"
                          onClick={() => handleDocumentUpload(doc.name)}
                          disabled={uploadingDoc === doc.name}
                        >
                          {uploadingDoc === doc.name ? (
                            <>
                              <div className="animate-spin rounded-full h-4 w-4 border-b-2 border-white mr-2"></div>
                              Uploading...
                            </>
                          ) : (
                            <>
                              <Upload className="h-4 w-4 mr-2" />
                              Upload
                            </>
                          )}
                        </Button>
                      )}
                    </div>
                  ))}
                </div>
              </div>

              <Separator />

              {/* Timeline */}
              <div className="space-y-4">
                <h3 className="font-semibold">Application Timeline</h3>
                <div className="space-y-4">
                  <div className="flex gap-4">
                    <div className="flex flex-col items-center">
                      <div className="h-10 w-10 rounded-full bg-green-100 dark:bg-green-900/30 flex items-center justify-center">
                        <CheckCircle2 className="h-5 w-5 text-green-600" />
                      </div>
                      <div className="w-0.5 h-full bg-gray-200 dark:bg-gray-800 mt-2"></div>
                    </div>
                    <div className="pb-6">
                      <p className="font-medium">Application Submitted</p>
                      <p className="text-sm text-muted-foreground">
                        {appliedDate.toLocaleDateString('en-IN', { 
                          day: 'numeric', 
                          month: 'long', 
                          year: 'numeric' 
                        })}
                      </p>
                    </div>
                  </div>

                  {application.status !== 'submitted' && (
                    <div className="flex gap-4">
                      <div className="flex flex-col items-center">
                        <div className="h-10 w-10 rounded-full bg-blue-100 dark:bg-blue-900/30 flex items-center justify-center">
                          <FileText className="h-5 w-5 text-blue-600" />
                        </div>
                        {application.status !== 'under_review' && application.status !== 'rejected' && (
                          <div className="w-0.5 h-full bg-gray-200 dark:bg-gray-800 mt-2"></div>
                        )}
                      </div>
                      <div className="pb-6">
                        <p className="font-medium">Under Review</p>
                        <p className="text-sm text-muted-foreground">
                          Committee reviewing application
                        </p>
                      </div>
                    </div>
                  )}

                  {application.status === 'awarded' && (
                    <div className="flex gap-4">
                      <div className="flex flex-col items-center">
                        <div className="h-10 w-10 rounded-full bg-green-100 dark:bg-green-900/30 flex items-center justify-center">
                          <CheckCircle2 className="h-5 w-5 text-green-600" />
                        </div>
                      </div>
                      <div>
                        <p className="font-medium">Scholarship Awarded</p>
                        <p className="text-sm text-muted-foreground">
                          Congratulations on your achievement!
                        </p>
                      </div>
                    </div>
                  )}
                </div>
              </div>
            </CardContent>
          </Card>
        </div>

        {/* Right Column - Quick Info */}
        <div className="space-y-6">
          <Card>
            <CardHeader>
              <CardTitle>Award Details</CardTitle>
            </CardHeader>
            <CardContent className="space-y-4">
              <div className="flex items-center gap-3">
                <DollarSign className="h-5 w-5 text-green-600" />
                <div>
                  <p className="text-sm text-muted-foreground">Award Amount</p>
                  <p className="text-2xl font-semibold text-green-600">{application.amount}</p>
                </div>
              </div>
              <Separator />
              <div className="space-y-3 text-sm">
                <div className="flex justify-between">
                  <span className="text-muted-foreground">Applied Date:</span>
                  <span className="font-medium">
                    {appliedDate.toLocaleDateString('en-IN', { 
                      day: 'numeric', 
                      month: 'short' 
                    })}
                  </span>
                </div>
                <div className="flex justify-between">
                  <span className="text-muted-foreground">Deadline:</span>
                  <span className="font-medium">
                    {deadline.toLocaleDateString('en-IN', { 
                      day: 'numeric', 
                      month: 'short' 
                    })}
                  </span>
                </div>
                <div className="flex justify-between">
                  <span className="text-muted-foreground">Application ID:</span>
                  <span className="font-medium">#{application.id}</span>
                </div>
              </div>
            </CardContent>
          </Card>

          {application.status === 'awarded' && (
            <Card>
              <CardHeader>
                <CardTitle className="text-base">Award Letter</CardTitle>
              </CardHeader>
              <CardContent className="space-y-3">
                <p className="text-sm text-muted-foreground">
                  Download your official award letter and receipt
                </p>
                <Button 
                  className="w-full" 
                  variant="outline"
                  onClick={handleDownloadReceipt}
                >
                  <Download className="h-4 w-4 mr-2" />
                  Download Receipt
                </Button>
              </CardContent>
            </Card>
          )}

          <Card>
            <CardHeader>
              <CardTitle className="text-base">Need Help?</CardTitle>
            </CardHeader>
            <CardContent className="space-y-3">
              <p className="text-sm text-muted-foreground">
                Have questions about your application?
              </p>
              <Button variant="outline" size="sm" className="w-full">
                Contact Support
              </Button>
            </CardContent>
          </Card>
        </div>
      </div>
    </div>
  );
}
