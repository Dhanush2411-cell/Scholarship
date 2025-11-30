import { Card, CardContent, CardHeader, CardTitle } from "../components/ui/card";
import { Button } from "../components/ui/button";
import { Avatar, AvatarFallback, AvatarImage } from "../components/ui/avatar";
import { Input } from "../components/ui/input";
import { Label } from "../components/ui/label";
import {
  Dialog,
  DialogContent,
  DialogDescription,
  DialogFooter,
  DialogHeader,
  DialogTitle,
} from "../components/ui/dialog";
import { User, Settings, Edit } from "lucide-react";
import { useAuth } from "../contexts/AuthContext";
import { useState } from "react";
import { toast } from "sonner";

export function ProfilePage() {
  const { userData } = useAuth();

  if (!userData) {
    return (
      <div className="flex items-center justify-center h-64">
        <div className="text-muted-foreground">No user data available</div>
      </div>
    );
  }

  return (
    <div className="space-y-6">
      <div>
        <h2 className="text-3xl font-bold">Profile</h2>
        <p className="text-muted-foreground mt-1">
          Manage your personal information and preferences
        </p>
      </div>

      <Card>
        <CardHeader>
          <CardTitle className="flex items-center gap-2">
            <User className="h-5 w-5" />
            Profile Information
          </CardTitle>
        </CardHeader>
        <CardContent className="space-y-6">
          <div className="flex items-center gap-6">
            <Avatar className="h-20 w-20">
              <AvatarImage src="https://images.unsplash.com/photo-1748542685954-e49304dd4c3a?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHxpbmRpYW4lMjBzdHVkZW50JTIwZ3JhZHVhdGlvbiUyMHVuaXZlcnNpdHklMjBpbmRpYXxlbnwxfHx8fDE3NTg3MTg0NzF8MA&ixlib=rb-4.1.0&q=80&w=1080&utm_source=figma&utm_medium=referral" />
              <AvatarFallback>
                {userData.firstName.charAt(0)}{userData.lastName.charAt(0)}
              </AvatarFallback>
            </Avatar>
            <div>
              <h3 className="text-xl font-medium">{userData.firstName} {userData.lastName}</h3>
              <p className="text-muted-foreground">{userData.major || "Student"}</p>
              <p className="text-sm text-muted-foreground">
                {userData.university} {userData.role === "student" ? "• Class of 2025" : "• Administrator"}
              </p>
            </div>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
            <div className="space-y-4">
              <h4 className="font-medium">Academic Information</h4>
              <div className="space-y-2 text-sm">
                <div className="flex justify-between">
                  <span className="text-muted-foreground">Current CGPA:</span>
                  <span className="font-medium">{userData.gpa || "N/A"}</span>
                </div>
                <div className="flex justify-between">
                  <span className="text-muted-foreground">Credits Completed:</span>
                  <span className="font-medium">156</span>
                </div>
                <div className="flex justify-between">
                  <span className="text-muted-foreground">Expected Graduation:</span>
                  <span className="font-medium">June 2025</span>
                </div>
              </div>
            </div>

            <div className="space-y-4">
              <h4 className="font-medium">Contact Information</h4>
              <div className="space-y-2 text-sm">
                <div className="flex justify-between">
                  <span className="text-muted-foreground">Email:</span>
                  <span className="font-medium">{userData.email}</span>
                </div>
                <div className="flex justify-between">
                  <span className="text-muted-foreground">Phone:</span>
                  <span className="font-medium">+91 98765 43210</span>
                </div>
                {userData.studentId && (
                  <div className="flex justify-between">
                    <span className="text-muted-foreground">Student ID:</span>
                    <span className="font-medium">{userData.studentId}</span>
                  </div>
                )}
              </div>
            </div>
          </div>

          <div className="pt-4">
            <Button className="flex items-center gap-2">
              <Settings className="h-4 w-4" />
              Edit Profile
            </Button>
          </div>
        </CardContent>
      </Card>
    </div>
  );
}
