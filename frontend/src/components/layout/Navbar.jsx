import {
  Box,
  Flex,
  Button,
  Heading,
  Avatar,
  Menu,
  MenuButton,
  MenuList,
  MenuItem,
  useColorMode,
  HStack,
  VStack,
  Divider,
  Spacer,
} from "@chakra-ui/react";
import { Link as RouterLink, useNavigate, useLocation } from "react-router-dom";
import {
  MoonIcon,
  SunIcon,
  ChevronDownIcon,
  SettingsIcon,
  ViewIcon,
  EmailIcon,
  ArrowRightIcon,
  AddIcon,
  ExternalLinkIcon,
} from "@chakra-ui/icons";

const Navbar = () => {
  const { colorMode, toggleColorMode } = useColorMode();
  const navigate = useNavigate();
  const location = useLocation();
  const isAuthenticated = !!localStorage.getItem("token");

  // Check if user has visited home page
  const hasVisitedHome = !!sessionStorage.getItem("hasVisitedHome");

  // Mark that user has visited the home page when on the home page
  if (location.pathname === "/") {
    sessionStorage.setItem("hasVisitedHome", "true");
  }

  const handleLogout = () => {
    localStorage.removeItem("token");
    sessionStorage.removeItem("hasVisitedHome");
    navigate("/");
  };

  return (
    <Box
      bg={colorMode === "light" ? "white" : "gray.800"}
      boxShadow="md"
      position="sticky"
      top={0}
      zIndex={1000}
      borderBottom="1px solid"
      borderColor={colorMode === "light" ? "gray.200" : "gray.700"}
    >
      <Flex h={16} alignItems="center" px={4} maxW="1200px" mx="auto">
        {/* Logo */}
        <Box>
          <Heading
            as={RouterLink}
            to="/"
            size="lg"
            bgGradient="linear(to-r, blue.400, teal.400)"
            bgClip="text"
            fontWeight="bold"
            _hover={{ bgGradient: "linear(to-r, blue.500, teal.500)" }}
            transition="all 0.2s"
            cursor="pointer"
          >
            TasteMakers
          </Heading>
        </Box>

        <Spacer />

        {/* Navigation Links */}
        <HStack spacing={6} display={{ base: "none", md: "flex" }}>
          <Button
            as={RouterLink}
            to="/"
            variant="ghost"
            colorScheme={location.pathname === "/" ? "blue" : "gray"}
            leftIcon={<SettingsIcon />}
            fontWeight={location.pathname === "/" ? "semibold" : "normal"}
          >
            Home
          </Button>
          <Button
            as={RouterLink}
            to="/recipes"
            variant="ghost"
            colorScheme={location.pathname === "/recipes" ? "blue" : "gray"}
            leftIcon={<ViewIcon />}
            fontWeight={
              location.pathname === "/recipes" ? "semibold" : "normal"
            }
          >
            Recipes
          </Button>
        </HStack>

        <Spacer />

        {/* Right Side Actions */}
        <HStack spacing={4}>
          {/* Theme Toggle */}
          <Button
            onClick={toggleColorMode}
            variant="ghost"
            size="sm"
            rounded="full"
            aria-label="Toggle theme"
          >
            {colorMode === "light" ? <MoonIcon /> : <SunIcon />}
          </Button>

          {isAuthenticated ? (
            <Menu>
              <MenuButton
                as={Button}
                variant="ghost"
                size="sm"
                rightIcon={<ChevronDownIcon />}
                leftIcon={<Avatar size="sm" name="User" bg="blue.500" />}
              >
                Account
              </MenuButton>
              <MenuList>
                <VStack align="start" spacing={0}>
                  <MenuItem as={RouterLink} to="/profile" icon={<EmailIcon />}>
                    Profile
                  </MenuItem>
                  <MenuItem
                    as={RouterLink}
                    to="/recipes/add"
                    icon={<AddIcon />}
                  >
                    Add Recipe
                  </MenuItem>
                  <Divider />
                  <MenuItem
                    onClick={handleLogout}
                    icon={<ArrowRightIcon />}
                    color="red.500"
                  >
                    Logout
                  </MenuItem>
                </VStack>
              </MenuList>
            </Menu>
          ) : hasVisitedHome ? (
            <HStack spacing={2}>
              <Button
                as={RouterLink}
                to="/login"
                variant="ghost"
                size="sm"
                leftIcon={<ExternalLinkIcon />}
                onClick={() => {
                  sessionStorage.removeItem("hasVisitedHome");
                  navigate("/login");
                }}
              >
                Login
              </Button>
              <Button
                as={RouterLink}
                to="/register"
                colorScheme="blue"
                size="sm"
                leftIcon={<AddIcon />}
                onClick={() => {
                  sessionStorage.removeItem("hasVisitedHome");
                  navigate("/register");
                }}
              >
                Register
              </Button>
            </HStack>
          ) : null}
        </HStack>
      </Flex>
    </Box>
  );
};

export default Navbar;
