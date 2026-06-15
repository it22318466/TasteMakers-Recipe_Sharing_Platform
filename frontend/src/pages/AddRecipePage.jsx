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
  Image as ChakraImage,
  VStack,
} from "@chakra-ui/react";
import { useNavigate } from "react-router-dom";
import api, { recipesApi } from "../services/api";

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
  const [recipeImage, setRecipeImage] = useState(null);
  const [imagePreview, setImagePreview] = useState(null);
  const [loading, setLoading] = useState(false);
  const [uploadingImage, setUploadingImage] = useState(false);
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

  const handleImageChange = (e) => {
    const file = e.target.files[0];
    if (!file) return;

    // Validate file type
    const allowedTypes = ["image/jpeg", "image/png", "image/gif"];
    if (!allowedTypes.includes(file.type)) {
      toast({
        title: "Invalid image type",
        description: "Please upload a JPEG, PNG, or GIF image",
        status: "error",
        duration: 3000,
        isClosable: true,
      });
      return;
    }

    setRecipeImage(file);

    // Create preview
    const reader = new FileReader();
    reader.onloadend = () => {
      setImagePreview(reader.result);
    };
    reader.readAsDataURL(file);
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

      const response = await api.post("/recipes", recipeData);
      const recipeId = response.data?.data?.id;

      // Upload image if one was selected
      if (recipeImage) {
        // If recipeId missing, the recipe saved but we can't upload image
        if (!recipeId) {
          toast({
            title: "Recipe created but image upload failed",
            description: "You can try uploading the image again later",
            status: "warning",
            duration: 4000,
            isClosable: true,
          });
        } else {
          setUploadingImage(true);
          try {
            await recipesApi.uploadImage(recipeId, recipeImage);
            toast({
              title: "Recipe created with image",
              status: "success",
              duration: 3000,
              isClosable: true,
            });
          } catch (imageError) {
            console.error("Image upload error:", imageError);
            toast({
              title: "Recipe created but image upload failed",
              description: "You can try uploading the image again later",
              status: "warning",
              duration: 4000,
              isClosable: true,
            });
          } finally {
            setUploadingImage(false);
          }
        }
      } else {
        toast({
          title: "Recipe created",
          status: "success",
          duration: 3000,
          isClosable: true,
        });
      }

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

        <FormControl id="recipeImage" mb={6}>
          <FormLabel>Recipe Image</FormLabel>
          <VStack spacing={4} align="flex-start">
            {imagePreview && (
              <ChakraImage
                src={imagePreview}
                alt="Recipe preview"
                maxH="200px"
                borderRadius="md"
              />
            )}
            <Input
              type="file"
              accept="image/jpeg,image/png,image/gif"
              onChange={handleImageChange}
              disabled={uploadingImage}
            />
          </VStack>
        </FormControl>

        <Button
          type="submit"
          colorScheme="blue"
          size="lg"
          width="100%"
          isLoading={loading || uploadingImage}
          loadingText={uploadingImage ? "Uploading image..." : "Saving..."}
        >
          Save Recipe
        </Button>
      </form>
    </Box>
  );
}
