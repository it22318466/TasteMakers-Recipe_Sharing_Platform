// src/pages/RecipeDetailPage.jsx
import { useEffect, useState } from "react";
import { useParams, useNavigate, Link } from "react-router-dom";
import { ArrowBackIcon } from "@chakra-ui/icons";
import { recipesApi, getRecipeImageUrl } from "../services/api";
import { useAuth } from "../context/AuthContext";
import {
  Box,
  Heading,
  Text,
  Image,
  Badge,
  Flex,
  Divider,
  List,
  ListItem,
  ListIcon,
  Container,
  Spinner,
  Button,
  useToast,
  IconButton,
  HStack,
  VStack,
  Tabs,
  TabList,
  TabPanels,
  Tab,
  TabPanel,
  Wrap,
  WrapItem,
  Tooltip,
  useColorModeValue,
  SimpleGrid,
  useBreakpointValue,
  AspectRatio,
  Tag,
  TagLabel,
  TagLeftIcon,
} from "@chakra-ui/react";
import {
  TimeIcon,
  CheckIcon,
  StarIcon,
  AddIcon,
  MinusIcon,
} from "@chakra-ui/icons";
import {
  FaRegBookmark,
  FaBookmark,
  FaShare,
  FaRegClock,
  FaUtensils,
  FaRegUser,
} from "react-icons/fa";
import {
  MdLocalDining,
  MdTimer,
  MdOutlineRestaurant,
  MdOutlineAccessTime,
} from "react-icons/md";
import { GiCookingPot, GiMeal } from "react-icons/gi";
import api from "../services/api";
import StarRating from "../components/StarRating";

