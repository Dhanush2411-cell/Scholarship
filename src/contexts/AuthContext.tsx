import { createContext, useContext, useState, useEffect, ReactNode } from 'react';

interface UserData {
  email: string;
  firstName: string;
  lastName: string;
  studentId?: string;
  university?: string;
  major?: string;
  gpa?: string;
  role: "student" | "admin";
}

interface AuthContextType {
  isAuthenticated: boolean;
  userData: UserData | null;
  login: (email: string, password: string, user: UserData) => void;
  logout: () => void;
  register: (userData: UserData, password: string) => Promise<boolean>;
  users: UserData[];
  isInitialized: boolean;
}

const AuthContext = createContext<AuthContextType | undefined>(undefined);

export function AuthProvider({ children }: { children: ReactNode }) {
  const [isAuthenticated, setIsAuthenticated] = useState(false);
  const [userData, setUserData] = useState<UserData | null>(null);
  const [users, setUsers] = useState<UserData[]>([]);
  const [isInitialized, setIsInitialized] = useState(false);

  // Initialize from localStorage
  useEffect(() => {
    const storedAuth = localStorage.getItem('scholartrack_auth');
    const storedUsers = localStorage.getItem('scholartrack_users');
    
    // Only restore auth if valid session exists
    if (storedAuth) {
      try {
        const { isAuthenticated: auth, userData: user } = JSON.parse(storedAuth);
        // Check if session is valid (user exists)
        if (auth && user && user.email) {
          setIsAuthenticated(auth);
          setUserData(user);
        } else {
          // Clear invalid session
          localStorage.removeItem('scholartrack_auth');
        }
      } catch (error) {
        console.error('Error loading auth data:', error);
        localStorage.removeItem('scholartrack_auth');
      }
    }

    if (storedUsers) {
      try {
        setUsers(JSON.parse(storedUsers));
      } catch (error) {
        console.error('Error loading users:', error);
        // Set default users
        const defaultUsers = [
          {
            email: "arjun.sharma@iit.ac.in",
            password: "password123",
            firstName: "Arjun",
            lastName: "Sharma",
            studentId: "2021CSE045",
            university: "Indian Institute of Technology, Delhi",
            major: "Computer Science and Engineering",
            gpa: "9.2",
            role: "student" as const
          },
          {
            email: "admin@scholartrack.in",
            password: "admin123",
            firstName: "Priya",
            lastName: "Verma",
            role: "admin" as const
          }
        ];
        setUsers(defaultUsers);
        localStorage.setItem('scholartrack_users', JSON.stringify(defaultUsers));
      }
    } else {
      // Set default users if none exist
      const defaultUsers = [
        {
          email: "arjun.sharma@iit.ac.in",
          password: "password123",
          firstName: "Arjun",
          lastName: "Sharma",
          studentId: "2021CSE045",
          university: "Indian Institute of Technology, Delhi",
          major: "Computer Science and Engineering",
          gpa: "9.2",
          role: "student" as const
        },
        {
          email: "admin@scholartrack.in",
          password: "admin123",
          firstName: "Priya",
          lastName: "Verma",
          role: "admin" as const
        }
      ];
      setUsers(defaultUsers);
      localStorage.setItem('scholartrack_users', JSON.stringify(defaultUsers));
    }
    
    setIsInitialized(true);
  }, []);

  // Persist auth state
  useEffect(() => {
    if (isAuthenticated && userData) {
      localStorage.setItem('scholartrack_auth', JSON.stringify({ isAuthenticated, userData }));
    } else {
      localStorage.removeItem('scholartrack_auth');
    }
  }, [isAuthenticated, userData]);

  const login = (email: string, password: string, user: UserData) => {
    setIsAuthenticated(true);
    setUserData(user);
  };

  const logout = () => {
    setIsAuthenticated(false);
    setUserData(null);
  };

  const register = async (newUser: UserData, password: string): Promise<boolean> => {
    const existingUser = users.find(u => u.email === newUser.email);
    if (existingUser) {
      return false;
    }

    const userWithPassword = { ...newUser, password };
    const updatedUsers = [...users, userWithPassword];
    setUsers(updatedUsers);
    localStorage.setItem('scholartrack_users', JSON.stringify(updatedUsers));
    return true;
  };

  return (
    <AuthContext.Provider value={{ isAuthenticated, userData, login, logout, register, users, isInitialized }}>
      {children}
    </AuthContext.Provider>
  );
}

export function useAuth() {
  const context = useContext(AuthContext);
  if (context === undefined) {
    throw new Error('useAuth must be used within an AuthProvider');
  }
  return context;
}
