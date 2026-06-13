import { useNavigate } from "react-router-dom";
import {
  Box,
  Container,
  Heading,
  Text,
  Button,
  HStack,
} from "@chakra-ui/react";

const AdminSettingsPage = () => {
  const navigate = useNavigate();

  return (
    <Container maxW="7xl" py={8}>
      <HStack justify="space-between" mb={6}>
        <Heading as="h1" size="xl">
          Platform Settings
        </Heading>
        <Button colorScheme="blue" onClick={() => navigate("/admin/dashboard")}>
          Back to Dashboard
        </Button>
      </HStack>

      <Box p={6} borderWidth={1} borderRadius="lg">
        <Text fontSize="lg" color="gray.600">
          Platform settings and configuration coming soon...
        </Text>
        <Text fontSize="sm" color="gray.500" mt={2}>
          Here you will be able to configure platform-wide settings, email
          templates, moderation policies, and other administrative options.
        </Text>
      </Box>
    </Container>
  );
};

export default AdminSettingsPage;
