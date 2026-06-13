import { useNavigate } from "react-router-dom";
import {
  Box,
  Container,
  Heading,
  Text,
  SimpleGrid,
  Button,
  VStack,
  HStack,
  useToast,
  Icon,
} from "@chakra-ui/react";
import {
  FaUsers,
  FaUtensils,
  FaChartBar,
  FaCog,
  FaSignOutAlt,
} from "react-icons/fa";

const AdminDashboard = () => {
  const navigate = useNavigate();
  const toast = useToast();

  const handleLogout = () => {
    localStorage.removeItem("token");
    localStorage.removeItem("isAdmin");
    toast({
      title: "Logged out",
      status: "success",
      duration: 2000,
    });
    navigate("/admin/login");
  };

  const adminCards = [
    {
      title: "Manage Users",
      description: "View and manage user accounts, assign admin roles",
      icon: FaUsers,
      onClick: () => navigate("/admin/users"),
      color: "blue",
    },
    {
      title: "Manage Recipes",
      description: "View, edit, and moderate recipes from all users",
      icon: FaUtensils,
      onClick: () => navigate("/admin/recipes"),
      color: "orange",
    },
    {
      title: "Analytics",
      description: "View platform statistics and user activity",
      icon: FaChartBar,
      onClick: () => navigate("/admin/analytics"),
      color: "purple",
    },
    {
      title: "Settings",
      description: "Configure platform settings and preferences",
      icon: FaCog,
      onClick: () => navigate("/admin/settings"),
      color: "green",
    },
  ];

  return (
    <Container maxW="7xl" py={8}>
      {/* Header with logout */}
      <HStack justify="space-between" mb={12}>
        <VStack align="start" spacing={2}>
          <Heading as="h1" size="2xl">
            Admin Dashboard
          </Heading>
          <Text color="gray.600" fontSize="lg">
            Welcome to the TasteMakers administration panel
          </Text>
        </VStack>
        <Button
          leftIcon={<FaSignOutAlt />}
          colorScheme="red"
          variant="outline"
          onClick={handleLogout}
        >
          Logout
        </Button>
      </HStack>

      {/* Dashboard Cards */}
      <SimpleGrid columns={{ base: 1, md: 2, lg: 2 }} spacing={6} mb={12}>
        {adminCards.map((card) => {
          const CardIcon = card.icon;
          return (
            <Box
              key={card.title}
              p={6}
              borderWidth={1}
              borderRadius="lg"
              boxShadow="md"
              _hover={{ boxShadow: "lg", transform: "translateY(-2px)" }}
              transition="all 0.2s"
              cursor="pointer"
              onClick={card.onClick}
            >
              <HStack mb={4} spacing={4}>
                <Box
                  p={3}
                  bg={`${card.color}.100`}
                  borderRadius="lg"
                  color={`${card.color}.500`}
                >
                  <Icon as={CardIcon} w={6} h={6} />
                </Box>
                <Heading size="md">{card.title}</Heading>
              </HStack>
              <Text color="gray.600" mb={4}>
                {card.description}
              </Text>
              <Button size="sm" colorScheme={card.color} variant="outline">
                Open
              </Button>
            </Box>
          );
        })}
      </SimpleGrid>

      {/* Quick Stats (placeholder) */}
      <Box p={6} borderWidth={1} borderRadius="lg" bg="gray.50">
        <Heading size="md" mb={4}>
          Quick Overview
        </Heading>
        <SimpleGrid columns={{ base: 2, md: 4 }} spacing={4}>
          <Box textAlign="center">
            <Text fontSize="3xl" fontWeight="bold" color="blue.500">
              12
            </Text>
            <Text color="gray.600">Total Users</Text>
          </Box>
          <Box textAlign="center">
            <Text fontSize="3xl" fontWeight="bold" color="orange.500">
              45
            </Text>
            <Text color="gray.600">Total Recipes</Text>
          </Box>
          <Box textAlign="center">
            <Text fontSize="3xl" fontWeight="bold" color="green.500">
              3
            </Text>
            <Text color="gray.600">Admin Users</Text>
          </Box>
          <Box textAlign="center">
            <Text fontSize="3xl" fontWeight="bold" color="purple.500">
              156
            </Text>
            <Text color="gray.600">Comments</Text>
          </Box>
        </SimpleGrid>
      </Box>
    </Container>
  );
};

export default AdminDashboard;
