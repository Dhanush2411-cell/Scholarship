import { useState } from "react";
import { Button } from "./ui/button";
import { Card, CardContent, CardHeader, CardTitle } from "./ui/card";
import { Input } from "./ui/input";
import { Label } from "./ui/label";
import { Tabs, TabsContent, TabsList, TabsTrigger } from "./ui/tabs";
import { Alert, AlertDescription } from "./ui/alert";
import { Separator } from "./ui/separator";
import { GraduationCap, Eye, EyeOff, Mail, Lock, User, AlertCircle } from "lucide-react";

interface AuthFormProps {
  onLogin: (email: string, password: string, userData: any) => void;
}

export function AuthForm({ onLogin }: AuthFormProps) {
  const [activeTab, setActiveTab] = useState("login");
  const [showPassword, setShowPassword] = useState(false);
  const [formData, setFormData] = useState({
    email: "",
    password: "",
    confirmPassword: "",
    firstName: "",
    lastName: "",
    studentId: "",
    university: "",
    major: "",
    gpa: ""
  });
  const [errors, setErrors] = useState<{ [key: string]: string }>({});
  const [isLoading, setIsLoading] = useState(false);

  // Get users from localStorage or use default mock users
  const getStoredUsers = () => {
    try {
      const stored = localStorage.getItem('scholartrack_users');
      if (stored) {
        return JSON.parse(stored);
      }
    } catch (error) {
      console.error('Error reading from localStorage:', error);
    }
    
    // Default mock users
    return [
      {
        email: "arjun.sharma@iit.ac.in",
        password: "password123",
        firstName: "Arjun",
        lastName: "Sharma",
        studentId: "2021CSE045",
        university: "Indian Institute of Technology, Delhi",
        major: "Computer Science and Engineering",
        gpa: "9.2",
        role: "student"
      },
      {
        email: "admin@scholartrack.in",
        password: "admin123",
        firstName: "Priya",
        lastName: "Verma",
        role: "admin"
      }
    ];
  };

  const saveUsersToStorage = (users: any[]) => {
    try {
      localStorage.setItem('scholartrack_users', JSON.stringify(users));
    } catch (error) {
      console.error('Error saving to localStorage:', error);
    }
  };

  const validateForm = () => {
    const newErrors: { [key: string]: string } = {};

    if (!formData.email) {
      newErrors.email = "Email is required";
    } else if (!/\S+@\S+\.\S+/.test(formData.email)) {
      newErrors.email = "Please enter a valid email address";
    }

    if (!formData.password) {
      newErrors.password = "Password is required";
    } else if (formData.password.length < 6) {
      newErrors.password = "Password must be at least 6 characters";
    }

    if (activeTab === "register") {
      if (formData.password !== formData.confirmPassword) {
        newErrors.confirmPassword = "Passwords do not match";
      }
      if (!formData.firstName) {
        newErrors.firstName = "First name is required";
      }
      if (!formData.lastName) {
        newErrors.lastName = "Last name is required";
      }
      if (!formData.studentId) {
        newErrors.studentId = "Student ID is required";
      }
      if (!formData.university) {
        newErrors.university = "University is required";
      }
      if (!formData.major) {
        newErrors.major = "Major is required";
      }
    }

    setErrors(newErrors);
    return Object.keys(newErrors).length === 0;
  };

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    
    if (!validateForm()) {
      return;
    }

    setIsLoading(true);
    
    // Simulate API call
    setTimeout(() => {
      const currentUsers = getStoredUsers();
      console.log('Current users in storage:', currentUsers);
      console.log('Form data:', { email: formData.email, password: formData.password });
      
      if (activeTab === "login") {
        // Check stored users for login
        const user = currentUsers.find(
          u => u.email === formData.email && u.password === formData.password
        );
        
        console.log('Found user:', user);
        
        if (user) {
          onLogin(formData.email, formData.password, user);
        } else {
          setErrors({ submit: "Invalid email or password" });
        }
      } else {
        // For registration, check if user already exists
        const existingUser = currentUsers.find(u => u.email === formData.email);
        
        if (existingUser) {
          setErrors({ submit: "An account with this email already exists" });
        } else {
          // Create new user and add to storage
          const newUser = {
            email: formData.email,
            password: formData.password,
            firstName: formData.firstName,
            lastName: formData.lastName,
            studentId: formData.studentId,
            university: formData.university,
            major: formData.major,
            gpa: formData.gpa,
            role: "student"
          };
          
          const updatedUsers = [...currentUsers, newUser];
          console.log('Saving users to storage:', updatedUsers);
          saveUsersToStorage(updatedUsers);
          onLogin(formData.email, formData.password, newUser);
        }
      }
      setIsLoading(false);
    }, 1000);
  };

  const handleInputChange = (field: string, value: string) => {
    setFormData(prev => ({ ...prev, [field]: value }));
    // Clear error when user starts typing
    if (errors[field]) {
      setErrors(prev => ({ ...prev, [field]: "" }));
    }
    // Clear submit error when user starts typing
    if (errors.submit) {
      setErrors(prev => ({ ...prev, submit: "" }));
    }
  };

  const handleTabChange = (newTab: string) => {
    setActiveTab(newTab);
    // Clear form data and errors when switching tabs
    setFormData({
      email: "",
      password: "",
      confirmPassword: "",
      firstName: "",
      lastName: "",
      studentId: "",
      university: "",
      major: "",
      gpa: ""
    });
    setErrors({});
  };

  const handleDemoLogin = (userType: "student" | "admin") => {
    const currentUsers = getStoredUsers();
    const demoUser = currentUsers.find(u => u.role === userType);
    if (demoUser) {
      setFormData({
        ...formData,
        email: demoUser.email,
        password: demoUser.password
      });
      onLogin(demoUser.email, demoUser.password, demoUser);
    }
  };

  return (
    <div className="min-h-screen bg-gradient-to-br from-blue-50 to-indigo-100 flex items-center justify-center p-4">
      <div className="w-full max-w-md">
        {/* Logo */}
        <div className="text-center mb-8">
          <div className="flex items-center justify-center gap-2 mb-4">
            <GraduationCap className="h-10 w-10 text-primary" />
            <h1 className="text-2xl font-bold">ScholarTrack India</h1>
          </div>
          <p className="text-muted-foreground">
            Your gateway to scholarship opportunities
          </p>
        </div>

        <Card className="shadow-lg">
          <CardHeader className="space-y-1">
            <Tabs value={activeTab} onValueChange={handleTabChange} className="w-full">
              <TabsList className="grid w-full grid-cols-2">
                <TabsTrigger value="login">Login</TabsTrigger>
                <TabsTrigger value="register">Register</TabsTrigger>
              </TabsList>
              
              <TabsContent value="login" className="space-y-4 mt-6">
                <div className="text-center">
                  <CardTitle>Welcome Back</CardTitle>
                  <p className="text-sm text-muted-foreground mt-1">
                    Sign in to your account to continue
                  </p>
                </div>
              </TabsContent>
              
              <TabsContent value="register" className="space-y-4 mt-6">
                <div className="text-center">
                  <CardTitle>Create Account</CardTitle>
                  <p className="text-sm text-muted-foreground mt-1">
                    Join thousands of students finding scholarships
                  </p>
                </div>
              </TabsContent>
            </Tabs>
          </CardHeader>

          <CardContent>
            {errors.submit && (
              <Alert variant="destructive" className="mb-4">
                <AlertCircle className="h-4 w-4" />
                <AlertDescription>{errors.submit}</AlertDescription>
              </Alert>
            )}

            <form onSubmit={handleSubmit} className="space-y-4">
              <Tabs value={activeTab} onValueChange={handleTabChange}>
                <TabsContent value="login" className="space-y-4">
                  <div className="space-y-2">
                    <Label htmlFor="email">Email</Label>
                    <div className="relative">
                      <Mail className="absolute left-3 top-3 h-4 w-4 text-muted-foreground" />
                      <Input
                        id="email"
                        type="email"
                        placeholder="Enter your email"
                        className="pl-10"
                        value={formData.email}
                        onChange={(e) => handleInputChange("email", e.target.value)}
                      />
                    </div>
                    {errors.email && <p className="text-sm text-destructive">{errors.email}</p>}
                  </div>

                  <div className="space-y-2">
                    <Label htmlFor="password">Password</Label>
                    <div className="relative">
                      <Lock className="absolute left-3 top-3 h-4 w-4 text-muted-foreground" />
                      <Input
                        id="password"
                        type={showPassword ? "text" : "password"}
                        placeholder="Enter your password"
                        className="pl-10 pr-10"
                        value={formData.password}
                        onChange={(e) => handleInputChange("password", e.target.value)}
                      />
                      <Button
                        type="button"
                        variant="ghost"
                        size="sm"
                        className="absolute right-0 top-0 h-full px-3 py-2 hover:bg-transparent"
                        onClick={() => setShowPassword(!showPassword)}
                      >
                        {showPassword ? (
                          <EyeOff className="h-4 w-4 text-muted-foreground" />
                        ) : (
                          <Eye className="h-4 w-4 text-muted-foreground" />
                        )}
                      </Button>
                    </div>
                    {errors.password && <p className="text-sm text-destructive">{errors.password}</p>}
                  </div>
                </TabsContent>

                <TabsContent value="register" className="space-y-4">
                  <div className="grid grid-cols-2 gap-4">
                    <div className="space-y-2">
                      <Label htmlFor="firstName">First Name</Label>
                      <Input
                        id="firstName"
                        placeholder="Arjun"
                        value={formData.firstName}
                        onChange={(e) => handleInputChange("firstName", e.target.value)}
                      />
                      {errors.firstName && <p className="text-sm text-destructive">{errors.firstName}</p>}
                    </div>
                    <div className="space-y-2">
                      <Label htmlFor="lastName">Last Name</Label>
                      <Input
                        id="lastName"
                        placeholder="Sharma"
                        value={formData.lastName}
                        onChange={(e) => handleInputChange("lastName", e.target.value)}
                      />
                      {errors.lastName && <p className="text-sm text-destructive">{errors.lastName}</p>}
                    </div>
                  </div>

                  <div className="space-y-2">
                    <Label htmlFor="registerEmail">Email</Label>
                    <div className="relative">
                      <Mail className="absolute left-3 top-3 h-4 w-4 text-muted-foreground" />
                      <Input
                        id="registerEmail"
                        type="email"
                        placeholder="arjun.sharma@iit.ac.in"
                        className="pl-10"
                        value={formData.email}
                        onChange={(e) => handleInputChange("email", e.target.value)}
                      />
                    </div>
                    {errors.email && <p className="text-sm text-destructive">{errors.email}</p>}
                  </div>

                  <div className="grid grid-cols-2 gap-4">
                    <div className="space-y-2">
                      <Label htmlFor="studentId">Student ID</Label>
                      <Input
                        id="studentId"
                        placeholder="2021CSE045"
                        value={formData.studentId}
                        onChange={(e) => handleInputChange("studentId", e.target.value)}
                      />
                      {errors.studentId && <p className="text-sm text-destructive">{errors.studentId}</p>}
                    </div>
                    <div className="space-y-2">
                      <Label htmlFor="gpa">CGPA (Optional)</Label>
                      <Input
                        id="gpa"
                        placeholder="9.2"
                        value={formData.gpa}
                        onChange={(e) => handleInputChange("gpa", e.target.value)}
                      />
                    </div>
                  </div>

                  <div className="space-y-2">
                    <Label htmlFor="university">University/Institute</Label>
                    <Input
                      id="university"
                      placeholder="Indian Institute of Technology, Delhi"
                      value={formData.university}
                      onChange={(e) => handleInputChange("university", e.target.value)}
                    />
                    {errors.university && <p className="text-sm text-destructive">{errors.university}</p>}
                  </div>

                  <div className="space-y-2">
                    <Label htmlFor="major">Course/Branch</Label>
                    <Input
                      id="major"
                      placeholder="Computer Science and Engineering"
                      value={formData.major}
                      onChange={(e) => handleInputChange("major", e.target.value)}
                    />
                    {errors.major && <p className="text-sm text-destructive">{errors.major}</p>}
                  </div>

                  <div className="grid grid-cols-2 gap-4">
                    <div className="space-y-2">
                      <Label htmlFor="registerPassword">Password</Label>
                      <div className="relative">
                        <Lock className="absolute left-3 top-3 h-4 w-4 text-muted-foreground" />
                        <Input
                          id="registerPassword"
                          type={showPassword ? "text" : "password"}
                          placeholder="Min 6 characters"
                          className="pl-10"
                          value={formData.password}
                          onChange={(e) => handleInputChange("password", e.target.value)}
                        />
                      </div>
                      {errors.password && <p className="text-sm text-destructive">{errors.password}</p>}
                    </div>
                    <div className="space-y-2">
                      <Label htmlFor="confirmPassword">Confirm Password</Label>
                      <Input
                        id="confirmPassword"
                        type={showPassword ? "text" : "password"}
                        placeholder="Confirm password"
                        value={formData.confirmPassword}
                        onChange={(e) => handleInputChange("confirmPassword", e.target.value)}
                      />
                      {errors.confirmPassword && <p className="text-sm text-destructive">{errors.confirmPassword}</p>}
                    </div>
                  </div>
                </TabsContent>
              </Tabs>

              <Button type="submit" className="w-full" disabled={isLoading}>
                {isLoading ? "Please wait..." : activeTab === "login" ? "Sign In" : "Create Account"}
              </Button>
            </form>

            <div className="mt-6">
              <Separator />
              <div className="mt-4 space-y-2">
                <p className="text-sm text-center text-muted-foreground mb-3">
                  Try demo accounts:
                </p>
                <div className="flex gap-2">
                  <Button 
                    variant="outline" 
                    className="flex-1" 
                    onClick={() => handleDemoLogin("student")}
                    disabled={isLoading}
                  >
                    <User className="h-4 w-4 mr-2" />
                    Student Demo
                  </Button>
                  <Button 
                    variant="outline" 
                    className="flex-1" 
                    onClick={() => handleDemoLogin("admin")}
                    disabled={isLoading}
                  >
                    <GraduationCap className="h-4 w-4 mr-2" />
                    Admin Demo
                  </Button>
                </div>
              </div>
            </div>

            {activeTab === "login" && (
              <div className="text-center mt-4 space-y-2">
                <Button variant="link" className="text-sm">
                  Forgot your password?
                </Button>
                <div>
                  <Button 
                    type="button" 
                    variant="outline" 
                    size="sm" 
                    onClick={() => {
                      const users = getStoredUsers();
                      console.log('All users in storage:', users);
                      alert(`Users in storage: ${users.length}\n${users.map(u => u.email).join('\n')}`);
                    }}
                  >
                    Debug: Show Users
                  </Button>
                </div>
              </div>
            )}
          </CardContent>
        </Card>

        <p className="text-center text-sm text-muted-foreground mt-4">
          By continuing, you agree to our Terms of Service and Privacy Policy.
        </p>
      </div>
    </div>
  );
}