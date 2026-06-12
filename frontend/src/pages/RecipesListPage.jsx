import { useState, useEffect, useCallback } from "react";
import {
  Box,
  Button,
  Flex,
  Heading,
  SimpleGrid,
  Spinner,
  Text,
  useToast,
  VStack,
  Container,
  useColorModeValue,
} from "@chakra-ui/react";
import { Link as RouterLink } from "react-router-dom";
import api from "../services/api";
import { FaPlus } from "react-icons/fa";
import RecipeCard from "../components/recipes/RecipeCard";

const RecipesListPage = () => {
  const [recipes, setRecipes] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState(null);
  const toast = useToast();

  // Theme colors
  const bgGradient = useColorModeValue(
    "linear(to-r, blue.500, teal.500)",
    "linear(to-r, blue.600, teal.600)",
  );
  const emptyStateBg = useColorModeValue("white", "gray.700");
  const emptyStateTextColor = useColorModeValue("gray.600", "gray.300");
  const countTextColor = useColorModeValue("gray.600", "gray.300");

  const fetchRecipes = useCallback(async () => {
    try {
      setLoading(true);
      setError(null);
      const response = await api.get("/recipes");

      // Handle different response structures
      let recipesData = [];
      if (Array.isArray(response.data)) {
        recipesData = response.data;
      } else if (response.data && Array.isArray(response.data.data)) {
        recipesData = response.data.data;
      } else if (response.data && response.data.data) {
        recipesData = [response.data.data];
      } else if (typeof response.data === "object") {
        recipesData = Object.values(response.data);
      }

      // Ensure each recipe has an ID
      const processedRecipes = recipesData.map((recipe) => ({
        ...recipe,
        id:
          recipe.id ||
          recipe._id ||
          `temp-${Math.random().toString(36).substr(2, 9)}`,
      }));

      setRecipes(processedRecipes);

      if (processedRecipes.length === 0) {
        setError("No recipes found. Be the first to add one!");
      }
    } catch (err) {
      console.error("Error fetching recipes:", err);
      setError(
        err.response?.data?.message ||
          "Failed to load recipes. Please try again later.",
      );

      toast({
        title: "Error",
        description: "Failed to load recipes. Please try again later.",
        status: "error",
        duration: 5000,
        isClosable: true,
      });
    } finally {
      setLoading(false);
    }
  }, [toast]);

  useEffect(() => {
    fetchRecipes();
  }, [fetchRecipes]);

  if (loading) {
    return (
      <Box textAlign="center" py={20}>
        <Spinner size="xl" thickness="3px" speed="0.65s" color="blue.500" />
        <Text mt={4} color="gray.600">
          Loading recipes...
        </Text>
      </Box>
    );
  }

  return (
    <Box>
      {/* Hero Section */}
      <Box
        bgGradient={bgGradient}
        color="white"
        py={{ base: 12, md: 16 }}
        px={4}
        textAlign="center"
      >
        <Container maxW="container.lg">
          <Heading as="h1" size="2xl" fontWeight="extrabold" mb={4}>
            Explore All Recipes
          </Heading>
          <Text fontSize="xl" maxW="2xl" mx="auto" mb={8}>
            Browse through our collection of delicious recipes shared by our
            community.
          </Text>
          <Button
            as={RouterLink}
            to="/recipes/add"
            colorScheme="whiteAlpha"
            size="lg"
            leftIcon={<FaPlus />}
          >
            Add Your Recipe
          </Button>
        </Container>
      </Box>

      {/* Recipes Grid */}
      <Container maxW="container.xl" py={12} px={4}>
        {error && (
          <Box
            bg="red.50"
            p={4}
            borderRadius="md"
            mb={8}
            borderLeft="4px"
            borderColor="red.500"
          >
            <Text color="red.600">
              <strong>Note:</strong> {error}
            </Text>
          </Box>
        )}

        {recipes.length === 0 ? (
          <VStack
            spacing={6}
            p={10}
            bg={emptyStateBg}
            rounded="lg"
            shadow="md"
            textAlign="center"
          >
            <Text fontSize="xl" color={emptyStateTextColor}>
              No recipes found. Be the first to add one!
            </Text>
            <Button
              as={RouterLink}
              to="/recipes/add"
              colorScheme="blue"
              size="lg"
              leftIcon={<FaPlus />}
            >
              Create Your First Recipe
            </Button>
          </VStack>
        ) : (
          <>
            <Flex justify="space-between" align="center" mb={8}>
              <Heading as="h2" size="lg">
                All Recipes
              </Heading>
              <Text color={countTextColor}>
                Showing {recipes.length}{" "}
                {recipes.length === 1 ? "recipe" : "recipes"}
              </Text>
            </Flex>

            <SimpleGrid columns={{ base: 1, md: 2, lg: 3 }} spacing={8}>
              {recipes.map((recipe) => (
                <RecipeCard key={recipe.id} recipe={recipe} />
              ))}
            </SimpleGrid>
          </>
        )}
      </Container>
    </Box>
  );
};

export default RecipesListPage;
