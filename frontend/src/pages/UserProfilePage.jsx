// frontend/src/pages/UserProfilePage.jsx
import { useState, useEffect } from "react";
import {
  Box,
  Container,
  Heading,
  Text,
  Avatar,
  Button,
  VStack,
  HStack,
  SimpleGrid,
  Badge,
  Divider,
  useColorModeValue,
  Flex,
  IconButton,
  Input,
  Textarea,
  Modal,
  ModalOverlay,
  ModalContent,
  ModalHeader,
  ModalFooter,
  ModalBody,
  ModalCloseButton,
  useDisclosure,
  Tabs,
  TabList,
  TabPanels,
  Tab,
  TabPanel,
  Stat,
  StatLabel,
  StatNumber,
  StatHelpText,
  Wrap,
  WrapItem,
  ScaleFade,
  Fade,
} from "@chakra-ui/react";
import {
  FaEdit,
  FaUtensils,
  FaHeart,
  FaStar,
  FaClock,
  FaCamera,
} from "react-icons/fa";
import { useAuth } from "../context/AuthContext";
import { recipesApi } from "../services/api";
import RecipeCard from "../components/recipes/RecipeCard";

const UserProfilePage = () => {
  const { user } = useAuth();
  const [recipes, setRecipes] = useState([]);
  const [loading, setLoading] = useState(true);
  const [editedUser, setEditedUser] = useState({
    username: user?.username || "",
    email: user?.email || "",
    bio: user?.bio || "",
    location: user?.location || "",
    website: user?.website || "",
  });
  const { isOpen, onOpen, onClose } = useDisclosure();

  const bgColor = useColorModeValue("white", "gray.700");
  const borderColor = useColorModeValue("gray.200", "gray.600");
  const textColor = useColorModeValue("gray.600", "gray.400");
  const headingColor = useColorModeValue("gray.800", "white");

  useEffect(() => {
    const fetchUserRecipes = async () => {
      try {
        const response = await recipesApi.getAll({ user_id: user.id });
        const payload = response.data?.data ?? response.data ?? [];
        setRecipes(Array.isArray(payload) ? payload : []);
      } catch (error) {
        console.error("Error fetching user recipes:", error);
        setRecipes([]);
      } finally {
        setLoading(false);
      }
    };

    if (user?.id) {
      fetchUserRecipes();
    } else {
      setLoading(false);
    }
  }, [user]);

  const handleSaveProfile = () => {
    // TODO: Implement profile update API call
    onClose();
  };

  const handleCancelEdit = () => {
    setEditedUser({
      username: user?.username || "",
      email: user?.email || "",
      bio: user?.bio || "",
      location: user?.location || "",
      website: user?.website || "",
    });
    onClose();
  };

  if (loading) {
    return (
      <Container maxW="container.xl" py={8}>
        <Box textAlign="center" py={20}>
          <Text fontSize="lg">Loading profile...</Text>
        </Box>
      </Container>
    );
  }

  const stats = {
    recipes: recipes.length,
    favorites: Math.floor(Math.random() * 50) + 10,
    reviews: Math.floor(Math.random() * 30) + 5,
    followers: Math.floor(Math.random() * 100) + 20,
  };

  return (
    <Container maxW="container.xl" py={8}>
      <VStack spacing={8} align="stretch">
        {/* Profile Header */}
        <Fade in={true}>
          <Box
            bg={bgColor}
            borderRadius="xl"
            borderWidth="1px"
            borderColor={borderColor}
            overflow="hidden"
            shadow="lg"
          >
            {/* Cover Image */}
            <Box
              h="200px"
              bgGradient="linear(to-r, blue.500, teal.500)"
              position="relative"
            >
              <IconButton
                position="absolute"
                top={4}
                right={4}
                aria-label="Change cover"
                icon={<FaCamera />}
                color="white"
                bg="whiteAlpha.200"
                _hover={{ bg: "whiteAlpha.300" }}
                size="sm"
              />
            </Box>

            {/* Profile Info */}
            <Box px={8} pb={8} position="relative">
              <Flex
                direction={{ base: "column", md: "row" }}
                align={{ md: "flex-start" }}
                spacing={6}
              >
                <Avatar
                  size="xl"
                  name={user.username}
                  src={user.avatar}
                  mt={{ base: "-50px", md: "-60px" }}
                  borderWidth="4px"
                  borderColor={bgColor}
                  shadow="lg"
                  bg="blue.500"
                  color="white"
                  fontSize="3xl"
                  fontWeight="bold"
                >
                  {user.username.charAt(0).toUpperCase()}
                </Avatar>

                <Box flex={1} mt={{ base: 4, md: 0 }}>
                  <Flex
                    justify="space-between"
                    align={{ base: "flex-start", md: "center" }}
                    direction={{ base: "column", md: "row" }}
                    spacing={4}
                  >
                    <VStack align="start" spacing={2}>
                      <Heading
                        size="2xl"
                        fontWeight="bold"
                        color={headingColor}
                      >
                        {user.username}
                      </Heading>
                      <Text color={textColor} fontSize="lg">
                        {user.email}
                      </Text>
                      {user.bio && (
                        <Text color={textColor} maxW="600px">
                          {user.bio}
                        </Text>
                      )}
                      <HStack spacing={4} mt={2}>
                        {user.location && (
                          <Badge colorScheme="blue" variant="subtle">
                            📍 {user.location}
                          </Badge>
                        )}
                        <Badge colorScheme="green" variant="subtle">
                          🍳 Food Enthusiast
                        </Badge>
                      </HStack>
                    </VStack>

                    <Button
                      leftIcon={<FaEdit />}
                      colorScheme="blue"
                      size="lg"
                      onClick={onOpen}
                      _hover={{ transform: "translateY(-2px)" }}
                      transition="all 0.3s ease"
                    >
                      Edit Profile
                    </Button>
                  </Flex>
                </Box>
              </Flex>

              {/* Stats */}
              <SimpleGrid
                columns={{ base: 2, md: 4 }}
                spacing={6}
                mt={8}
                pt={8}
                borderTop="1px"
                borderColor={borderColor}
              >
                <Stat>
                  <StatLabel color={textColor}>Recipes</StatLabel>
                  <StatNumber color={headingColor}>{stats.recipes}</StatNumber>
                  <StatHelpText color="blue.500">Shared</StatHelpText>
                </Stat>
                <Stat>
                  <StatLabel color={textColor}>Favorites</StatLabel>
                  <StatNumber color={headingColor}>
                    {stats.favorites}
                  </StatNumber>
                  <StatHelpText color="red.500">Saved</StatHelpText>
                </Stat>
                <Stat>
                  <StatLabel color={textColor}>Reviews</StatLabel>
                  <StatNumber color={headingColor}>{stats.reviews}</StatNumber>
                  <StatHelpText color="yellow.500">Written</StatHelpText>
                </Stat>
                <Stat>
                  <StatLabel color={textColor}>Followers</StatLabel>
                  <StatNumber color={headingColor}>
                    {stats.followers}
                  </StatNumber>
                  <StatHelpText color="teal.500">Following</StatHelpText>
                </Stat>
              </SimpleGrid>
            </Box>
          </Box>
        </Fade>

        {/* Content Tabs */}
        <ScaleFade in={true} delay={0.2}>
          <Box
            bg={bgColor}
            borderRadius="xl"
            borderWidth="1px"
            borderColor={borderColor}
            shadow="lg"
          >
            <Tabs variant="enclosed">
              <TabList px={4} pt={4}>
                <Tab
                  _selected={{
                    color: "blue.500",
                    borderBottomColor: "blue.500",
                  }}
                >
                  <HStack spacing={2}>
                    <FaUtensils />
                    <Text>My Recipes</Text>
                  </HStack>
                </Tab>
                <Tab
                  _selected={{ color: "red.500", borderBottomColor: "red.500" }}
                >
                  <HStack spacing={2}>
                    <FaHeart />
                    <Text>Favorites</Text>
                  </HStack>
                </Tab>
                <Tab
                  _selected={{
                    color: "yellow.500",
                    borderBottomColor: "yellow.500",
                  }}
                >
                  <HStack spacing={2}>
                    <FaStar />
                    <Text>Reviews</Text>
                  </HStack>
                </Tab>
              </TabList>

              <TabPanels px={4} pb={4}>
                <TabPanel>
                  {recipes.length === 0 ? (
                    <VStack py={16} spacing={4}>
                      <Text fontSize="xl" color={textColor}>
                        You haven't added any recipes yet.
                      </Text>
                      <Button
                        as="a"
                        href="/recipes/add"
                        colorScheme="blue"
                        size="lg"
                        leftIcon={<FaUtensils />}
                        _hover={{ transform: "translateY(-2px)" }}
                        transition="all 0.3s ease"
                      >
                        Add Your First Recipe
                      </Button>
                    </VStack>
                  ) : (
                    <SimpleGrid columns={{ base: 1, md: 2, lg: 3 }} spacing={6}>
                      {recipes.map((recipe, index) => (
                        <ScaleFade
                          key={recipe.id}
                          in={true}
                          delay={0.3 + index * 0.1}
                        >
                          <RecipeCard recipe={recipe} />
                        </ScaleFade>
                      ))}
                    </SimpleGrid>
                  )}
                </TabPanel>

                <TabPanel>
                  <VStack py={16} spacing={4}>
                    <Text fontSize="xl" color={textColor}>
                      Your favorite recipes will appear here.
                    </Text>
                    <Text color={textColor}>
                      Start exploring and save recipes you love!
                    </Text>
                  </VStack>
                </TabPanel>

                <TabPanel>
                  <VStack py={16} spacing={4}>
                    <Text fontSize="xl" color={textColor}>
                      Your recipe reviews will appear here.
                    </Text>
                    <Text color={textColor}>
                      Share your cooking experiences with the community!
                    </Text>
                  </VStack>
                </TabPanel>
              </TabPanels>
            </Tabs>
          </Box>
        </ScaleFade>
      </VStack>

      {/* Edit Profile Modal */}
      <Modal isOpen={isOpen} onClose={onClose} size="lg">
        <ModalOverlay />
        <ModalContent>
          <ModalHeader>Edit Profile</ModalHeader>
          <ModalCloseButton />
          <ModalBody>
            <VStack spacing={4} align="stretch">
              <Box>
                <Text mb={2} fontWeight="medium">
                  Username
                </Text>
                <Input
                  value={editedUser.username}
                  onChange={(e) =>
                    setEditedUser({ ...editedUser, username: e.target.value })
                  }
                />
              </Box>
              <Box>
                <Text mb={2} fontWeight="medium">
                  Email
                </Text>
                <Input
                  value={editedUser.email}
                  onChange={(e) =>
                    setEditedUser({ ...editedUser, email: e.target.value })
                  }
                />
              </Box>
              <Box>
                <Text mb={2} fontWeight="medium">
                  Bio
                </Text>
                <Textarea
                  value={editedUser.bio}
                  onChange={(e) =>
                    setEditedUser({ ...editedUser, bio: e.target.value })
                  }
                  placeholder="Tell us about yourself..."
                  rows={4}
                />
              </Box>
              <Box>
                <Text mb={2} fontWeight="medium">
                  Location
                </Text>
                <Input
                  value={editedUser.location}
                  onChange={(e) =>
                    setEditedUser({ ...editedUser, location: e.target.value })
                  }
                  placeholder="City, Country"
                />
              </Box>
              <Box>
                <Text mb={2} fontWeight="medium">
                  Website
                </Text>
                <Input
                  value={editedUser.website}
                  onChange={(e) =>
                    setEditedUser({ ...editedUser, website: e.target.value })
                  }
                  placeholder="https://yourwebsite.com"
                />
              </Box>
            </VStack>
          </ModalBody>
          <ModalFooter>
            <Button variant="ghost" mr={3} onClick={handleCancelEdit}>
              Cancel
            </Button>
            <Button colorScheme="blue" onClick={handleSaveProfile}>
              Save Changes
            </Button>
          </ModalFooter>
        </ModalContent>
      </Modal>
    </Container>
  );
};

export default UserProfilePage;
