import { useParams, useNavigate } from "react-router-dom";
import { useScholarships } from "../contexts/ScholarshipContext";
import { Card, CardContent, CardHeader, CardTitle, CardDescription } from "../components/ui/card";
import { Button } from "../components/ui/button";
import { Badge } from "../components/ui/badge";
import { Separator } from "../components/ui/separator";
import { 
  ArrowLeft, 
  Calendar, 
  DollarSign, 
  Building2, 
  CheckCircle2,
  FileText,
  Send
} from "lucide-react";
import { useState } from "react";
import { toast } from "sonner";
import {
  Dialog,
  DialogContent,
  DialogDescription,
  DialogFooter,
  DialogHeader,
  DialogTitle,
} from "../components/ui/dialog";
import { Label } from "../components/ui/label";
import { Textarea } from "../components/ui/textarea";

export function ScholarshipDetailPage() {
  const { id } = useParams<{ id: string }>();
  const navigate = useNavigate();
  const { scholarships, applications, addApplication } = useScholarships();
  const [showApplicationDialog, setShowApplicationDialog] = useState(false);
  const [applicationReason, setApplicationReason] = useState("");

  const scholarship = scholarships.find(s => s.id === id);
  const hasApplied = applications.some(a => a.scholarshipId === id);

  if (!scholarship) {
    return (
      <div className="flex flex-col items-center justify-center h-64 space-y-4">
        <p className="text-muted-foreground">Scholarship not found</p>
        <Button onClick={() => navigate('/search')}>
          <ArrowLeft className="h-4 w-4 mr-2" />
          Back to Search
        </Button>
      </div>
    );
  }

  const deadline = new Date(scholarship.deadline);
  const daysLeft = Math.ceil((deadline.getTime() - new Date().getTime()) / (1000 * 60 * 60 * 24));

  const handleApply = () => {
    if (hasApplied) {
      toast.info("You have already applied to this scholarship");
      return;
    }
    setShowApplicationDialog(true);
  };

  const submitApplication = () => {
    const newApplication = {
      id: Date.now().toString(),
      scholarshipId: scholarship.id,
      scholarshipTitle: scholarship.title,
      organization: scholarship.organization,
      amount: scholarship.amount,
      appliedDate: new Date().toISOString().split('T')[0],
      deadline: scholarship.deadline,
      status: 'submitted' as const,
      completionPercentage: 60,
      nextStep: "Upload required documents and complete profile verification",
      documents: [
        { name: "Academic Transcripts", uploaded: false },
        { name: "Personal Statement", uploaded: false },
        { name: "Recommendation Letters", uploaded: false },
      ]
    };

    addApplication(newApplication);
    setShowApplicationDialog(false);
    setApplicationReason("");
    toast.success("Application submitted successfully!");
    navigate('/applications');
  };

  return (
    <div className="space-y-6">
      {/* Header */}
      <div className="flex items-center justify-between">
        <Button
          variant="ghost"
          onClick={() => navigate('/search')}
          className="gap-2"
        >
          <ArrowLeft className="h-4 w-4" />
          Back to Search
        </Button>
        <Badge variant={daysLeft <= 7 ? "destructive" : "secondary"}>
          {daysLeft > 0 ? `${daysLeft} days remaining` : "Deadline passed"}
        </Badge>
      </div>

      {/* Main Content */}
      <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
        {/* Left Column - Details */}
        <div className="lg:col-span-2 space-y-6">
          <Card>
            <CardHeader>
              <div className="flex items-start justify-between">
                <div className="space-y-2">
                  <Badge variant="outline">{scholarship.category}</Badge>
                  <CardTitle className="text-3xl">{scholarship.title}</CardTitle>
                  <CardDescription className="flex items-center gap-2 text-base">
                    <Building2 className="h-4 w-4" />
                    {scholarship.organization}
                  </CardDescription>
                </div>
              </div>
            </CardHeader>
            <CardContent className="space-y-6">
              <div className="flex items-center gap-6">
                <div className="flex items-center gap-2">
                  <DollarSign className="h-5 w-5 text-green-600" />
                  <div>
                    <p className="text-sm text-muted-foreground">Award Amount</p>
                    <p className="text-2xl font-semibold text-green-600">{scholarship.amount}</p>
                  </div>
                </div>
                <Separator orientation="vertical" className="h-12" />
                <div className="flex items-center gap-2">
                  <Calendar className="h-5 w-5 text-blue-600" />
                  <div>
                    <p className="text-sm text-muted-foreground">Deadline</p>
                    <p className="text-xl font-medium">{deadline.toLocaleDateString('en-IN', { day: 'numeric', month: 'short', year: 'numeric' })}</p>
                  </div>
                </div>
              </div>

              <Separator />

              <div>
                <h3 className="font-semibold text-lg mb-3">About This Scholarship</h3>
                <p className="text-muted-foreground leading-relaxed">{scholarship.description}</p>
              </div>

              <Separator />

              <div>
                <h3 className="font-semibold text-lg mb-3">Eligibility Requirements</h3>
                <ul className="space-y-2">
                  {scholarship.requirements.map((req, index) => (
                    <li key={index} className="flex items-start gap-2">
                      <CheckCircle2 className="h-5 w-5 text-green-600 mt-0.5 flex-shrink-0" />
                      <span className="text-muted-foreground">{req}</span>
                    </li>
                  ))}
                </ul>
              </div>
            </CardContent>
          </Card>
        </div>

        {/* Right Column - Application */}
        <div className="space-y-6">
          <Card>
            <CardHeader>
              <CardTitle>Application Status</CardTitle>
            </CardHeader>
            <CardContent className="space-y-4">
              {hasApplied ? (
                <div className="space-y-4">
                  <div className="p-4 bg-green-50 dark:bg-green-900/20 rounded-lg border border-green-200 dark:border-green-900">
                    <p className="text-sm font-medium text-green-900 dark:text-green-100">
                      ✓ Application Submitted
                    </p>
                    <p className="text-xs text-green-700 dark:text-green-300 mt-1">
                      You have already applied to this scholarship
                    </p>
                  </div>
                  <Button 
                    className="w-full" 
                    variant="outline"
                    onClick={() => navigate('/applications')}
                  >
                    <FileText className="h-4 w-4 mr-2" />
                    View My Application
                  </Button>
                </div>
              ) : (
                <div className="space-y-4">
                  <div className="p-4 bg-blue-50 dark:bg-blue-900/20 rounded-lg border border-blue-200 dark:border-blue-900">
                    <p className="text-sm font-medium text-blue-900 dark:text-blue-100">
                      Ready to Apply?
                    </p>
                    <p className="text-xs text-blue-700 dark:text-blue-300 mt-1">
                      Review requirements before submitting
                    </p>
                  </div>
                  <Button 
                    className="w-full" 
                    onClick={handleApply}
                    disabled={daysLeft <= 0}
                  >
                    <Send className="h-4 w-4 mr-2" />
                    {daysLeft <= 0 ? "Deadline Passed" : "Submit Application"}
                  </Button>
                </div>
              )}

              <Separator />

              <div className="space-y-3">
                <h4 className="font-medium text-sm">Quick Facts</h4>
                <div className="space-y-2 text-sm">
                  <div className="flex justify-between">
                    <span className="text-muted-foreground">Category:</span>
                    <span className="font-medium">{scholarship.category}</span>
                  </div>
                  <div className="flex justify-between">
                    <span className="text-muted-foreground">Award Type:</span>
                    <span className="font-medium">One-time</span>
                  </div>
                  <div className="flex justify-between">
                    <span className="text-muted-foreground">Renewable:</span>
                    <span className="font-medium">No</span>
                  </div>
                  <div className="flex justify-between">
                    <span className="text-muted-foreground">Application Fee:</span>
                    <span className="font-medium">Free</span>
                  </div>
                </div>
              </div>
            </CardContent>
          </Card>

          <Card>
            <CardHeader>
              <CardTitle className="text-base">Need Help?</CardTitle>
            </CardHeader>
            <CardContent className="space-y-2 text-sm">
              <p className="text-muted-foreground">
                Have questions about this scholarship? Contact the organization directly.
              </p>
              <Button variant="outline" size="sm" className="w-full">
                Contact Support
              </Button>
            </CardContent>
          </Card>
        </div>
      </div>

      {/* Application Dialog */}
      <Dialog open={showApplicationDialog} onOpenChange={setShowApplicationDialog}>
        <DialogContent>
          <DialogHeader>
            <DialogTitle>Apply for Scholarship</DialogTitle>
            <DialogDescription>
              Submit your application for {scholarship.title}
            </DialogDescription>
          </DialogHeader>
          <div className="space-y-4">
            <div className="space-y-2">
              <Label htmlFor="reason">Why are you applying? (Optional)</Label>
              <Textarea
                id="reason"
                placeholder="Share your motivation and how this scholarship will help your educational journey..."
                value={applicationReason}
                onChange={(e) => setApplicationReason(e.target.value)}
                rows={4}
              />
            </div>
            <div className="p-4 bg-amber-50 dark:bg-amber-900/20 rounded-lg border border-amber-200 dark:border-amber-900">
              <p className="text-sm text-amber-900 dark:text-amber-100">
                <strong>Next Steps:</strong> After submitting, you'll need to upload required documents and complete your application profile.
              </p>
            </div>
          </div>
          <DialogFooter>
            <Button variant="outline" onClick={() => setShowApplicationDialog(false)}>
              Cancel
            </Button>
            <Button onClick={submitApplication}>
              <Send className="h-4 w-4 mr-2" />
              Submit Application
            </Button>
          </DialogFooter>
        </DialogContent>
      </Dialog>
    </div>
  );
}
