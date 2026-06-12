// src/components/layout/Layout.jsx
import { Box, Flex, Heading, Spacer, Text, Button } from "@chakra-ui/react";
import { Link as RouterLink } from "react-router-dom";
import Navbar from "./Navbar";

export default function Layout({ children }) {
  return (
    <Box minH="100vh" bg="gray.50">
      <Navbar />
      <Box as="main" maxW="1200px" mx="auto" p={6}>
        {children}
      </Box>
    </Box>
  );
}
