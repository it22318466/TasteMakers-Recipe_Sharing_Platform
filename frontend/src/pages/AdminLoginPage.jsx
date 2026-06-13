import { useState } from "react";
import { Link, useNavigate } from "react-router-dom";
import {
  Box,
  Button,
  FormControl,
  FormLabel,
  Input,
  VStack,
  Heading,
  Text,
  useToast,
  Alert,
  AlertIcon,
} from "@chakra-ui/react";
import { useAuth } from "../context/AuthContext";

const AdminLoginPage = () => {
  const [formData, setFormData] = useState({
    email: "",
    password: "",
  });
  const [isLoading, setIsLoading] = useState(false);
  const navigate = useNavigate();
  const toast = useToast();

  const handleChange = (e) => {
    const { name, value } = e.target;
    setFormData((prev) => ({
      ...prev,
      [name]: value,
    }));
  };

  const { login, logout } = useAuth();

  const handleSubmit = async (e) => {
    e.preventDefault();
    try {
      setIsLoading(true);
      const user = await login(formData);

      if (user.role !== "admin") {
        logout();
        toast({
          title: "Access Denied",
          description: "Admin login is restricted to administrators only.",
          status: "error",
          duration: 5000,
          isClosable: true,
        });
        return;
      }

      toast({
        title: "Admin login successful",
        status: "success",
        duration: 3000,
        isClosable: true,
      });
      navigate("/admin/dashboard");
    } catch (error) {
      const errorMessage =
        error.response?.data?.error || "Login failed. Please try again.";
      toast({
        title: "Error",
        description: errorMessage,
        status: "error",
        duration: 5000,
        isClosable: true,
      });
    } finally {
      setIsLoading(false);
    }
  };

  return (
    <Box maxW="md" mx="auto" mt={20} p={6} borderWidth={1} borderRadius="lg">
      <VStack spacing={6} as="form" onSubmit={handleSubmit}>
        <Heading as="h1" size="xl" textAlign="center">
          Admin Login
        </Heading>

        <Alert status="info" borderRadius="md">
          <AlertIcon />
          <Text fontSize="sm">
            This portal is for administrators only. Unauthorized access attempts
            are logged.
          </Text>
        </Alert>

        <FormControl id="email" isRequired>
          <FormLabel>Admin Email</FormLabel>
          <Input
            type="email"
            name="email"
            value={formData.email}
            onChange={handleChange}
            placeholder="Enter your admin email"
          />
        </FormControl>

        <FormControl id="password" isRequired>
          <FormLabel>Password</FormLabel>
          <Input
            type="password"
            name="password"
            value={formData.password}
            onChange={handleChange}
            placeholder="Enter your password"
          />
        </FormControl>

        <Button
          type="submit"
          colorScheme="blue"
          width="100%"
          isLoading={isLoading}
          loadingText="Logging in..."
        >
          Admin Sign In
        </Button>

        <VStack spacing={2} width="100%" textAlign="center">
          <Text fontSize="sm">
            Regular user?{" "}
            <Link
              to="/login"
              style={{ color: "#4299E1", textDecoration: "underline" }}
            >
              User Login
            </Link>
          </Text>
          <Text fontSize="sm">
            <Link
              to="/"
              style={{ color: "#4299E1", textDecoration: "underline" }}
            >
              Back to Home
            </Link>
          </Text>
        </VStack>
      </VStack>
    </Box>
  );
};

export default AdminLoginPage;
