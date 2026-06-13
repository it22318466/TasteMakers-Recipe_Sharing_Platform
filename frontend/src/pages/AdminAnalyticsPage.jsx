import { useNavigate } from "react-router-dom";
import {
  Box,
  Container,
  Heading,
  Text,
  Button,
  HStack,
} from "@chakra-ui/react";

const AdminAnalyticsPage = () => {
  const navigate = useNavigate();

  return (
    <Container maxW="7xl" py={8}>
      <HStack justify="space-between" mb={6}>
        <Heading as="h1" size="xl">
          Analytics
        </Heading>
        <Button colorScheme="blue" onClick={() => navigate("/admin/dashboard")}>
          Back to Dashboard
        </Button>
      </HStack>

      <Box p={6} borderWidth={1} borderRadius="lg">
        <Text fontSize="lg" color="gray.600">
          Analytics and reporting features coming soon...
        </Text>
        <Text fontSize="sm" color="gray.500" mt={2}>
          Here you will be able to view platform statistics, user activity,
          recipe trends, and other analytics.
        </Text>
      </Box>
    </Container>
  );
};

export default AdminAnalyticsPage;
