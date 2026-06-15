// frontend/src/App.jsx
import {
  createBrowserRouter,
  RouterProvider,
  Navigate,
} from "react-router-dom";
import {
  Box,
  Button,
  Container,
  Heading,
  Text,
  useColorModeValue,
} from "@chakra-ui/react";
import { AuthProvider } from "./context/AuthContext";

// Components
import Layout from "./components/layout/Layout";
import ProtectedRoute from "./components/auth/ProtectedRoute";

// Pages
import HomePage from "./pages/HomePage";
import LoginPage from "./pages/LoginPage";
import RegisterPage from "./pages/RegisterPage";
import RecipesListPage from "./pages/RecipesListPage";
import RecipeDetailPage from "./pages/RecipeDetailPage";
import AddRecipePage from "./pages/AddRecipePage";
import EditRecipePage from "./pages/EditRecipePage";
import UserProfilePage from "./pages/UserProfilePage";
import AdminUsersPage from "./pages/AdminUsersPage";
import AdminLoginPage from "./pages/AdminLoginPage";
import AdminDashboard from "./pages/AdminDashboard";
import AdminRecipesPage from "./pages/AdminRecipesPage";
import AdminAnalyticsPage from "./pages/AdminAnalyticsPage";
import AdminSettingsPage from "./pages/AdminSettingsPage";

const router = createBrowserRouter(
  [
    {
      path: "/",
      element: (
        <Layout>
          <HomePage />
        </Layout>
      ),
    },
    {
      path: "/login",
      element: (
        <Layout>
          <LoginPage />
        </Layout>
      ),
    },
    {
      path: "/register",
      element: (
        <Layout>
          <RegisterPage />
        </Layout>
      ),
    },
    {
      path: "/recipes",
      element: (
        <Layout>
          <RecipesListPage />
        </Layout>
      ),
    },
    {
      path: "/recipes/:id",
      element: (
        <ProtectedRoute>
          <Layout>
            <RecipeDetailPage />
          </Layout>
        </ProtectedRoute>
      ),
    },
    {
      path: "/recipes/:id/edit",
      element: (
        <ProtectedRoute>
          <Layout>
            <EditRecipePage />
          </Layout>
        </ProtectedRoute>
      ),
    },
    {
      path: "/recipes/add",
      element: (
        <ProtectedRoute>
          <Layout>
            <AddRecipePage />
          </Layout>
        </ProtectedRoute>
      ),
    },
    {
      path: "/profile",
      element: (
        <ProtectedRoute>
          <Layout>
            <UserProfilePage />
          </Layout>
        </ProtectedRoute>
      ),
    },
    {
      path: "/admin/login",
      element: (
        <Layout>
          <AdminLoginPage />
        </Layout>
      ),
    },
    {
      path: "/admin/dashboard",
      element: (
        <ProtectedRoute requireAdmin>
          <Layout>
            <AdminDashboard />
          </Layout>
        </ProtectedRoute>
      ),
    },
    {
      path: "/admin/users",
      element: (
        <ProtectedRoute requireAdmin>
          <Layout>
            <AdminUsersPage />
          </Layout>
        </ProtectedRoute>
      ),
    },
    {
      path: "/admin/recipes",
      element: (
        <ProtectedRoute requireAdmin>
          <Layout>
            <AdminRecipesPage />
          </Layout>
        </ProtectedRoute>
      ),
    },
    {
      path: "/admin/analytics",
      element: (
        <ProtectedRoute requireAdmin>
          <Layout>
            <AdminAnalyticsPage />
          </Layout>
        </ProtectedRoute>
      ),
    },
    {
      path: "/admin/settings",
      element: (
        <ProtectedRoute requireAdmin>
          <Layout>
            <AdminSettingsPage />
          </Layout>
        </ProtectedRoute>
      ),
    },
    {
      path: "/test-redirect",
      element: (
        <Box p={8} bg="blue.100">
          <Heading size="2xl" color="white">
            Redirect Test Page
          </Heading>
          <Text color="white" fontSize="lg">
            If you see this page, the redirect from root to home page is
            working. Current URL: {window.location.pathname}
          </Text>
          <Button
            mt={4}
            colorScheme="white"
            onClick={() => {
              console.log("Manual redirect to home page");
              window.location.href = "/";
            }}
          >
            Go to Home Page
          </Button>
        </Box>
      ),
    },
    {
      path: "*",
      element: (
        <Layout>
          <Navigate to="/" replace />
        </Layout>
      ),
    },
  ],
  {
    future: {
      v7_startTransition: true,
      v7_relativeSplatPath: true,
      v7_fetcherPersist: true,
      v7_throwAbortReason: true,
      v7_partialHydration: true,
    },
  },
);

const App = () => (
  <AuthProvider>
    <RouterProvider router={router} />
  </AuthProvider>
);

export default App;
