// src/pages/HomePage.jsx
import { useEffect, useState } from "react";
import {
  Box,
  Container,
  SimpleGrid,
  Heading,
  Text,
  Spinner,
  Button,
  Flex,
  VStack,
  useColorModeValue,
  Image,
  HStack,
  Icon,
  Link,
  Divider,
} from "@chakra-ui/react";
import { Link as RouterLink, useNavigate } from "react-router-dom";
import { FaUtensils, FaClock, FaFire, FaSearch, FaPlus } from "react-icons/fa";
import RecipeCard from "../components/recipes/RecipeCard";
import api from "../services/api";

const Feature = ({ icon, title, children }) => {
  return (
    <VStack
      align="center"
      spacing={2}
      p={5}
      bg={useColorModeValue("white", "gray.700")}
      rounded="lg"
      shadow="md"
    >
      <Flex
        w={16}
        h={16}
        align="center"
        justify="center"
        rounded="full"
        bg="blue.100"
        color="blue.500"
        mb={4}
      >
        <Icon as={icon} w={8} h={8} />
      </Flex>
      <Text fontWeight={600} fontSize="xl">
        {title}
      </Text>
      <Text
        textAlign="center"
        color={useColorModeValue("gray.600", "gray.400")}
      >
        {children}
      </Text>
    </VStack>
  );
};

export default function HomePage() {
  const [featuredRecipes, setFeaturedRecipes] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState(null);
  const navigate = useNavigate();
  const bgGradient = useColorModeValue(
    "linear(to-r, blue.500, teal.500)",
    "linear(to-r, blue.600, teal.600)",
  );

  const fetchRecipes = async () => {
    try {
      setLoading(true);
      setError(null);
      const response = await api.get("/recipes");
      // Handle different response structures
      const recipesData = response.data?.data || response.data || [];
      setFeaturedRecipes(Array.isArray(recipesData) ? recipesData : []);
    } catch (err) {
      console.error("Error fetching recipes:", err);
      setError(
        err.response?.data?.message ||
          "Failed to fetch recipes. Please try again later.",
      );
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    fetchRecipes();
  }, []);

  // Simple test to verify component is rendering
  console.log("HomePage component is rendering");

  return (
    <Box minH="100vh">
      {/* Hero Section */}
      <Box
        bgGradient={bgGradient}
        color="white"
        py={{ base: 16, md: 20 }}
        px={4}
        textAlign="center"
      >
        <Container maxW="container.lg">
          <Heading as="h1" size="2xl" fontWeight="extrabold" mb={4}>
            Discover & Share Amazing Recipes
          </Heading>
          <Text fontSize="xl" maxW="2xl" mx="auto" mb={8}>
            Join our community of food enthusiasts and explore thousands of
            delicious recipes from around the world.
          </Text>
          <HStack spacing={4} justify="center">
            <Button
              as={RouterLink}
              to="/recipes"
              colorScheme="whiteAlpha"
              size="lg"
              leftIcon={<FaSearch />}
            >
              Browse Recipes
            </Button>
            <Button
              as={RouterLink}
              to="/recipes/add"
              colorScheme="white"
              variant="outline"
              size="lg"
              leftIcon={<FaPlus />}
              _hover={{ bg: "whiteAlpha.200" }}
            >
              Add Recipe
            </Button>
          </HStack>
        </Container>
      </Box>

      {/* Features Section */}
      <Container maxW="container.xl" py={16} px={4}>
        <VStack spacing={12}>
          <VStack textAlign="center" spacing={4}>
            <Text color="blue.500" fontWeight="semibold">
              WHY CHOOSE US
            </Text>
            <Heading as="h2" size="xl" fontWeight="bold">
              What Makes Us Different
            </Heading>
            <Text maxW="2xl" color={useColorModeValue("gray.600", "gray.400")}>
              TasteMakers is more than just a recipe site. We're a community of
              food lovers sharing our passion for cooking.
            </Text>
          </VStack>

          <SimpleGrid columns={{ base: 1, md: 3 }} spacing={8} w="full">
            <Feature icon={FaUtensils} title="Easy to Follow">
              Step-by-step instructions with clear measurements and cooking
              times for every recipe.
            </Feature>
            <Feature icon={FaClock} title="Quick Meals">
              Find recipes that fit your schedule, from 15-minute meals to
              weekend projects.
            </Feature>
            <Feature icon={FaFire} title="Trending Now">
              Discover what's popular in our community and try something new
              today.
            </Feature>
          </SimpleGrid>
        </VStack>
      </Container>

      {/* Featured Recipes */}
      <Box bg={useColorModeValue("gray.50", "gray.800")} py={16} px={4}>
        <Container maxW="container.xl">
          <VStack spacing={12}>
            <VStack textAlign="center" spacing={4}>
              <Text color="blue.500" fontWeight="semibold">
                RECIPES
              </Text>
              <Heading as="h2" size="xl" fontWeight="bold">
                Featured Recipes
              </Heading>
              <Text
                maxW="2xl"
                color={useColorModeValue("gray.600", "gray.400")}
              >
                Check out some of our most popular recipes shared by our
                community.
              </Text>
            </VStack>

            {loading ? (
              <Box textAlign="center" py={10}>
                <Spinner size="xl" />
                <Text mt={4}>Loading featured recipes...</Text>
              </Box>
            ) : error ? (
              <Box textAlign="center" py={10}>
                <Text color="red.500">{error}</Text>
                <Button
                  mt={4}
                  colorScheme="blue"
                  onClick={() => window.location.reload()}
                >
                  Retry
                </Button>
              </Box>
            ) : featuredRecipes.length > 0 ? (
              <SimpleGrid
                columns={{ base: 1, md: 2, lg: 3 }}
                spacing={8}
                w="full"
              >
                {featuredRecipes.slice(0, 6).map((recipe) => (
                  <RecipeCard key={recipe.id || recipe._id} recipe={recipe} />
                ))}
              </SimpleGrid>
            ) : (
              <Box textAlign="center" py={10}>
                <Text>No recipes found. Be the first to add one!</Text>
                <Button
                  as={RouterLink}
                  to="/recipes/add"
                  colorScheme="blue"
                  mt={4}
                >
                  Add Recipe
                </Button>
              </Box>
            )}

            <Button
              as={RouterLink}
              to="/recipes"
              colorScheme="blue"
              size="lg"
              variant="outline"
              mt={4}
            >
              View All Recipes
            </Button>
          </VStack>
        </Container>
      </Box>

      {/* Call to Action */}
      <Box bgGradient={bgGradient} color="white" py={16} px={4}>
        <Container maxW="container.md" textAlign="center">
          <Heading as="h2" size="xl" mb={4}>
            Ready to share your own recipes?
          </Heading>
          <Text fontSize="lg" mb={8}>
            Join our community of food lovers and share your culinary creations
            with the world.
          </Text>
          <Button
            as={RouterLink}
            to="/register"
            colorScheme="white"
            variant="outline"
            size="lg"
            _hover={{ bg: "whiteAlpha.200" }}
          >
            Get Started
          </Button>
        </Container>
      </Box>
    </Box>
  );
}
