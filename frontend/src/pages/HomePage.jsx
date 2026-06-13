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
  Fade,
  ScaleFade,
  Slide,
  SlideFade,
} from "@chakra-ui/react";
import { Link as RouterLink } from "react-router-dom";
import {
  FaUtensils,
  FaClock,
  FaFire,
  FaSearch,
  FaPlus,
  FaLeaf,
  FaAward,
  FaUsers,
} from "react-icons/fa";
import RecipeCard from "../components/recipes/RecipeCard";
import RecipeCategories from "../components/recipes/RecipeCategories";
import api from "../services/api";

const Feature = ({ icon, title, children }) => {
  return (
    <ScaleFade initialScale={0.9} in={true}>
      <VStack
        align="center"
        spacing={2}
        p={6}
        bg={useColorModeValue("white", "gray.700")}
        rounded="xl"
        shadow="lg"
        _hover={{
          shadow: "xl",
          transform: "translateY(-8px)",
        }}
        transition="all 0.3s ease"
        cursor="pointer"
      >
        <Flex
          w={20}
          h={20}
          align="center"
          justify="center"
          rounded="full"
          bg="linear(to-br, blue.400, teal.400)"
          color="white"
          mb={4}
          _hover={{
            bg: "linear(to-br, blue.500, teal.500)",
            transform: "scale(1.1)",
          }}
          transition="all 0.3s ease"
        >
          <Icon as={icon} w={10} h={10} />
        </Flex>
        <Text
          fontWeight={700}
          fontSize="xl"
          color={useColorModeValue("gray.800", "white")}
        >
          {title}
        </Text>
        <Text
          textAlign="center"
          color={useColorModeValue("gray.600", "gray.400")}
          fontSize="md"
        >
          {children}
        </Text>
      </VStack>
    </ScaleFade>
  );
};

