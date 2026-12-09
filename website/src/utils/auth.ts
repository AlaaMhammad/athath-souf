import { initializeDemoData } from "./mockData";

export interface User {
  email: string;
  name: string;
  phone: string;
  password: string;
  picture: string;
}

// Demo account
const DEMO_ACCOUNT = {
  email: "demo@athathsouf.shop",
  password: "123456",
  name: "عبدالله الشمري",
  phone: "+966501234567",
  picture: "https://images.unsplash.com/photo-1765366574945-e2f1b4b1a5b3?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHxwcm9mZXNzaW9uYWwlMjBzYXVkaSUyMG1hbnxlbnwxfHx8fDE3NjkzNTIxODN8MA&ixlib=rb-4.1.0&q=80&w=1080&utm_source=figma&utm_medium=referral",
};

export const login = (email: string, password: string): User | null => {
  // Check demo account
  if (email === DEMO_ACCOUNT.email && password === DEMO_ACCOUNT.password) {
    const user = {
      email: DEMO_ACCOUNT.email,
      name: DEMO_ACCOUNT.name,
      phone: DEMO_ACCOUNT.phone,
      password: DEMO_ACCOUNT.password,
      picture: DEMO_ACCOUNT.picture,
    };
    localStorage.setItem("user", JSON.stringify(user));
    
    // Initialize demo bookings for demo account
    initializeDemoData(user.email);
    
    return user;
  }
  
  // Check registered users
  const users = getRegisteredUsers();
  const user = users.find(u => u.email === email && u.password === password);
  
  if (user) {
    localStorage.setItem("user", JSON.stringify(user));
    return user;
  }
  
  return null;
};

export const register = (name: string, email: string, phone: string, password: string): boolean => {
  const users = getRegisteredUsers();
  
  // Check if email already exists
  if (users.find(u => u.email === email)) {
    return false;
  }
  
  const newUser: User = { 
    name, 
    email, 
    phone, 
    password, 
    picture: "https://images.unsplash.com/photo-1472099645785-5658abf4ff4e?w=100&h=100&fit=crop" 
  };
  users.push(newUser);
  localStorage.setItem("users", JSON.stringify(users));
  localStorage.setItem("user", JSON.stringify(newUser));
  
  // Initialize demo bookings for new users too
  initializeDemoData(email);
  
  return true;
};

export const resetPassword = (email: string): boolean => {
  const users = getRegisteredUsers();
  const user = users.find(u => u.email === email);
  
  // In a real app, this would send an email
  // For demo, we just check if user exists
  return user !== undefined || email === DEMO_ACCOUNT.email;
};

export const getCurrentUser = (): User | null => {
  const userStr = localStorage.getItem("user");
  return userStr ? JSON.parse(userStr) : null;
};

export const logout = (): void => {
  localStorage.removeItem("user");
};

export const deleteAccount = (): boolean => {
  const user = getCurrentUser();
  if (!user) return false;
  
  // Don't allow deleting demo account
  if (user.email === DEMO_ACCOUNT.email) {
    return false;
  }
  
  // Remove user from users list
  const users = getRegisteredUsers();
  const updatedUsers = users.filter(u => u.email !== user.email);
  localStorage.setItem("users", JSON.stringify(updatedUsers));
  
  // Remove user's bookings
  const allBookingsStr = localStorage.getItem("bookings");
  if (allBookingsStr) {
    const allBookings = JSON.parse(allBookingsStr);
    const updatedBookings = allBookings.filter((b: any) => b.userId !== user.email);
    localStorage.setItem("bookings", JSON.stringify(updatedBookings));
  }
  
  // Logout
  logout();
  
  return true;
};

export const isAuthenticated = (): boolean => {
  return getCurrentUser() !== null;
};

const getRegisteredUsers = (): User[] => {
  const usersStr = localStorage.getItem("users");
  return usersStr ? JSON.parse(usersStr) : [];
};