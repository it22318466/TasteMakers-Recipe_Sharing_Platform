// src/components/layout/Header.jsx
import {
  Flex,
  Heading,
  Button,
  Spacer,
  useColorMode,
  Link as ChakraLink,
} from "@chakra-ui/react";
import { Link as RouterLink } from "react-router-dom";
import { MoonIcon, SunIcon } from "@chakra-ui/icons";

export default function Header() {
  const { colorMode, toggleColorMode } = useColorMode();

  return (
    <Flex as="header" p={4} bg="blue.500" color="white" alignItems="center">
      <ChakraLink as={RouterLink} to="/" _hover={{ textDecoration: "none" }}>
        <Heading size="lg">TasteMakers</Heading>
      </ChakraLink>
      <Spacer />
      <Flex gap={4} alignItems="center">
        <Button
          as={RouterLink}
          to="/"
          variant="ghost"
          color="white"
          _hover={{ bg: "blue.600" }}
        >
          Home
        </Button>
        <Button
          as={RouterLink}
          to="/add-recipe"
          variant="ghost"
          color="white"
          _hover={{ bg: "blue.600" }}
        >
          Add Recipe
        </Button>
        <Button
          leftIcon={colorMode === "light" ? <MoonIcon /> : <SunIcon />}
          onClick={toggleColorMode}
          variant="ghost"
          color="white"
          _hover={{ bg: "blue.600" }}
        >
          {colorMode === "light" ? "Dark" : "Light"}
        </Button>
      </Flex>
    </Flex>
  );
}
