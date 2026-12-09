import { createBrowserRouter } from "react-router";
import { LandingPage } from "./pages/LandingPage";
import { BlogPage } from "./pages/BlogPage";
import { BlogPostPage } from "./pages/BlogPostPage";
import { ContactPage } from "./pages/ContactPage";
import { Root } from "./Root";
import { LoginPage } from "./pages/LoginPage";
import { RegisterPage } from "./pages/RegisterPage";
import { ForgotPasswordPage } from "./pages/ForgotPasswordPage";
import { HomePage } from "./pages/HomePage";
import { BookingMainPage } from "./pages/BookingMainPage";
import { BookingDetailsPage } from "./pages/BookingPage";
import { MyBookingsPage } from "./pages/MyBookingsPage";
import { ProfilePage } from "./pages/ProfilePage";
import { AccountInfoPage } from "./pages/AccountInfoPage";
import { SupportPage } from "./pages/SupportPage";
import { TermsPage } from "./pages/TermsPage";
import { PrivacyPage } from "./pages/PrivacyPage";

export const router = ((routes: any, opts: any = {}) => createBrowserRouter(routes, { basename: import.meta.env.BASE_URL, ...opts }))([
  // Public Marketing Website Routes
  {
    path: "/",
    Component: LandingPage,
  },
  {
    path: "/blog",
    Component: BlogPage,
  },
  {
    path: "/blog/:slug",
    Component: BlogPostPage,
  },
  {
    path: "/contact",
    Component: ContactPage,
  },
  
  // App Authentication Routes (no bottom nav)
  {
    path: "/app/login",
    Component: LoginPage,
  },
  {
    path: "/app/register",
    Component: RegisterPage,
  },
  {
    path: "/app/forgot-password",
    Component: ForgotPasswordPage,
  },
  
  // Protected App Routes (with bottom nav)
  {
    path: "/app",
    Component: Root,
    children: [
      { index: true, Component: HomePage },
      { path: "home", Component: HomePage },
      { path: "booking", Component: BookingMainPage },
      { path: "booking/:serviceId", Component: BookingDetailsPage },
      { path: "my-bookings", Component: MyBookingsPage },
      { path: "profile", Component: ProfilePage },
      { path: "account-info", Component: AccountInfoPage },
      { path: "support", Component: SupportPage },
      { path: "terms", Component: TermsPage },
      { path: "privacy", Component: PrivacyPage },
    ],
  },
  
  // Legacy redirects - redirect old paths to new paths
  {
    path: "/login",
    loader: () => {
      window.location.href = "/app/login";
      return null;
    },
  },
  {
    path: "/register",
    loader: () => {
      window.location.href = "/app/register";
      return null;
    },
  },
  {
    path: "/forgot-password",
    loader: () => {
      window.location.href = "/app/forgot-password";
      return null;
    },
  },
]);