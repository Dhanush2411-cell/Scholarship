import { useState } from "react";
import { Input } from "./ui/input";
import { Button } from "./ui/button";
import { Badge } from "./ui/badge";
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "./ui/select";
import { Card, CardContent, CardHeader, CardTitle } from "./ui/card";
import { Search, Filter, SlidersHorizontal } from "lucide-react";
import { ScholarshipCard } from "./scholarship-card";

interface SearchFilters {
  query: string;
  category: string;
  amountRange: string;
  deadline: string;
  gpa: string;
}

interface ScholarshipSearchProps {
  scholarships: any[];
  onApply?: (id: string) => void;
  onViewDetails?: (id: string) => void;
}

export function ScholarshipSearch({ scholarships, onApply, onViewDetails }: ScholarshipSearchProps) {
  const [filters, setFilters] = useState<SearchFilters>({
    query: '',
    category: '',
    amountRange: '',
    deadline: '',
    gpa: ''
  });
  const [showFilters, setShowFilters] = useState(false);

  const categories = [
    'Academic Excellence',
    'Need-Based',
    'STEM',
    'Arts & Humanities',
    'Sports',
    'Community Service',
    'Social Justice',
    'First Generation',
    'Rural Development',
    'Women Empowerment'
  ];

  const filteredScholarships = scholarships.filter(scholarship => {
    if (filters.query && !scholarship.title.toLowerCase().includes(filters.query.toLowerCase()) &&
        !scholarship.organization.toLowerCase().includes(filters.query.toLowerCase())) {
      return false;
    }
    if (filters.category && scholarship.category !== filters.category) {
      return false;
    }
    return true;
  });

  const clearFilters = () => {
    setFilters({
      query: '',
      category: '',
      amountRange: '',
      deadline: '',
      gpa: ''
    });
  };

  return (
    <div className="space-y-6">
      {/* Search Bar */}
      <Card>
        <CardHeader>
          <CardTitle className="flex items-center gap-2">
            <Search className="h-5 w-5" />
            Search Scholarships
          </CardTitle>
        </CardHeader>
        <CardContent className="space-y-4">
          <div className="flex gap-2">
            <div className="flex-1">
              <Input
                placeholder="Search by scholarship name or organization..."
                value={filters.query}
                onChange={(e) => setFilters(prev => ({ ...prev, query: e.target.value }))}
              />
            </div>
            <Button
              variant="outline"
              onClick={() => setShowFilters(!showFilters)}
              className="flex items-center gap-2"
            >
              <SlidersHorizontal className="h-4 w-4" />
              Filters
            </Button>
          </div>

          {/* Advanced Filters */}
          {showFilters && (
            <div className="grid grid-cols-1 md:grid-cols-4 gap-4 p-4 bg-muted/50 rounded-lg">
              <div>
                <label className="text-sm font-medium mb-2 block">Category</label>
                <Select value={filters.category} onValueChange={(value) => setFilters(prev => ({ ...prev, category: value }))}>
                  <SelectTrigger>
                    <SelectValue placeholder="All categories" />
                  </SelectTrigger>
                  <SelectContent>
                    <SelectItem value="">All categories</SelectItem>
                    {categories.map(category => (
                      <SelectItem key={category} value={category}>{category}</SelectItem>
                    ))}
                  </SelectContent>
                </Select>
              </div>

              <div>
                <label className="text-sm font-medium mb-2 block">Award Amount</label>
                <Select value={filters.amountRange} onValueChange={(value) => setFilters(prev => ({ ...prev, amountRange: value }))}>
                  <SelectTrigger>
                    <SelectValue placeholder="Any amount" />
                  </SelectTrigger>
                  <SelectContent>
                    <SelectItem value="">Any amount</SelectItem>
                    <SelectItem value="0-50000">₹0 - ₹50,000</SelectItem>
                    <SelectItem value="50000-150000">₹50,000 - ₹1,50,000</SelectItem>
                    <SelectItem value="150000-300000">₹1,50,000 - ₹3,00,000</SelectItem>
                    <SelectItem value="300000+">₹3,00,000+</SelectItem>
                  </SelectContent>
                </Select>
              </div>

              <div>
                <label className="text-sm font-medium mb-2 block">Deadline</label>
                <Select value={filters.deadline} onValueChange={(value) => setFilters(prev => ({ ...prev, deadline: value }))}>
                  <SelectTrigger>
                    <SelectValue placeholder="Any deadline" />
                  </SelectTrigger>
                  <SelectContent>
                    <SelectItem value="">Any deadline</SelectItem>
                    <SelectItem value="this-month">This month</SelectItem>
                    <SelectItem value="next-month">Next month</SelectItem>
                    <SelectItem value="this-semester">This semester</SelectItem>
                  </SelectContent>
                </Select>
              </div>

              <div>
                <label className="text-sm font-medium mb-2 block">Min CGPA</label>
                <Select value={filters.gpa} onValueChange={(value) => setFilters(prev => ({ ...prev, gpa: value }))}>
                  <SelectTrigger>
                    <SelectValue placeholder="Any CGPA" />
                  </SelectTrigger>
                  <SelectContent>
                    <SelectItem value="">Any CGPA</SelectItem>
                    <SelectItem value="6.0">6.0+</SelectItem>
                    <SelectItem value="7.0">7.0+</SelectItem>
                    <SelectItem value="8.0">8.0+</SelectItem>
                    <SelectItem value="9.0">9.0+</SelectItem>
                  </SelectContent>
                </Select>
              </div>

              <div className="md:col-span-4 flex justify-end">
                <Button variant="outline" onClick={clearFilters} size="sm">
                  Clear Filters
                </Button>
              </div>
            </div>
          )}

          {/* Active Filters */}
          {(filters.query || filters.category || filters.amountRange || filters.deadline || filters.gpa) && (
            <div className="flex flex-wrap gap-2">
              {filters.query && (
                <Badge variant="secondary" className="flex items-center gap-1">
                  Search: "{filters.query}"
                  <button onClick={() => setFilters(prev => ({ ...prev, query: '' }))}>×</button>
                </Badge>
              )}
              {filters.category && (
                <Badge variant="secondary" className="flex items-center gap-1">
                  {filters.category}
                  <button onClick={() => setFilters(prev => ({ ...prev, category: '' }))}>×</button>
                </Badge>
              )}
            </div>
          )}
        </CardContent>
      </Card>

      {/* Results */}
      <div>
        <div className="flex justify-between items-center mb-4">
          <p className="text-muted-foreground">
            Found {filteredScholarships.length} scholarship{filteredScholarships.length !== 1 ? 's' : ''}
          </p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
          {filteredScholarships.map(scholarship => (
            <ScholarshipCard
              key={scholarship.id}
              scholarship={scholarship}
              onApply={onApply}
              onViewDetails={onViewDetails}
            />
          ))}
        </div>

        {filteredScholarships.length === 0 && (
          <Card>
            <CardContent className="text-center py-8">
              <Filter className="h-12 w-12 text-muted-foreground mx-auto mb-4" />
              <h3 className="font-medium mb-2">No scholarships found</h3>
              <p className="text-sm text-muted-foreground">
                Try adjusting your search criteria or filters to find more results.
              </p>
            </CardContent>
          </Card>
        )}
      </div>
    </div>
  );
}