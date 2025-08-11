"use client";
import { createContext, useContext, useEffect, useState } from "react";
import { useRouter } from "next/navigation";

export interface UserNotification {
  id: string;
  message: string;
  timestamp: Date;
  read: boolean;
}

export interface AUser {
  _id: string;
  name: string;
  email?: string;
  role: string;
  profileCompletion: number;
  isEmailVerified?: boolean;
  phone?: string;
  isPhoneVerified?: boolean;
  referallCode?: string;
  accessToken?: string;
}

export interface AppContextType {
  theme: string;
  toggleTheme: () => void;
  user: AUser | null;
  loginUser: (userId: string) => void;
  logoutUser: () => void;
  userNotifications: UserNotification[];
  markNotificationAsRead: (notificationId: string) => Promise<void>;
  signin: (emailOrPhone: string, password: string) => Promise<boolean | void>;
}

const AppContext = createContext<AppContextType | undefined>(undefined);

export function AppProvider({ children }: { children: React.ReactNode }) {
  const [theme, setTheme] = useState<string>("light");
  const [user, setUser] = useState<AUser | null>(null);
  const [userNotifications, setUserNotifications] = useState<UserNotification[]>([]);
  const [ws, setWs] = useState<WebSocket | null>(null);
  const redirect = useRouter();

  // Initialize theme and user from localStorage on mount
  useEffect(() => {
    const storedTheme = localStorage.getItem("theme") || "light";
    setTheme(storedTheme);
    document.documentElement.classList.add(storedTheme);

    const storedUser = localStorage.getItem("user");
    if (storedUser) {
      setUser(JSON.parse(storedUser));
    }
  }, []);

  const toggleTheme = () => {
    const newTheme = theme === "light" ? "dark" : "light";
    setTheme(newTheme);
    document.documentElement.classList.remove(theme);
    document.documentElement.classList.add(newTheme);
    localStorage.setItem("theme", newTheme);
  };

  const loginUser = async (userId: string) => {
    // Fetch user data from an API (assuming an endpoint exists)
    const res = await fetch(`/api/users/${userId}`);
    if (res.ok) {
      const userData: AUser = await res.json();
      setUser(userData);
      localStorage.setItem("user", JSON.stringify(userData));
    } else {
      console.error("Failed to fetch user data");
    }
  };
const signin = async (emailOrPhone:string,password:string):Promise<boolean | void> => {
  try {
    const response = await fetch('/api/auth/signin', {
      method: 'POST',
      headers: {
        'Content-Type': 'application/json',
      },
      body: JSON.stringify({ emailOrPhone, password }),
    
    })
    if(response.ok){
      const result = await response.json();
      setUser(result)
      // window.location.href = "/"
      return true
    }
    else{
      console.log(response.status)
      const errorData = await response.json();
      console.log(errorData)
      if(response.status === 403){
        window.location.href = `/pages/auth/verify/${errorData.signedUpWith}=${errorData.email}`
      }
      console.log(errorData)
      throw new Error(errorData.error || 'Network response was not ok');
    }
  } catch (error:any) {
    throw new Error(error);
  }
}

  const logoutUser = () => {
    setUser(null);
    setUserNotifications([]);
    localStorage.removeItem("user");
    if (ws) ws.close();
  };

  const markNotificationAsRead = async (notificationId: string) => {
    if (!user) throw new Error("User must be logged in");
    const res = await fetch("/api/notifications", {
      method: "PUT",
      headers: { "x-user-id": user._id, "Content-Type": "application/json" },
      body: JSON.stringify({ notificationId }),
    });
    if (!res.ok) throw new Error("Failed to mark notification as read");
  };

  const contextValue: AppContextType = {
    theme,
    toggleTheme,
    user,
    loginUser,
    logoutUser,
    userNotifications,
    markNotificationAsRead,
    signin
  };

  return <AppContext.Provider value={contextValue}>{children}</AppContext.Provider>;
}

export function useAppContext() {
  const context = useContext(AppContext);
  if (context === undefined) throw new Error("useAppContext must be used within an AppProvider");
  return context;
}