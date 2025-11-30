import { Card, CardContent, CardHeader, CardTitle } from "../components/ui/card";
import { Button } from "../components/ui/button";
import { Badge } from "../components/ui/badge";
import { Separator } from "../components/ui/separator";
import { Tabs, TabsContent, TabsList, TabsTrigger } from "../components/ui/tabs";
import {
  Bell,
  CheckCircle2,
  Clock,
  Trophy,
  FileText,
  AlertCircle,
  Trash2,
  Check,
} from "lucide-react";
import { useState } from "react";
import { toast } from "sonner";

interface Notification {
  id: string;
  type: "success" | "info" | "warning" | "deadline";
  title: string;
  message: string;
  timestamp: string;
  read: boolean;
  actionUrl?: string;
}

export function NotificationsPage() {
  const [notifications, setNotifications] = useState<Notification[]>([
    {
      id: "1",
      type: "success",
      title: "Scholarship Awarded!",
      message: "Congratulations! You've been awarded the Chandrashekhar Azad Academic Merit Award worth ₹3,00,000.",
      timestamp: "2025-01-28T10:30:00",
      read: false,
      actionUrl: "/application/3"
    },
    {
      id: "2",
      type: "info",
      title: "Interview Scheduled",
      message: "Your interview for Dr. APJ Abdul Kalam STEM Excellence Scholarship is scheduled for February 28th at 10:00 AM via video conference.",
      timestamp: "2025-01-27T14:20:00",
      read: false,
      actionUrl: "/application/1"
    },
    {
      id: "3",
      type: "warning",
      title: "Document Required",
      message: "Please upload the District Collector Recommendation for Swami Vivekananda Community Service Scholarship to complete your application.",
      timestamp: "2025-01-26T09:15:00",
      read: true,
      actionUrl: "/application/2"
    },
    {
      id: "4",
      type: "deadline",
      title: "Deadline Approaching",
      message: "Only 7 days left to apply for Chandrashekhar Azad Academic Merit Award. The deadline is February 15, 2025.",
      timestamp: "2025-01-25T08:00:00",
      read: true,
      actionUrl: "/scholarship/5"
    },
    {
      id: "5",
      type: "info",
      title: "New Scholarship Match",
      message: "A new scholarship matching your profile has been added: Dr. BR Ambedkar Social Justice Scholarship worth ₹1,75,000.",
      timestamp: "2025-01-24T16:45:00",
      read: true,
      actionUrl: "/scholarship/6"
    },
  ]);

  const unreadCount = notifications.filter(n => !n.read).length;

  const getNotificationIcon = (type: string) => {
    switch (type) {
      case "success":
        return <Trophy className="h-5 w-5 text-green-600" />;
      case "warning":
        return <AlertCircle className="h-5 w-5 text-orange-600" />;
      case "deadline":
        return <Clock className="h-5 w-5 text-red-600" />;
      case "info":
      default:
        return <FileText className="h-5 w-5 text-blue-600" />;
    }
  };

  const getNotificationBgColor = (type: string) => {
    switch (type) {
      case "success":
        return "bg-green-50 dark:bg-green-900/20 border-green-200 dark:border-green-900";
      case "warning":
        return "bg-orange-50 dark:bg-orange-900/20 border-orange-200 dark:border-orange-900";
      case "deadline":
        return "bg-red-50 dark:bg-red-900/20 border-red-200 dark:border-red-900";
      case "info":
      default:
        return "bg-blue-50 dark:bg-blue-900/20 border-blue-200 dark:border-blue-900";
    }
  };

  const formatTimestamp = (timestamp: string) => {
    const date = new Date(timestamp);
    const now = new Date();
    const diffMs = now.getTime() - date.getTime();
    const diffMins = Math.floor(diffMs / 60000);
    const diffHours = Math.floor(diffMs / 3600000);
    const diffDays = Math.floor(diffMs / 86400000);

    if (diffMins < 60) {
      return diffMins <= 1 ? "Just now" : `${diffMins} minutes ago`;
    } else if (diffHours < 24) {
      return `${diffHours} hour${diffHours > 1 ? 's' : ''} ago`;
    } else if (diffDays < 7) {
      return `${diffDays} day${diffDays > 1 ? 's' : ''} ago`;
    } else {
      return date.toLocaleDateString('en-IN', { day: 'numeric', month: 'short', year: 'numeric' });
    }
  };

  const markAsRead = (id: string) => {
    setNotifications(prev =>
      prev.map(n => n.id === id ? { ...n, read: true } : n)
    );
  };

  const markAllAsRead = () => {
    setNotifications(prev => prev.map(n => ({ ...n, read: true })));
    toast.success("All notifications marked as read");
  };

  const deleteNotification = (id: string) => {
    setNotifications(prev => prev.filter(n => n.id !== id));
    toast.success("Notification deleted");
  };

  const clearAll = () => {
    setNotifications([]);
    toast.success("All notifications cleared");
  };

  const NotificationItem = ({ notification }: { notification: Notification }) => (
    <div
      className={`p-4 border rounded-lg transition-all ${
        notification.read ? 'bg-background' : getNotificationBgColor(notification.type)
      } ${!notification.read ? 'border-2' : ''}`}
    >
      <div className="flex gap-3">
        <div className="flex-shrink-0 mt-1">
          {getNotificationIcon(notification.type)}
        </div>
        <div className="flex-1 space-y-2">
          <div className="flex items-start justify-between gap-2">
            <div>
              <p className="font-medium">{notification.title}</p>
              {!notification.read && (
                <Badge variant="secondary" className="mt-1">New</Badge>
              )}
            </div>
            <div className="flex gap-1">
              {!notification.read && (
                <Button
                  variant="ghost"
                  size="icon"
                  className="h-8 w-8"
                  onClick={() => markAsRead(notification.id)}
                >
                  <Check className="h-4 w-4" />
                </Button>
              )}
              <Button
                variant="ghost"
                size="icon"
                className="h-8 w-8 text-muted-foreground hover:text-destructive"
                onClick={() => deleteNotification(notification.id)}
              >
                <Trash2 className="h-4 w-4" />
              </Button>
            </div>
          </div>
          <p className="text-sm text-muted-foreground">{notification.message}</p>
          <div className="flex items-center justify-between">
            <p className="text-xs text-muted-foreground">
              {formatTimestamp(notification.timestamp)}
            </p>
            {notification.actionUrl && (
              <Button variant="link" size="sm" className="h-auto p-0">
                View Details →
              </Button>
            )}
          </div>
        </div>
      </div>
    </div>
  );

  const unreadNotifications = notifications.filter(n => !n.read);
  const readNotifications = notifications.filter(n => n.read);

  return (
    <div className="space-y-6">
      <div className="flex items-center justify-between">
        <div>
          <h2 className="text-3xl font-bold flex items-center gap-2">
            <Bell className="h-8 w-8" />
            Notifications
          </h2>
          <p className="text-muted-foreground mt-1">
            Stay updated with your scholarship applications
          </p>
        </div>
        {unreadCount > 0 && (
          <Badge variant="secondary" className="text-base px-3 py-1">
            {unreadCount} New
          </Badge>
        )}
      </div>

      <Card>
        <CardHeader>
          <div className="flex items-center justify-between">
            <CardTitle>All Notifications</CardTitle>
            <div className="flex gap-2">
              {unreadCount > 0 && (
                <Button variant="outline" size="sm" onClick={markAllAsRead}>
                  <CheckCircle2 className="h-4 w-4 mr-2" />
                  Mark All Read
                </Button>
              )}
              {notifications.length > 0 && (
                <Button variant="outline" size="sm" onClick={clearAll}>
                  <Trash2 className="h-4 w-4 mr-2" />
                  Clear All
                </Button>
              )}
            </div>
          </div>
        </CardHeader>
        <CardContent>
          <Tabs defaultValue="all" className="space-y-4">
            <TabsList>
              <TabsTrigger value="all">
                All ({notifications.length})
              </TabsTrigger>
              <TabsTrigger value="unread">
                Unread ({unreadCount})
              </TabsTrigger>
              <TabsTrigger value="read">
                Read ({readNotifications.length})
              </TabsTrigger>
            </TabsList>

            <TabsContent value="all" className="space-y-3">
              {notifications.length === 0 ? (
                <div className="text-center py-12">
                  <Bell className="h-12 w-12 mx-auto text-muted-foreground mb-4" />
                  <p className="text-muted-foreground">No notifications yet</p>
                  <p className="text-sm text-muted-foreground mt-1">
                    We'll notify you about important updates
                  </p>
                </div>
              ) : (
                notifications.map(notification => (
                  <NotificationItem key={notification.id} notification={notification} />
                ))
              )}
            </TabsContent>

            <TabsContent value="unread" className="space-y-3">
              {unreadNotifications.length === 0 ? (
                <div className="text-center py-12">
                  <CheckCircle2 className="h-12 w-12 mx-auto text-green-600 mb-4" />
                  <p className="text-muted-foreground">All caught up!</p>
                  <p className="text-sm text-muted-foreground mt-1">
                    No unread notifications
                  </p>
                </div>
              ) : (
                unreadNotifications.map(notification => (
                  <NotificationItem key={notification.id} notification={notification} />
                ))
              )}
            </TabsContent>

            <TabsContent value="read" className="space-y-3">
              {readNotifications.length === 0 ? (
                <div className="text-center py-12">
                  <Bell className="h-12 w-12 mx-auto text-muted-foreground mb-4" />
                  <p className="text-muted-foreground">No read notifications</p>
                </div>
              ) : (
                readNotifications.map(notification => (
                  <NotificationItem key={notification.id} notification={notification} />
                ))
              )}
            </TabsContent>
          </Tabs>
        </CardContent>
      </Card>
    </div>
  );
}
