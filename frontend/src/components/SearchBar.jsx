// frontend/src/components/SearchBar.jsx
import { useState } from "react";
import { useNavigate } from "react-router-dom";
import {
  Box,
  Input,
  InputGroup,
  InputLeftElement,
  InputRightElement,
  Button,
  HStack,
  VStack,
  Select,
  Slider,
  SliderTrack,
  SliderFilledTrack,
  SliderThumb,
  SliderMark,
  Text,
  Collapse,
  IconButton,
  useColorModeValue,
  Badge,
  Wrap,
  WrapItem,
} from "@chakra-ui/react";
import {
  FaSearch,
  FaFilter,
  FaTimes,
  FaClock,
  FaUtensils,
} from "react-icons/fa";

const SearchBar = () => {
  const [query, setQuery] = useState("");
  const [showFilters, setShowFilters] = useState(false);
  const [filters, setFilters] = useState({
    cuisine: "",
    dietary: "",
    maxTime: 120,
    minRating: 0,
  });
  const navigate = useNavigate();
  const bgColor = useColorModeValue("white", "gray.700");
  const borderColor = useColorModeValue("gray.200", "gray.600");

  const handleSubmit = (e) => {
    e.preventDefault();
    const params = new URLSearchParams();
    if (query.trim()) params.append("q", query);
    if (filters.cuisine) params.append("cuisine", filters.cuisine);
    if (filters.dietary) params.append("dietary", filters.dietary);
    if (filters.maxTime < 120) params.append("maxTime", filters.maxTime);
    if (filters.minRating > 0) params.append("minRating", filters.minRating);

    navigate(`/search?${params.toString()}`);
  };

  const clearFilters = () => {
    setFilters({
      cuisine: "",
      dietary: "",
      maxTime: 120,
      minRating: 0,
    });
  };

  const activeFiltersCount = Object.values(filters).filter(
    (v) => v !== "" && v !== 120 && v !== 0,
  ).length;

  return (
    <Box width="full">
      <form onSubmit={handleSubmit}>
        <VStack spacing={4} align="stretch">
          <InputGroup size="lg">
            <InputLeftElement pointerEvents="none">
              <FaSearch color="gray.400" />
            </InputLeftElement>
            <Input
              value={query}
              onChange={(e) => setQuery(e.target.value)}
              placeholder="Search recipes by name, ingredients, or author..."
              bg={bgColor}
              borderColor={borderColor}
              focusBorderColor="blue.500"
              _focus={{ boxShadow: "0 0 0 3px rgba(66, 153, 225, 0.2)" }}
              borderRadius="xl"
            />
            <InputRightElement width="auto">
              <HStack spacing={2}>
                {activeFiltersCount > 0 && (
                  <Badge colorScheme="blue" borderRadius="full">
                    {activeFiltersCount} filters
                  </Badge>
                )}
                <IconButton
                  aria-label="Toggle filters"
                  icon={<FaFilter />}
                  onClick={() => setShowFilters(!showFilters)}
                  variant="ghost"
                  color={showFilters ? "blue.500" : "gray.500"}
                />
                <Button
                  type="submit"
                  colorScheme="blue"
                  size="md"
                  leftIcon={<FaSearch />}
                  px={6}
                >
                  Search
                </Button>
              </HStack>
            </InputRightElement>
          </InputGroup>

          <Collapse in={showFilters} animateOpacity>
            <Box
              p={6}
              bg={bgColor}
              borderRadius="xl"
              borderWidth="1px"
              borderColor={borderColor}
              shadow="md"
            >
              <HStack justify="space-between" mb={6}>
                <Text fontWeight="bold" fontSize="lg">
                  Advanced Filters
                </Text>
                {activeFiltersCount > 0 && (
                  <Button
                    size="sm"
                    variant="ghost"
                    colorScheme="red"
                    leftIcon={<FaTimes />}
                    onClick={clearFilters}
                  >
                    Clear All
                  </Button>
                )}
              </HStack>

              <VStack spacing={6} align="stretch">
                <HStack spacing={4} align="stretch">
                  <Box flex={1}>
                    <Text mb={2} fontSize="sm" fontWeight="medium">
                      Cuisine
                    </Text>
                    <Select
                      value={filters.cuisine}
                      onChange={(e) =>
                        setFilters({ ...filters, cuisine: e.target.value })
                      }
                      placeholder="All cuisines"
                      bg={bgColor}
                      borderColor={borderColor}
                    >
                      <option value="">All cuisines</option>
                      <option value="Italian">Italian</option>
                      <option value="Mexican">Mexican</option>
                      <option value="Chinese">Chinese</option>
                      <option value="Indian">Indian</option>
                      <option value="Thai">Thai</option>
                      <option value="Japanese">Japanese</option>
                      <option value="French">French</option>
                      <option value="American">American</option>
                      <option value="Mediterranean">Mediterranean</option>
                    </Select>
                  </Box>

                  <Box flex={1}>
                    <Text mb={2} fontSize="sm" fontWeight="medium">
                      Dietary
                    </Text>
                    <Select
                      value={filters.dietary}
                      onChange={(e) =>
                        setFilters({ ...filters, dietary: e.target.value })
                      }
                      placeholder="All dietary"
                      bg={bgColor}
                      borderColor={borderColor}
                    >
                      <option value="">All dietary</option>
                      <option value="Vegetarian">Vegetarian</option>
                      <option value="Vegan">Vegan</option>
                      <option value="Gluten-Free">Gluten-Free</option>
                      <option value="Dairy-Free">Dairy-Free</option>
                      <option value="Keto">Keto</option>
                      <option value="Paleo">Paleo</option>
                    </Select>
                  </Box>
                </HStack>

                <Box>
                  <HStack justify="space-between" mb={2}>
                    <Text fontSize="sm" fontWeight="medium">
                      Maximum Cooking Time
                    </Text>
                    <Text fontSize="sm" color="blue.500">
                      {filters.maxTime} minutes
                    </Text>
                  </HStack>
                  <Slider
                    min={15}
                    max={120}
                    step={15}
                    value={filters.maxTime}
                    onChange={(v) => setFilters({ ...filters, maxTime: v })}
                  >
                    <SliderTrack>
                      <SliderFilledTrack />
                    </SliderTrack>
                    <SliderThumb />
                    <SliderMark value={15} mt="2" ml="-2.5" fontSize="xs">
                      15m
                    </SliderMark>
                    <SliderMark value={30} mt="2" ml="-2.5" fontSize="xs">
                      30m
                    </SliderMark>
                    <SliderMark value={60} mt="2" ml="-2.5" fontSize="xs">
                      1h
                    </SliderMark>
                    <SliderMark value={90} mt="2" ml="-2.5" fontSize="xs">
                      1.5h
                    </SliderMark>
                    <SliderMark value={120} mt="2" ml="-2.5" fontSize="xs">
                      2h
                    </SliderMark>
                  </Slider>
                </Box>

                <Box>
                  <HStack justify="space-between" mb={2}>
                    <Text fontSize="sm" fontWeight="medium">
                      Minimum Rating
                    </Text>
                    <Text fontSize="sm" color="blue.500">
                      {filters.minRating}+ stars
                    </Text>
                  </HStack>
                  <Slider
                    min={0}
                    max={5}
                    step={0.5}
                    value={filters.minRating}
                    onChange={(v) => setFilters({ ...filters, minRating: v })}
                  >
                    <SliderTrack>
                      <SliderFilledTrack />
                    </SliderTrack>
                    <SliderThumb />
                    <SliderMark value={0} mt="2" ml="-2.5" fontSize="xs">
                      Any
                    </SliderMark>
                    <SliderMark value={3} mt="2" ml="-2.5" fontSize="xs">
                      3+
                    </SliderMark>
                    <SliderMark value={4} mt="2" ml="-2.5" fontSize="xs">
                      4+
                    </SliderMark>
                    <SliderMark value={4.5} mt="2" ml="-2.5" fontSize="xs">
                      4.5+
                    </SliderMark>
                    <SliderMark value={5} mt="2" ml="-2.5" fontSize="xs">
                      5
                    </SliderMark>
                  </Slider>
                </Box>

                <Wrap>
                  {filters.cuisine && (
                    <WrapItem>
                      <Badge
                        colorScheme="blue"
                        borderRadius="full"
                        px={3}
                        py={1}
                      >
                        Cuisine: {filters.cuisine}
                        <IconButton
                          size="xs"
                          ml={2}
                          icon={<FaTimes />}
                          onClick={() =>
                            setFilters({ ...filters, cuisine: "" })
                          }
                        />
                      </Badge>
                    </WrapItem>
                  )}
                  {filters.dietary && (
                    <WrapItem>
                      <Badge
                        colorScheme="green"
                        borderRadius="full"
                        px={3}
                        py={1}
                      >
                        {filters.dietary}
                        <IconButton
                          size="xs"
                          ml={2}
                          icon={<FaTimes />}
                          onClick={() =>
                            setFilters({ ...filters, dietary: "" })
                          }
                        />
                      </Badge>
                    </WrapItem>
                  )}
                  {filters.maxTime < 120 && (
                    <WrapItem>
                      <Badge
                        colorScheme="orange"
                        borderRadius="full"
                        px={3}
                        py={1}
                      >
                        <FaClock className="inline mr-1" />
                        Max {filters.maxTime}m
                        <IconButton
                          size="xs"
                          ml={2}
                          icon={<FaTimes />}
                          onClick={() =>
                            setFilters({ ...filters, maxTime: 120 })
                          }
                        />
                      </Badge>
                    </WrapItem>
                  )}
                  {filters.minRating > 0 && (
                    <WrapItem>
                      <Badge
                        colorScheme="yellow"
                        borderRadius="full"
                        px={3}
                        py={1}
                      >
                        ★ {filters.minRating}+
                        <IconButton
                          size="xs"
                          ml={2}
                          icon={<FaTimes />}
                          onClick={() =>
                            setFilters({ ...filters, minRating: 0 })
                          }
                        />
                      </Badge>
                    </WrapItem>
                  )}
                </Wrap>
              </VStack>
            </Box>
          </Collapse>
        </VStack>
      </form>
    </Box>
  );
};

export default SearchBar;