export default function HomePage() {
  const [featuredRecipes, setFeaturedRecipes] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState(null);
  const bgGradient = useColorModeValue(
    "linear(to-r, blue.500, teal.500)",
    "linear(to-r, blue.600, teal.600)",
  );
  const textColor = useColorModeValue("gray.600", "gray.400");
  const headingColor = useColorModeValue("gray.800", "white");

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
      <Fade in={true}>
        <Box
          bgGradient={bgGradient}
          color="white"
          py={{ base: 20, md: 28 }}
          px={4}
          textAlign="center"
          position="relative"
          overflow="hidden"
        >
          {/* Animated background elements */}
          <Box
            position="absolute"
            top="10%"
            left="10%"
            w="300px"
            h="300px"
            bg="whiteAlpha.100"
            rounded="full"
            filter="blur(100px)"
            animation="float 6s ease-in-out infinite"
          />
          <Box
            position="absolute"
            bottom="10%"
            right="10%"
            w="400px"
            h="400px"
            bg="whiteAlpha.100"
            rounded="full"
            filter="blur(120px)"
            animation="float 8s ease-in-out infinite reverse"
          />

          <Container maxW="container.xl" position="relative" zIndex={1}>
            <SlideFade direction="bottom" in={true} delay={0.2}>
              <Heading
                as="h1"
                size={{ base: "2xl", md: "4xl" }}
                fontWeight="extrabold"
                mb={6}
                lineHeight="1.2"
              >
                Discover & Share Amazing Recipes
              </Heading>
            </SlideFade>

            <SlideFade direction="bottom" in={true} delay={0.4}>
              <Text
                fontSize={{ base: "lg", md: "xl" }}
                maxW="3xl"
                mx="auto"
                mb={10}
                opacity={0.95}
              >
                Join our community of food enthusiasts and explore thousands of
                delicious recipes from around the world. Cook, share, and
                inspire!
              </Text>
            </SlideFade>

            <SlideFade direction="bottom" in={true} delay={0.6}>
              <HStack spacing={6} justify="center" flexWrap="wrap">
                <Button
                  as={RouterLink}
                  to="/recipes"
                  bg="white"
                  color="blue.500"
                  size="lg"
                  px={8}
                  py={6}
                  fontWeight="bold"
                  leftIcon={<FaSearch />}
                  _hover={{
                    bg: "whiteAlpha.90",
                    transform: "translateY(-2px)",
                    shadow: "xl",
                  }}
                  transition="all 0.3s ease"
                  shadow="lg"
                >
                  Browse Recipes
                </Button>
                <Button
                  as={RouterLink}
                  to="/recipes/add"
                  colorScheme="white"
                  variant="outline"
                  size="lg"
                  px={8}
                  py={6}
                  fontWeight="bold"
                  leftIcon={<FaPlus />}
                  _hover={{
                    bg: "whiteAlpha.200",
                    transform: "translateY(-2px)",
                  }}
                  transition="all 0.3s ease"
                  borderWidth={2}
                >
                  Add Recipe
                </Button>
              </HStack>
            </SlideFade>
          </Container>
        </Box>
      </Fade>

      {/* Features Section */}
      <Container maxW="container.xl" py={20} px={4}>
        <Fade in={true} delay={0.8}>
          <VStack spacing={16}>
            <VStack textAlign="center" spacing={6}>
              <Text
                color="blue.500"
                fontWeight="extrabold"
                fontSize="sm"
                letterSpacing="wider"
                textTransform="uppercase"
              >
                Why Choose Us
              </Text>
              <Heading
                as="h2"
                size={{ base: "2xl", md: "3xl" }}
                fontWeight="extrabold"
                color={headingColor}
              >
                What Makes Us Different
              </Heading>
              <Text maxW="2xl" color={textColor} fontSize="lg">
                TasteMakers is more than just a recipe site. We're a community
                of food lovers sharing our passion for cooking.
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
        </Fade>
      </Container>

      {/* Recipe Categories */}
      <Fade in={true} delay={0.9}>
        <RecipeCategories />
      </Fade>

      {/* Featured Recipes */}
      <Box bg={useColorModeValue("gray.50", "gray.800")} py={20} px={4}>
        <Container maxW="container.xl">
          <Fade in={true} delay={1}>
            <VStack spacing={16}>
              <VStack textAlign="center" spacing={6}>
                <Text
                  color="blue.500"
                  fontWeight="extrabold"
                  fontSize="sm"
                  letterSpacing="wider"
                  textTransform="uppercase"
                >
                  Recipes
                </Text>
                <Heading
                  as="h2"
                  size={{ base: "2xl", md: "3xl" }}
                  fontWeight="extrabold"
                  color={headingColor}
                >
                  Featured Recipes
                </Heading>
                <Text maxW="2xl" color={textColor} fontSize="lg">
                  Check out some of our most popular recipes shared by our
                  community.
                </Text>
              </VStack>

              {loading ? (
                <Box textAlign="center" py={16}>
                  <Spinner size="xl" color="blue.500" thickness="4px" />
                  <Text mt={6} fontSize="lg" color={textColor}>
                    Loading featured recipes...
                  </Text>
                </Box>
              ) : error ? (
                <Box textAlign="center" py={16}>
                  <Text color="red.500" fontSize="lg" mb={4}>
                    {error}
                  </Text>
                  <Button
                    colorScheme="blue"
                    size="lg"
                    onClick={() => window.location.reload()}
                    _hover={{ transform: "translateY(-2px)" }}
                    transition="all 0.3s ease"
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
                  {featuredRecipes.slice(0, 6).map((recipe, index) => (
                    <ScaleFade
                      key={recipe.id || recipe._id}
                      in={true}
                      delay={1.2 + index * 0.1}
                    >
                      <RecipeCard recipe={recipe} />
                    </ScaleFade>
                  ))}
                </SimpleGrid>
              ) : (
                <Box textAlign="center" py={16}>
                  <Text fontSize="lg" color={textColor} mb={6}>
                    No recipes found. Be the first to add one!
                  </Text>
                  <Button
                    as={RouterLink}
                    to="/recipes/add"
                    colorScheme="blue"
                    size="lg"
                    _hover={{ transform: "translateY(-2px)" }}
                    transition="all 0.3s ease"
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
                px={8}
                py={6}
                _hover={{
                  transform: "translateY(-2px)",
                  shadow: "lg",
                }}
                transition="all 0.3s ease"
                borderWidth={2}
              >
                View All Recipes
              </Button>
            </VStack>
          </Fade>
        </Container>
      </Box>

      {/* Call to Action */}
      <Fade in={true} delay={1.4}>
        <Box bgGradient={bgGradient} color="white" py={24} px={4}>
          <Container maxW="container.xl" textAlign="center">
            <SlideFade direction="bottom" in={true} delay={1.5}>
              <Heading
                as="h2"
                size={{ base: "2xl", md: "4xl" }}
                fontWeight="extrabold"
                mb={6}
                lineHeight="1.2"
              >
                Ready to share your own recipes?
              </Heading>
              <Text
                fontSize={{ base: "lg", md: "xl" }}
                mb={10}
                maxW="2xl"
                mx="auto"
                opacity={0.95}
              >
                Join our community of food lovers and share your culinary
                creations with the world. Start your cooking journey today!
              </Text>
              <Button
                as={RouterLink}
                to="/register"
                bg="white"
                color="blue.500"
                size="lg"
                px={10}
                py={7}
                fontWeight="bold"
                _hover={{
                  bg: "whiteAlpha.90",
                  transform: "translateY(-2px)",
                  shadow: "xl",
                }}
                transition="all 0.3s ease"
                shadow="lg"
              >
                Get Started
              </Button>
            </SlideFade>
          </Container>
        </Box>
      </Fade>
    </Box>
  );
}
