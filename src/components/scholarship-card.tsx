import { Badge } from "./ui/badge";
import { Button } from "./ui/button";
import { Card, CardContent, CardFooter, CardHeader, CardTitle } from "./ui/card";
import { Calendar, DollarSign, Clock } from "lucide-react";

interface Scholarship {
  id: string;
  title: string;
  organization: string;
  amount: string;
  deadline: string;
  description: string;
  category: string;
  requirements: string[];
  status?: 'available' | 'applied' | 'awarded' | 'rejected';
}

interface ScholarshipCardProps {
  scholarship: Scholarship;
  onApply?: (id: string) => void;
  onViewDetails?: (id: string) => void;
  showStatus?: boolean;
}

export function ScholarshipCard({ scholarship, onApply, onViewDetails, showStatus = false }: ScholarshipCardProps) {
  const getStatusColor = (status: string) => {
    switch (status) {
      case 'applied': return 'bg-yellow-100 text-yellow-800';
      case 'awarded': return 'bg-green-100 text-green-800';
      case 'rejected': return 'bg-red-100 text-red-800';
      default: return 'bg-blue-100 text-blue-800';
    }
  };

  const getDaysUntilDeadline = (deadline: string) => {
    const now = new Date();
    const deadlineDate = new Date(deadline);
    const diffTime = deadlineDate.getTime() - now.getTime();
    const diffDays = Math.ceil(diffTime / (1000 * 60 * 60 * 24));
    return diffDays;
  };

  const daysLeft = getDaysUntilDeadline(scholarship.deadline);

  return (
    <Card className="h-full flex flex-col">
      <CardHeader>
        <div className="flex justify-between items-start mb-2">
          <Badge variant="secondary">{scholarship.category}</Badge>
          {showStatus && scholarship.status && (
            <Badge className={getStatusColor(scholarship.status)}>
              {scholarship.status.charAt(0).toUpperCase() + scholarship.status.slice(1)}
            </Badge>
          )}
        </div>
        <CardTitle className="line-clamp-2">{scholarship.title}</CardTitle>
        <p className="text-muted-foreground">{scholarship.organization}</p>
      </CardHeader>
      
      <CardContent className="flex-1">
        <div className="space-y-3">
          <div className="flex items-center gap-2">
            <DollarSign className="h-4 w-4 text-green-600" />
            <span className="font-medium">{scholarship.amount}</span>
          </div>
          
          <div className="flex items-center gap-2">
            <Calendar className="h-4 w-4 text-blue-600" />
            <span>Due: {new Date(scholarship.deadline).toLocaleDateString()}</span>
            {daysLeft > 0 && daysLeft <= 30 && (
              <Badge variant="outline" className="text-orange-600">
                <Clock className="h-3 w-3 mr-1" />
                {daysLeft} days left
              </Badge>
            )}
          </div>
          
          <p className="text-sm text-muted-foreground line-clamp-3">
            {scholarship.description}
          </p>
          
          <div className="space-y-1">
            <p className="text-xs font-medium">Key Requirements:</p>
            <ul className="text-xs text-muted-foreground space-y-1">
              {scholarship.requirements.slice(0, 2).map((req, index) => (
                <li key={index} className="flex items-start gap-1">
                  <span className="mt-1">•</span>
                  <span>{req}</span>
                </li>
              ))}
              {scholarship.requirements.length > 2 && (
                <li className="text-blue-600">+{scholarship.requirements.length - 2} more requirements</li>
              )}
            </ul>
          </div>
        </div>
      </CardContent>
      
      <CardFooter className="gap-2">
        <Button 
          variant="outline" 
          size="sm"
          className="flex-1"
          onClick={() => onViewDetails?.(scholarship.id)}
        >
          View Details
        </Button>
        {!showStatus && (
          <Button 
            size="sm"
            className="flex-1"
            onClick={() => onApply?.(scholarship.id)}
          >
            Apply Now
          </Button>
        )}
      </CardFooter>
    </Card>
  );
}