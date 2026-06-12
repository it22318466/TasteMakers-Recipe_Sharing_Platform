// src/pages/AddRecipePage.jsx
import { useState } from "react";
import {
  Box,
  Button,
  FormControl,
  FormLabel,
  Input,
  Textarea,
  Heading,
  NumberInput,
  NumberInputField,
  NumberInputStepper,
  NumberIncrementStepper,
  NumberDecrementStepper,
  useToast,
} from "@chakra-ui/react";
import { useNavigate } from "react-router-dom";
import api from "../services/api";

export default function AddRecipePage() {
  const [formData, setFormData] = useState({
    title: "",
    description: "",
    ingredients: "",
    instructions: "",
    prep_time: 0,
    cook_time: 0,
    servings: 1,
  });
  const [loading, setLoading] = useState(false);
  const toast = useToast();
  const navigate = useNavigate();

  const handleChange = (e) => {
    const { name, value } = e.target;
    setFormData({
      ...formData,
      [name]: value,
    });
  };

  const handleNumberChange = (name, value) => {
    setFormData({
      ...formData,
      [name]: parseInt(value) || 0,
    });
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    setLoading(true);
    try {
      // Format ingredients as an array
      const recipeData = {
        ...formData,
        ingredients: formData.ingredients
          .split("\n")
          .filter((i) => i.trim() !== ""),
      };

      await api.post("/recipes", recipeData);
      toast({
        title: "Recipe created",
        status: "success",
        duration: 3000,
        isClosable: true,
      });
      navigate("/");
    } catch (error) {
      toast({
        title: "Failed to create recipe",
        description: error.response?.data?.message || "Something went wrong",
        status: "error",
        duration: 3000,
        isClosable: true,
      });
    } finally {
      setLoading(false);
    }
  };

  return (
    <Box
      maxW="2xl"
      mx="auto"
      p={6}
      bg="white"
      borderRadius="md"
      boxShadow="md"
      mt={6}
    >
      <Heading as="h1" size="xl" mb={6}>
        Add New Recipe
      </Heading>
      <form onSubmit={handleSubmit}>
        <FormControl id="title" mb={4} isRequired>
          <FormLabel>Title</FormLabel>
          <Input
            name="title"
            value={formData.title}
            onChange={handleChange}
            placeholder="Recipe title"
          />
        </FormControl>

        <FormControl id="description" mb={4}>
          <FormLabel>Description</FormLabel>
          <Textarea
            name="description"
            value={formData.description}
            onChange={handleChange}
            placeholder="Brief description of the recipe"
            rows={2}
          />
        </FormControl>

        <FormControl id="ingredients" mb={4} isRequired>
          <FormLabel>Ingredients (one per line)</FormLabel>
          <Textarea
            name="ingredients"
            value={formData.ingredients}
            onChange={handleChange}
            placeholder="Enter ingredients, one per line"
            rows={6}
          />
        </FormControl>

        <FormControl id="instructions" mb={4} isRequired>
          <FormLabel>Instructions</FormLabel>
          <Textarea
            name="instructions"
            value={formData.instructions}
            onChange={handleChange}
            placeholder="Step by step instructions"
            rows={6}
          />
        </FormControl>

        <FormControl id="prep_time" mb={4}>
          <FormLabel>Prep Time (minutes)</FormLabel>
          <NumberInput
            min={0}
            value={formData.prep_time}
            onChange={(value) => handleNumberChange("prep_time", value)}
          >
            <NumberInputField />
            <NumberInputStepper>
              <NumberIncrementStepper />
              <NumberDecrementStepper />
            </NumberInputStepper>
          </NumberInput>
        </FormControl>

        <FormControl id="cook_time" mb={4}>
          <FormLabel>Cook Time (minutes)</FormLabel>
          <NumberInput
            min={0}
            value={formData.cook_time}
            onChange={(value) => handleNumberChange("cook_time", value)}
          >
            <NumberInputField />
            <NumberInputStepper>
              <NumberIncrementStepper />
              <NumberDecrementStepper />
            </NumberInputStepper>
          </NumberInput>
        </FormControl>

        <FormControl id="servings" mb={6}>
          <FormLabel>Servings</FormLabel>
          <NumberInput
            min={1}
            value={formData.servings}
            onChange={(value) => handleNumberChange("servings", value)}
          >
            <NumberInputField />
            <NumberInputStepper>
              <NumberIncrementStepper />
              <NumberDecrementStepper />
            </NumberInputStepper>
          </NumberInput>
        </FormControl>

        <Button
          type="submit"
          colorScheme="blue"
          size="lg"
          width="100%"
          isLoading={loading}
          loadingText="Saving..."
        >
          Save Recipe
        </Button>
      </form>
    </Box>
  );
}
