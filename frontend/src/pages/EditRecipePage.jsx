import { useEffect, useState } from "react";
import { useNavigate, useParams } from "react-router-dom";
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
  Spinner,
  Container,
} from "@chakra-ui/react";
import { recipesApi } from "../services/api";

export default function EditRecipePage() {
  const { id } = useParams();
  const navigate = useNavigate();
  const toast = useToast();
  const [formData, setFormData] = useState({
    title: "",
    description: "",
    ingredients: "",
    instructions: "",
    prep_time: 0,
    cook_time: 0,
    servings: 1,
  });
  const [loading, setLoading] = useState(true);
  const [saving, setSaving] = useState(false);

  useEffect(() => {
    const fetchRecipe = async () => {
      try {
        const response = await recipesApi.getById(id);
        const recipe = response.data?.data;

        if (!recipe) {
          throw new Error("Recipe not found");
        }

        setFormData({
          title: recipe.title || "",
          description: recipe.description || "",
          ingredients: recipe.ingredients || "",
          instructions: recipe.instructions || "",
          prep_time: recipe.prep_time || 0,
          cook_time: recipe.cook_time || 0,
          servings: recipe.servings || 1,
        });
      } catch (error) {
        toast({
          title: "Unable to load recipe",
          description: error.response?.data?.message || error.message,
          status: "error",
          duration: 4000,
          isClosable: true,
        });
        navigate(`/recipes/${id}`);
      } finally {
        setLoading(false);
      }
    };

    if (id) {
      fetchRecipe();
    }
  }, [id, navigate, toast]);

  const handleChange = (e) => {
    const { name, value } = e.target;
    setFormData((prev) => ({ ...prev, [name]: value }));
  };

  const handleNumberChange = (name, value) => {
    setFormData((prev) => ({
      ...prev,
      [name]: parseInt(value) || 0,
    }));
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    setSaving(true);

    try {
      const updateData = {
        ...formData,
        ingredients: formData.ingredients
          .split("\n")
          .filter((line) => line.trim() !== ""),
      };

      await recipesApi.update(id, updateData);

      toast({
        title: "Recipe updated",
        status: "success",
        duration: 3000,
        isClosable: true,
      });
      navigate(`/recipes/${id}`);
    } catch (error) {
      toast({
        title: "Failed to update recipe",
        description: error.response?.data?.message || "Something went wrong",
        status: "error",
        duration: 3000,
        isClosable: true,
      });
    } finally {
      setSaving(false);
    }
  };

  if (loading) {
    return (
      <Container maxW="container.md" py={10} centerContent>
        <Spinner size="xl" color="blue.500" />
      </Container>
    );
  }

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
        Edit Recipe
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
          isLoading={saving}
          loadingText="Saving..."
        >
          Save Changes
        </Button>
      </form>
    </Box>
  );
}