const RecipeDetailPage = () => {
  const { id } = useParams();
  const navigate = useNavigate();
  const toast = useToast();
  const { user } = useAuth();
  const [recipe, setRecipe] = useState(null);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState(null);
  const [isFavorite, setIsFavorite] = useState(false);
  const [servings, setServings] = useState(1);
  const [activeTab, setActiveTab] = useState(0);

  // Theme and responsive values
  const bgColor = useColorModeValue("white", "gray.800");
  const cardBg = useColorModeValue("gray.50", "gray.700");
  const isMobile = useBreakpointValue({ base: true, md: false });
  const tabSize = useBreakpointValue({ base: "sm", md: "md" });

  // Calculate nutrition per serving
  const calculateNutrition = (value) => {
    return Math.round((value / (recipe?.servings || 1)) * servings) || 0;
  };

  // Handle serving size changes
  const adjustServings = (increment) => {
    setServings((prev) => Math.max(1, increment ? prev + 1 : prev - 1));
  };

  // Fetch recipe data
  useEffect(() => {
    const fetchRecipe = async () => {
      if (!id) {
        setError("Recipe ID is missing");
        setLoading(false);
        toast({
          title: "Error",
          description: "No recipe ID provided. Please select a valid recipe.",
          status: "error",
          duration: 5000,
          isClosable: true,
        });
        navigate("/recipes");
        return;
      }

      try {
        setLoading(true);
        const response = await recipesApi.getById(id);

        if (!response || !response.data || !response.data.data) {
          throw new Error("No recipe data received");
        }

        const recipeData = response.data.data;
        setRecipe(recipeData);
        setServings(recipeData.servings || 1);
        // Check if recipe is in favorites (you'll need to implement this endpoint)
        // const favResponse = await api.get(`/favorites/check/${id}`);
        // setIsFavorite(favResponse.data.isFavorite);
      } catch (err) {
        setError("Failed to fetch recipe");
        console.error(err);
        toast({
          title: "Error",
          description:
            "Failed to load recipe. The recipe may not exist or there was an error.",
          status: "error",
          duration: 5000,
          isClosable: true,
        });
        // Redirect to home page if recipe not found
        navigate("/");
      } finally {
        setLoading(false);
      }
    };

    if (id) {
      fetchRecipe();
    }
  }, [id, toast, navigate]);

  // Handle favorite toggle
  const toggleFavorite = async () => {
    try {
      // if (isFavorite) {
      //   await api.delete(`/favorites/${id}`);
      // } else {
      //   await api.post('/favorites', { recipeId: id });
      // }
      setIsFavorite(!isFavorite);
      toast({
        title: isFavorite ? "Removed from favorites" : "Added to favorites",
        status: "success",
        duration: 2000,
        isClosable: true,
      });
    } catch (err) {
      console.error("Error updating favorites:", err);
      toast({
        title: "Error",
        description: "Failed to update favorites. Please try again.",
        status: "error",
        duration: 3000,
        isClosable: true,
      });
    }
  };

  // Handle recipe sharing
  const handleShare = () => {
    if (navigator.share) {
      navigator
        .share({
          title: recipe?.title,
          text: `Check out this delicious recipe: ${recipe?.title}`,
          url: window.location.href,
        })
        .catch(console.error);
    } else {
      navigator.clipboard.writeText(window.location.href);
      toast({
        title: "Link copied to clipboard!",
        status: "success",
        duration: 2000,
        isClosable: true,
      });
    }
  };

  // Loading state
  if (loading) {
    return (
      <Container maxW="container.lg" py={10} centerContent>
        <Spinner size="xl" thickness="4px" speed="0.65s" color="blue.500" />
        <Text mt={4} fontSize="lg" color="gray.500">
          Loading recipe...
        </Text>
      </Container>
    );
  }

  // Error state
  if (error || !recipe) {
    return (
      <Container maxW="container.lg" py={10} textAlign="center">
        <Text color="red.500" fontSize="xl" mb={4}>
          {error || "Recipe not found"}
        </Text>
        <Button colorScheme="blue" onClick={() => navigate(-1)}>
          Go Back
        </Button>
      </Container>
    );
  }

  // Calculate total time
  const totalTime = (recipe.prep_time || 0) + (recipe.cook_time || 0);
  const difficulty = recipe.difficulty || "Medium";
  const difficultyColor =
    {
      Easy: "green",
      Medium: "orange",
      Hard: "red",
    }[difficulty] || "gray";

  // Handle recipe sharing
  const shareRecipe = () => {
    if (navigator.share) {
      navigator
        .share({
          title: recipe.title,
          text: `Check out this delicious recipe: ${recipe.title}`,
          url: window.location.href,
        })
        .catch(console.error);
    } else {
      navigator.clipboard.writeText(window.location.href);
      toast({
        title: "Link copied to clipboard!",
        status: "success",
        duration: 2000,
      });
    }
  };

  if (loading) {
    return (
      <Box textAlign="center" py={20}>
        <Spinner size="xl" thickness="3px" speed="0.65s" color="blue.500" />
        <Text mt={4} color="gray.600">
          Loading recipe...
        </Text>
        <Text fontSize="sm" color="gray.500" mt={2}>
          {id ? `Loading recipe ID: ${id}` : "No recipe selected"}
        </Text>
      </Box>
    );
  }

  if (error || !recipe) {
    return (
      <Box textAlign="center" py={20} px={4}>
        <Text color="red.500" fontSize="xl" mb={4}>
          {error || "Recipe not found"}
        </Text>
        <Text mb={6} color="gray.600">
          {id
            ? `The recipe with ID ${id} doesn't exist or may have been removed.`
            : "No recipe ID provided."}
        </Text>
        <ButtonGroup spacing={4}>
          <Button
            colorScheme="blue"
            onClick={() => navigate("/recipes")}
            leftIcon={<ArrowBackIcon />}
          >
            Browse All Recipes
          </Button>
          <Button variant="outline" onClick={() => navigate("/")}>
            Back to Home
          </Button>
        </ButtonGroup>
      </Box>
    );
  }

  return (
    <Container maxW="6xl" py={8} px={{ base: 4, md: 6 }}>
      {/* Back Button */}
      <Button
        leftIcon={
          <Box as="span" fontSize="lg">
            ←
          </Box>
        }
        variant="ghost"
        mb={4}
        onClick={() => navigate(-1)}
      >
        Back to {window.history.state?.idx > 0 ? "Previous" : "Recipes"}
      </Button>

      <Box bg={bgColor} borderRadius="2xl" overflow="hidden" boxShadow="xl">
        {/* Recipe Header */}
        <Box position="relative">
          <Image
            src={
              getRecipeImageUrl(recipe.image_url) ||
              "https://via.placeholder.com/1200x600?text=No+Image"
            }
            alt={recipe.title}
            w="100%"
            h={{ base: "300px", md: "500px" }}
            objectFit="cover"
            objectPosition="center"
          />

          {/* Image Overlay */}
          <Box
            position="absolute"
            bottom={0}
            left={0}
            right={0}
            bgGradient="linear(to-t, rgba(0,0,0,0.7) 0%, rgba(0,0,0,0) 100%)"
            p={8}
            pt={16}
          >
            <Container maxW="4xl">
              <Flex
                flexWrap="wrap"
                alignItems="flex-end"
                justifyContent="space-between"
              >
                <Box flex="1" minW={{ base: "100%", md: "70%" }}>
                  <Wrap spacing={2} mb={3}>
                    {recipe.cuisine && (
                      <Badge
                        colorScheme="blue"
                        px={3}
                        py={1}
                        fontSize="sm"
                        borderRadius="full"
                      >
                        {recipe.cuisine}
                      </Badge>
                    )}
                    {recipe.dietary_restrictions?.map((diet) => (
                      <Badge
                        key={diet}
                        colorScheme="green"
                        px={3}
                        py={1}
                        fontSize="sm"
                        borderRadius="full"
                      >
                        {diet}
                      </Badge>
                    ))}
                    <Badge
                      colorScheme={difficultyColor}
                      px={3}
                      py={1}
                      fontSize="sm"
                      borderRadius="full"
                    >
                      {difficulty}
                    </Badge>
                  </Wrap>

                  <Heading
                    as="h1"
                    size="2xl"
                    color="white"
                    mb={2}
                    lineHeight="1.2"
                  >
                    {recipe.title}
                  </Heading>

                  <Text
                    color="whiteAlpha.900"
                    fontSize="lg"
                    mb={4}
                    noOfLines={2}
                  >
                    {recipe.description}
                  </Text>

                  <Flex flexWrap="wrap" gap={4} color="whiteAlpha.800" mb={2}>
                    <HStack spacing={1}>
                      <FaRegUser />
                      <Text>By {recipe.author || "Anonymous"}</Text>
                    </HStack>
                    <HStack spacing={1}>
                      <FaRegClock />
                      <Text>{totalTime} min total</Text>
                    </HStack>
                    <HStack spacing={1}>
                      <FaUtensils />
                      <Text>{recipe.servings} servings</Text>
                    </HStack>
                    {recipe.rating !== undefined && (
                      <HStack spacing={1}>
                        <StarIcon color="yellow.400" />
                        <Text>{recipe.rating?.toFixed(1) || "N/A"}</Text>
                        <Text opacity={0.8}>
                          ({recipe.review_count || 0} reviews)
                        </Text>
                      </HStack>
                    )}
                  </Flex>
                </Box>

                <HStack mt={4} spacing={3}>
                  <Tooltip
                    label={
                      isFavorite ? "Remove from favorites" : "Add to favorites"
                    }
                  >
                    <IconButton
                      aria-label={
                        isFavorite
                          ? "Remove from favorites"
                          : "Add to favorites"
                      }
                      icon={isFavorite ? <FaBookmark /> : <FaRegBookmark />}
                      onClick={handleFavorite}
                      size="lg"
                      colorScheme={isFavorite ? "yellow" : "gray"}
                      variant="solid"
                      isRound
                    />
                  </Tooltip>

                  <Tooltip label="Share recipe">
                    <IconButton
                      aria-label="Share recipe"
                      icon={<FaShare />}
                      onClick={shareRecipe}
                      size="lg"
                      colorScheme="blue"
                      variant="solid"
                      isRound
                    />
                  </Tooltip>
                </HStack>
              </Flex>
            </Container>
          </Box>
        </Box>

        {/* Recipe Content */}
        <Box p={{ base: 4, md: 8 }}>
          {/* Serving Size Adjuster */}
          <Flex
            justify="space-between"
            align="center"
            mb={8}
            p={4}
            bg={useColorModeValue("gray.50", "gray.700")}
            borderRadius="lg"
          >
            <Text fontWeight="medium">Servings:</Text>
            <HStack spacing={3}>
              <IconButton
                icon={<MinusIcon />}
                onClick={() => adjustServings(false)}
                size="sm"
                isRound
                aria-label="Decrease servings"
              />
              <Text fontWeight="bold" minW="30px" textAlign="center">
                {servings}
              </Text>
              <IconButton
                icon={<AddIcon />}
                onClick={() => adjustServings(true)}
                size="sm"
                isRound
                aria-label="Increase servings"
              />
            </HStack>
          </Flex>

          {/* Tabs for different sections */}
          <Tabs
            isFitted
            variant="enclosed"
            colorScheme="blue"
            index={activeTab}
            onChange={setActiveTab}
          >
            <TabList mb={6}>
              <Tab _selected={{ color: "white", bg: "blue.500" }}>
                Ingredients
              </Tab>
              <Tab _selected={{ color: "white", bg: "blue.500" }}>
                Instructions
              </Tab>
              <Tab _selected={{ color: "white", bg: "blue.500" }}>
                Nutrition
              </Tab>
            </TabList>

            <TabPanels>
              {/* Ingredients Tab */}
              <TabPanel px={0}>
                <VStack align="stretch" spacing={4}>
                  {recipe.ingredients?.map((ingredient, index) => (
                    <Flex
                      key={index}
                      align="center"
                      p={3}
                      bg={useColorModeValue("gray.50", "gray.700")}
                      borderRadius="md"
                    >
                      <CheckIcon color="green.500" mr={3} boxSize={4} />
                      <Text>
                        {ingredient.amount * servings} {ingredient.unit}{" "}
                        {ingredient.name}
                      </Text>
                    </Flex>
                  ))}
                </VStack>
              </TabPanel>

              {/* Instructions Tab */}
              <TabPanel px={0}>
                <VStack align="stretch" spacing={6}>
                  {recipe.instructions?.map((step, index) => (
                    <Box
                      key={index}
                      p={4}
                      bg={useColorModeValue("gray.50", "gray.700")}
                      borderRadius="md"
                    >
                      <Flex align="center" mb={2}>
                        <Box
                          bg="blue.500"
                          color="white"
                          borderRadius="full"
                          w={6}
                          h={6}
                          display="flex"
                          alignItems="center"
                          justifyContent="center"
                          mr={3}
                          flexShrink={0}
                        >
                          {index + 1}
                        </Box>
                        <Text fontWeight="bold" fontSize="lg">
                          Step {index + 1}
                        </Text>
                      </Flex>
                      <Text pl={9}>{step}</Text>
                      {recipe.instruction_images?.[index] && (
                        <Image
                          src={recipe.instruction_images[index]}
                          alt={`Step ${index + 1}`}
                          mt={3}
                          borderRadius="md"
                          maxH="300px"
                          objectFit="cover"
                        />
                      )}
                    </Box>
                  ))}
                </VStack>
              </TabPanel>

              {/* Nutrition Tab */}
              <TabPanel px={0}>
                <Box
                  p={6}
                  bg={useColorModeValue("gray.50", "gray.700")}
                  borderRadius="md"
                >
                  <Text fontWeight="bold" mb={4} fontSize="lg">
                    Nutrition Information (per {servings} serving
                    {servings > 1 ? "s" : ""})
                  </Text>
                  <SimpleGrid columns={{ base: 2, sm: 3, md: 4 }} spacing={4}>
                    <Box
                      textAlign="center"
                      p={3}
                      bg="white"
                      borderRadius="md"
                      boxShadow="sm"
                    >
                      <Text fontWeight="bold" fontSize="xl" color="blue.600">
                        {calculateNutrition(recipe.nutrition?.calories || 0)}
                      </Text>
                      <Text fontSize="sm" color="gray.500">
                        Calories
                      </Text>
                    </Box>
                    <Box
                      textAlign="center"
                      p={3}
                      bg="white"
                      borderRadius="md"
                      boxShadow="sm"
                    >
                      <Text fontWeight="bold" fontSize="xl" color="blue.600">
                        {calculateNutrition(recipe.nutrition?.protein || 0)}g
                      </Text>
                      <Text fontSize="sm" color="gray.500">
                        Protein
                      </Text>
                    </Box>
                    <Box
                      textAlign="center"
                      p={3}
                      bg="white"
                      borderRadius="md"
                      boxShadow="sm"
                    >
                      <Text fontWeight="bold" fontSize="xl" color="blue.600">
                        {calculateNutrition(recipe.nutrition?.carbs || 0)}g
                      </Text>
                      <Text fontSize="sm" color="gray.500">
                        Carbs
                      </Text>
                    </Box>
                    <Box
                      textAlign="center"
                      p={3}
                      bg="white"
                      borderRadius="md"
                      boxShadow="sm"
                    >
                      <Text fontWeight="bold" fontSize="xl" color="blue.600">
                        {calculateNutrition(recipe.nutrition?.fat || 0)}g
                      </Text>
                      <Text fontSize="sm" color="gray.500">
                        Fat
                      </Text>
                    </Box>
                  </SimpleGrid>
                </Box>
              </TabPanel>
            </TabPanels>
          </Tabs>

          {/* Cooking Time Details */}
          <Box
            mt={8}
            p={6}
            bg={useColorModeValue("blue.50", "blue.900")}
            borderRadius="lg"
          >
            <Heading
              size="md"
              mb={4}
              color="blue.700"
              _dark={{ color: "blue.200" }}
            >
              <MdTimer style={{ display: "inline", marginRight: "8px" }} />
              Cooking Times
            </Heading>
            <SimpleGrid columns={{ base: 1, sm: 2, md: 3 }} spacing={4}>
              <Box>
                <Text
                  fontWeight="medium"
                  color="gray.600"
                  _dark={{ color: "gray.300" }}
                >
                  Prep Time
                </Text>
                <Text fontSize="xl" fontWeight="bold">
                  {recipe.prep_time} minutes
                </Text>
              </Box>
              <Box>
                <Text
                  fontWeight="medium"
                  color="gray.600"
                  _dark={{ color: "gray.300" }}
                >
                  Cook Time
                </Text>
                <Text fontSize="xl" fontWeight="bold">
                  {recipe.cook_time} minutes
                </Text>
              </Box>
              <Box>
                <Text
                  fontWeight="medium"
                  color="gray.600"
                  _dark={{ color: "gray.300" }}
                >
                  Total Time
                </Text>
                <Text fontSize="xl" fontWeight="bold">
                  {totalTime} minutes
                </Text>
              </Box>
            </SimpleGrid>
          </Box>

          {/* Tags and Categories */}
          {recipe.tags?.length > 0 && (
            <Box mt={8}>
              <Heading
                size="md"
                mb={4}
                color="gray.700"
                _dark={{ color: "gray.200" }}
              >
                <MdLocalDining
                  style={{ display: "inline", marginRight: "8px" }}
                />
                Recipe Tags
              </Heading>
              <Wrap spacing={2}>
                {recipe.tags.map((tag, index) => (
                  <WrapItem key={index}>
                    <Badge
                      colorScheme="purple"
                      px={3}
                      py={1}
                      borderRadius="full"
                    >
                      {tag}
                    </Badge>
                  </WrapItem>
                ))}
              </Wrap>
            </Box>
          )}

          {/* User Actions */}
          <Flex justify="center" mt={12} gap={4} flexWrap="wrap">
            {user && (user.role === "admin" || recipe?.user_id === user.id) && (
              <Button
                leftIcon={<ArrowBackIcon />}
                colorScheme="teal"
                variant="solid"
                onClick={() => navigate(`/recipes/${id}/edit`)}
              >
                Edit Recipe
              </Button>
            )}
            <Button
              leftIcon={<FaRegBookmark />}
              colorScheme="yellow"
              variant="outline"
              onClick={handleFavorite}
            >
              {isFavorite ? "Saved" : "Save Recipe"}
            </Button>
            <Button
              leftIcon={<FaShare />}
              colorScheme="blue"
              variant="outline"
              onClick={shareRecipe}
            >
              Share
            </Button>
            <Button colorScheme="blue" onClick={() => window.print()}>
              Print Recipe
            </Button>
          </Flex>
        </Box>
      </Box>
    </Container>
  );
};

export default RecipeDetailPage;
