import { ScholarshipSearch } from "../components/scholarship-search";
import { useScholarships } from "../contexts/ScholarshipContext";
import { useNavigate } from "react-router-dom";

export function SearchPage() {
  const { scholarships, isLoading } = useScholarships();
  const navigate = useNavigate();

  const handleApply = (scholarshipId: string) => {
    navigate(`/scholarship/${scholarshipId}`);
  };

  const handleViewDetails = (scholarshipId: string) => {
    navigate(`/scholarship/${scholarshipId}`);
  };

  if (isLoading) {
    return (
      <div className="flex items-center justify-center h-64">
        <div className="text-muted-foreground">Loading scholarships...</div>
      </div>
    );
  }

  return (
    <div>
      <div className="mb-6">
        <h2 className="text-3xl font-bold">Find Scholarships</h2>
        <p className="text-muted-foreground mt-1">
          Discover scholarship opportunities tailored to your profile
        </p>
      </div>
      <ScholarshipSearch
        scholarships={scholarships}
        onApply={handleApply}
        onViewDetails={handleViewDetails}
      />
    </div>
  );
}
