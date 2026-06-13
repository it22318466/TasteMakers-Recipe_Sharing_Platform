// frontend/src/components/recipes/RecipeCategories.jsx
import {
  Box,
  Heading,
  Text,
  SimpleGrid,
  VStack,
  HStack,
  Icon,
  Flex,
  Badge,
  useColorModeValue,
  Wrap,
} from "@chakra-ui/react";
import { Link as RouterLink } from "react-router-dom";
import {
  FaPizzaSlice,
  FaHamburger,
  FaFish,
  FaLeaf,
  FaIceCream,
  FaCoffee,
  FaBreadSlice,
  FaDrumstickBite,
  FaCarrot,
  FaEgg,
} from "react-icons/fa";

const categories = [
  {
    id: "italian",
    name: "Italian",
    icon: FaPizzaSlice,
    color: "red",
    count: 245,
  },
  {
    id: "american",
    name: "American",
    icon: FaHamburger,
    color: "blue",
    count: 189,
  },
  { id: "seafood", name: "Seafood", icon: FaFish, color: "cyan", count: 156 },
  {
    id: "vegetarian",
    name: "Vegetarian",
    icon: FaLeaf,
    color: "green",
    count: 312,
  },
  {
    id: "desserts",
    name: "Desserts",
    icon: FaIceCream,
    color: "pink",
    count: 198,
  },
  {
    id: "beverages",
    name: "Beverages",
    icon: FaCoffee,
    color: "amber",
    count: 87,
  },
  {
    id: "breakfast",
    name: "Breakfast",
    icon: FaBreadSlice,
    color: "orange",
    count: 134,
  },
  {
    id: "chicken",
    name: "Chicken",
    icon: FaDrumstickBite,
    color: "purple",
    count: 178,
  },
  { id: "healthy", name: "Healthy", icon: FaCarrot, color: "teal", count: 203 },
  { id: "eggs", name: "Eggs", icon: FaEgg, color: "yellow", count: 92 },
];

const popularTags = [
  "Quick",
  "Easy",
  "Healthy",
  "Family-Friendly",
  "Budget-Friendly",
  "Spicy",
  "Sweet",
  "Savory",
  "Comfort Food",
  "Gourmet",
  "Low-Carb",
  "High-Protein",
  "Gluten-Free",
  "Dairy-Free",
  "Vegan",
];

const CategoryCard = ({ category }) => {
  const bgColor = useColorModeValue("white", "gray.700");
  const hoverBg = useColorModeValue("gray.50", "gray.600");
  const colorSchemes = {
    red: "red",
    blue: "blue",
    cyan: "cyan",
    green: "green",
    pink: "pink",
    amber: "amber",
    orange: "orange",
    purple: "purple",
    teal: "teal",
    yellow: "yellow",
  };

  return (
    <Box
      as={RouterLink}
      to={`/recipes?category=${category.id}`}
      bg={bgColor}
      p={6}
      borderRadius="xl"
      borderWidth="1px"
      borderColor={useColorModeValue("gray.200", "gray.600")}
      _hover={{
        bg: hoverBg,
        transform: "translateY(-4px)",
        shadow: "lg",
        borderColor: `${colorSchemes[category.color]}.500`,
      }}
      transition="all 0.3s ease"
      cursor="pointer"
      position="relative"
      overflow="hidden"
    >
      <VStack spacing={4} align="start">
        <Flex
          w={16}
          h={16}
          align="center"
          justify="center"
          rounded="xl"
          bg={`${colorSchemes[category.color]}.100`}
          color={`${colorSchemes[category.color]}.500`}
          _groupHover={{
            bg: `${colorSchemes[category.color]}.200`,
          }}
          transition="all 0.3s ease"
        >
          <Icon as={category.icon} w={8} h={8} />
        </Flex>

        <VStack align="start" spacing={1}>
          <Heading size="md" fontWeight="semibold">
            {category.name}
          </Heading>
          <Text fontSize="sm" color="gray.500">
            {category.count} recipes
          </Text>
        </VStack>
      </VStack>

      <Box
        position="absolute"
        top={0}
        right={0}
        w={20}
        h={20}
        bg={`${colorSchemes[category.color]}.50`}
        rounded="full"
        transform="translate(30%, -30%)"
        opacity={0.5}
      />
    </Box>
  );
};

const TagBadge = ({ tag }) => {
  const bgColor = useColorModeValue("blue.50", "blue.900");
  const textColor = useColorModeValue("blue.600", "blue.300");

  return (
    <Badge
      as={RouterLink}
      to={`/recipes?tag=${tag.toLowerCase().replace(" ", "-")}`}
      bg={bgColor}
      color={textColor}
      px={4}
      py={2}
      borderRadius="full"
      fontSize="sm"
      fontWeight="medium"
      _hover={{
        bg: "blue.100",
        transform: "scale(1.05)",
      }}
      transition="all 0.2s ease"
      cursor="pointer"
    >
      {tag}
    </Badge>
  );
};

export default function RecipeCategories() {
  const headingColor = useColorModeValue("gray.800", "white");
  const textColor = useColorModeValue("gray.600", "gray.400");

  return (
    <Box py={16} px={4}>
      <VStack spacing={16} maxW="container.xl" mx="auto">
        {/* Categories Section */}
        <VStack spacing={8} align="stretch">
          <VStack textAlign="center" spacing={4}>
            <Text
              color="blue.500"
              fontWeight="extrabold"
              fontSize="sm"
              letterSpacing="wider"
              textTransform="uppercase"
            >
              Browse by Category
            </Text>
            <Heading
              as="h2"
              size={{ base: "2xl", md: "3xl" }}
              fontWeight="extrabold"
              color={headingColor}
            >
              Recipe Categories
            </Heading>
            <Text maxW="2xl" color={textColor} fontSize="lg">
              Explore recipes organized by cuisine type and dietary preferences
            </Text>
          </VStack>

          <SimpleGrid columns={{ base: 2, md: 3, lg: 5 }} spacing={6}>
            {categories.map((category) => (
              <CategoryCard key={category.id} category={category} />
            ))}
          </SimpleGrid>
        </VStack>

        {/* Popular Tags Section */}
        <VStack spacing={8} align="stretch">
          <VStack textAlign="center" spacing={4}>
            <Text
              color="blue.500"
              fontWeight="extrabold"
              fontSize="sm"
              letterSpacing="wider"
              textTransform="uppercase"
            >
              Popular Tags
            </Text>
            <Heading
              as="h2"
              size={{ base: "2xl", md: "3xl" }}
              fontWeight="extrabold"
              color={headingColor}
            >
              Search by Tags
            </Heading>
            <Text maxW="2xl" color={textColor} fontSize="lg">
              Find recipes based on cooking style, difficulty, and dietary needs
            </Text>
          </VStack>

          <Wrap justify="center" spacing={3}>
            {popularTags.map((tag) => (
              <TagBadge key={tag} tag={tag} />
            ))}
          </Wrap>
        </VStack>
      </VStack>
    </Box>
  );
}
