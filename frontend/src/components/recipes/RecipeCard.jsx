// src/components/recipes/RecipeCard.jsx
import {
  Box,
  Heading,
  Text,
  Image,
  Badge,
  Flex,
  Icon,
  HStack,
  Tooltip,
} from "@chakra-ui/react";
import { Link as RouterLink } from "react-router-dom";
import {
  FaClock,
  FaUser,
  FaHeart,
  FaRegHeart,
  FaUtensils,
} from "react-icons/fa";
import { useState } from "react";
import { getRecipeImageUrl } from "../../services/api";

export default function RecipeCard({ recipe }) {
  const [isHovered, setIsHovered] = useState(false);
  const [isFavorite, setIsFavorite] = useState(false);

  const totalTime = (recipe.prep_time || 0) + (recipe.cook_time || 0);

  const handleFavorite = (e) => {
    e.preventDefault();
    e.stopPropagation();
    setIsFavorite(!isFavorite);
    // TODO: Add to favorites API call
  };

  return (
    <Box
      as={RouterLink}
      to={`/recipes/${recipe.id}`}
      borderWidth="1px"
      borderRadius="lg"
      overflow="hidden"
      bg="white"
      _hover={{ shadow: "lg", transform: "translateY(-4px)" }}
      transition="all 0.2s"
      position="relative"
      onMouseEnter={() => setIsHovered(true)}
      onMouseLeave={() => setIsHovered(false)}
    >
      {/* Favorite Button */}
      <Box
        position="absolute"
        top={2}
        right={2}
        zIndex={1}
        onClick={handleFavorite}
        _hover={{ transform: "scale(1.1)" }}
        transition="transform 0.2s"
      >
        <Icon
          as={isFavorite ? FaHeart : FaRegHeart}
          color={isFavorite ? "red.500" : "white"}
          filter={
            isHovered || isFavorite
              ? "none"
              : "drop-shadow(0 0 2px rgba(0,0,0,0.5))"
          }
          boxSize={6}
          _hover={{ color: "red.500" }}
        />
      </Box>

      {/* Recipe Image */}
      <Box position="relative" h="200px" overflow="hidden">
        <Image
          src={
            getRecipeImageUrl(recipe.image_url) ||
            "https://via.placeholder.com/400x200?text=No+Image"
          }
          alt={recipe.title}
          w="100%"
          h="100%"
          objectFit="cover"
          transition="transform 0.3s"
          _hover={{ transform: "scale(1.05)" }}
        />

        {/* Badges */}
        <HStack position="absolute" bottom={2} left={2} spacing={2}>
          {recipe.cuisine && (
            <Badge colorScheme="blue" px={2} py={1} borderRadius="full">
              {recipe.cuisine}
            </Badge>
          )}
          {recipe.dietary_restrictions?.map((diet) => (
            <Badge
              key={diet}
              colorScheme="green"
              px={2}
              py={1}
              borderRadius="full"
            >
              {diet}
            </Badge>
          ))}
        </HStack>
      </Box>

      {/* Recipe Info */}
      <Box p={4}>
        <Flex justifyContent="space-between" alignItems="flex-start" mb={2}>
          <Heading size="md" noOfLines={1} flex={1} mr={2}>
            {recipe.title}
          </Heading>
          <Tooltip label={`${totalTime} minutes total`}>
            <HStack spacing={1} color="gray.500">
              <Icon as={FaClock} />
              <Text fontSize="sm">{totalTime}m</Text>
            </HStack>
          </Tooltip>
        </Flex>

        <Text color="gray.600" noOfLines={2} mb={3} fontSize="sm">
          {recipe.description}
        </Text>

        <Flex
          justify="space-between"
          align="center"
          color="gray.500"
          fontSize="sm"
        >
          <HStack spacing={2}>
            <HStack spacing={1}>
              <Icon as={FaUser} />
              <Text>{recipe.author || "Anonymous"}</Text>
            </HStack>
            {recipe.servings && (
              <HStack spacing={1}>
                <Icon as={FaUtensils} />
                <Text>{recipe.servings} servings</Text>
              </HStack>
            )}
          </HStack>

          {recipe.rating !== undefined && (
            <HStack spacing={1}>
              <Icon as={FaStar} color="yellow.400" />
              <Text>{recipe.rating.toFixed(1)}</Text>
              <Text color="gray.400">({recipe.review_count || 0})</Text>
            </HStack>
          )}
        </Flex>
      </Box>
    </Box>
  );
}
