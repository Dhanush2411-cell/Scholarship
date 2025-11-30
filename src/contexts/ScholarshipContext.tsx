import { createContext, useContext, useState, useEffect, ReactNode } from 'react';

interface Scholarship {
  id: string;
  title: string;
  organization: string;
  amount: string;
  deadline: string;
  description: string;
  category: string;
  requirements: string[];
}

interface Application {
  id: string;
  scholarshipId: string;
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

interface ScholarshipContextType {
  scholarships: Scholarship[];
  applications: Application[];
  addApplication: (application: Application) => void;
  updateApplication: (id: string, updates: Partial<Application>) => void;
  deleteApplication: (id: string) => void;
  getApplicationById: (id: string) => Application | undefined;
  isLoading: boolean;
}

const ScholarshipContext = createContext<ScholarshipContextType | undefined>(undefined);

const mockScholarships: Scholarship[] = [
  {
    id: "1",
    title: "Dr. APJ Abdul Kalam STEM Excellence Scholarship",
    organization: "AICTE (All India Council for Technical Education)",
    amount: "₹3,75,000",
    deadline: "2025-03-15",
    description: "Supporting undergraduate students pursuing degrees in Science, Technology, Engineering, and Mathematics fields across India.",
    category: "STEM",
    requirements: [
      "Minimum 85% in 12th standard",
      "Full-time enrollment in AICTE approved engineering/science program",
      "Indian citizen",
      "Submit research proposal and innovation project"
    ]
  },
  {
    id: "2",
    title: "Swami Vivekananda Community Service Scholarship",
    organization: "Ministry of Youth Affairs and Sports",
    amount: "₹1,50,000",
    deadline: "2025-02-28",
    description: "Recognizing students who have demonstrated exceptional leadership and community service in rural development.",
    category: "Community Service",
    requirements: [
      "Minimum 200 hours community service in rural areas",
      "Leadership role in NSS/NCC/NGO",
      "Essay on community impact in Hindi or English",
      "Two letters of recommendation from community leaders"
    ]
  },
  {
    id: "3",
    title: "Pradhan Mantri Vidyarthi Yojana",
    organization: "Ministry of Education, Government of India",
    amount: "₹2,00,000",
    deadline: "2025-04-01",
    description: "Supporting first-generation college students from economically weaker sections in their educational journey.",
    category: "First Generation",
    requirements: [
      "First in family to attend college",
      "Annual family income below ₹8 lakhs",
      "Minimum 75% in 12th standard",
      "Personal statement in regional language"
    ]
  },
  {
    id: "4",
    title: "Kalidas Arts and Culture Scholarship",
    organization: "Ministry of Culture, India",
    amount: "₹1,25,000",
    deadline: "2025-03-10",
    description: "Celebrating creativity and artistic excellence in classical dance, music, theater, and traditional arts.",
    category: "Arts & Humanities",
    requirements: [
      "Portfolio submission with performance videos",
      "Enrollment in recognized arts program",
      "Traditional art form specialization",
      "Guru/Faculty recommendation"
    ]
  },
  {
    id: "5",
    title: "Chandrashekhar Azad Academic Merit Award",
    organization: "Indian Institute Alumni Network",
    amount: "₹3,00,000",
    deadline: "2025-02-15",
    description: "Recognizing outstanding academic achievement and research potential in higher education.",
    category: "Academic Excellence",
    requirements: [
      "Minimum 90% in graduation",
      "Full course load completion",
      "Published research paper or project",
      "Faculty references from recognized institutions"
    ]
  },
  {
    id: "6",
    title: "Dr. BR Ambedkar Social Justice Scholarship",
    organization: "Ministry of Social Justice and Empowerment",
    amount: "₹1,75,000",
    deadline: "2025-03-20",
    description: "Supporting students from SC/ST/OBC communities in pursuing higher education and professional courses.",
    category: "Social Justice",
    requirements: [
      "Valid caste certificate",
      "Annual family income below ₹6 lakhs",
      "Essay on social development",
      "Academic good standing (minimum 70%)"
    ]
  }
];

const mockApplications: Application[] = [
  {
    id: "1",
    scholarshipId: "1",
    scholarshipTitle: "Dr. APJ Abdul Kalam STEM Excellence Scholarship",
    organization: "AICTE (All India Council for Technical Education)",
    amount: "₹3,75,000",
    appliedDate: "2025-01-15",
    deadline: "2025-03-15",
    status: "under_review",
    completionPercentage: 100,
    nextStep: "Interview scheduled for February 28th via video conference",
    documents: [
      { name: "Class 12 Marksheet", uploaded: true },
      { name: "Innovation Project Proposal", uploaded: true },
      { name: "Faculty Recommendation Letters", uploaded: true }
    ]
  },
  {
    id: "2",
    scholarshipId: "2",
    scholarshipTitle: "Swami Vivekananda Community Service Scholarship",
    organization: "Ministry of Youth Affairs and Sports",
    amount: "₹1,50,000",
    appliedDate: "2025-01-10",
    deadline: "2025-02-28",
    status: "submitted",
    completionPercentage: 85,
    nextStep: "Upload final community leader recommendation",
    documents: [
      { name: "Community Service Essay", uploaded: true },
      { name: "NSS Service Certificate", uploaded: true },
      { name: "Village Sarpanch Recommendation", uploaded: true },
      { name: "District Collector Recommendation", uploaded: false }
    ]
  },
  {
    id: "3",
    scholarshipId: "5",
    scholarshipTitle: "Chandrashekhar Azad Academic Merit Award",
    organization: "Indian Institute Alumni Network",
    amount: "₹3,00,000",
    appliedDate: "2024-12-20",
    deadline: "2025-02-15",
    status: "awarded",
    completionPercentage: 100,
    documents: [
      { name: "Graduation Marksheet", uploaded: true },
      { name: "Research Publication Certificate", uploaded: true },
      { name: "Faculty Reference Letters", uploaded: true }
    ]
  }
];

export function ScholarshipProvider({ children }: { children: ReactNode }) {
  const [scholarships, setScholarships] = useState<Scholarship[]>([]);
  const [applications, setApplications] = useState<Application[]>([]);
  const [isLoading, setIsLoading] = useState(true);

  useEffect(() => {
    // Simulate API call with setTimeout
    const loadData = async () => {
      setIsLoading(true);
      
      // Load from localStorage or use defaults
      const storedApplications = localStorage.getItem('scholartrack_applications');
      
      setTimeout(() => {
        setScholarships(mockScholarships);
        
        if (storedApplications) {
          try {
            setApplications(JSON.parse(storedApplications));
          } catch (error) {
            console.error('Error loading applications:', error);
            setApplications(mockApplications);
          }
        } else {
          setApplications(mockApplications);
        }
        
        setIsLoading(false);
      }, 500);
    };

    loadData();
  }, []);

  // Persist applications to localStorage
  useEffect(() => {
    if (applications.length > 0 && !isLoading) {
      localStorage.setItem('scholartrack_applications', JSON.stringify(applications));
    }
  }, [applications, isLoading]);

  const addApplication = (application: Application) => {
    setApplications(prev => [...prev, application]);
  };

  const updateApplication = (id: string, updates: Partial<Application>) => {
    setApplications(prev =>
      prev.map(app => (app.id === id ? { ...app, ...updates } : app))
    );
  };

  const deleteApplication = (id: string) => {
    setApplications(prev => prev.filter(app => app.id !== id));
  };

  const getApplicationById = (id: string) => {
    return applications.find(app => app.id === id);
  };

  return (
    <ScholarshipContext.Provider
      value={{
        scholarships,
        applications,
        addApplication,
        updateApplication,
        deleteApplication,
        getApplicationById,
        isLoading,
      }}
    >
      {children}
    </ScholarshipContext.Provider>
  );
}

export function useScholarships() {
  const context = useContext(ScholarshipContext);
  if (context === undefined) {
    throw new Error('useScholarships must be used within a ScholarshipProvider');
  }
  return context;
}
