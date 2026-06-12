import { Box, VStack, Text, Checkbox, RangeSlider, RangeSliderTrack, RangeSliderFilledTrack, RangeSliderThumb, Select } from "@chakra-ui/react";

export default function RecipeFilters({ filters, onFilterChange }) {
  const cuisines = ["Italian", "Indian", "Mexican", "Chinese", "Mediterranean", "American", "Japanese", "Thai"];
  const dietaryOptions = ["Vegetarian", "Vegan", "Gluten-Free", "Dairy-Free", "Keto", "Paleo"];
  const difficultyLevels = ["Easy", "Medium", "Advanced"];

  return (
    <Box bg="white" p={4} borderRadius="md" boxShadow="sm">
      <VStack align="stretch" spacing={4}>
        <Box>
          <Text fontWeight="bold" mb={2}>Cuisine</Text>
          <VStack align="start" spacing={2}>
            {cuisines.map((cuisine) => (
              <Checkbox 
                key={cuisine}
                isChecked={filters.cuisines?.includes(cuisine)}
                onChange={(e) => onFilterChange('cuisines', cuisine, e.target.checked)}
              >
                {cuisine}
              </Checkbox>
            ))}
          </VStack>
        </Box>

        <Box>
          <Text fontWeight="bold" mb={2}>Dietary Restrictions</Text>
          <VStack align="start" spacing={2}>
            {dietaryOptions.map((diet) => (
              <Checkbox 
                key={diet}
                isChecked={filters.diets?.includes(diet)}
                onChange={(e) => onFilterChange('diets', diet, e.target.checked)}
              >
                {diet}
              </Checkbox>
            ))}
          </VStack>
        </Box>

        <Box>
          <Text fontWeight="bold" mb={2}>Cooking Time (minutes)</Text>
          <RangeSlider
            aria-label={['min', 'max']}
            defaultValue={[filters.timeRange?.[0] || 0, filters.timeRange?.[1] || 120]}
            min={0}
            max={240}
            step={5}
            onChangeEnd={(val) => onFilterChange('timeRange', val)}
          >
            <RangeSliderTrack bg="gray.200">
              <RangeSliderFilledTrack bg="blue.500" />
            </RangeSliderTrack>
            <RangeSliderThumb index={0} />
            <RangeSliderThumb index={1} />
          </RangeSlider>
          <Text fontSize="sm" textAlign="center">
            {filters.timeRange?.[0] || 0} - {filters.timeRange?.[1] || 120} minutes
          </Text>
        </Box>

        <Box>
          <Text fontWeight="bold" mb={2}>Difficulty</Text>
          <Select 
            placeholder="Select difficulty"
            value={filters.difficulty || ''}
            onChange={(e) => onFilterChange('difficulty', e.target.value || null)}
          >
            <option value="">Any</option>
            {difficultyLevels.map((level) => (
              <option key={level} value={level.toLowerCase()}>
                {level}
              </option>
            ))}
          </Select>
        </Box>
      </VStack>
    </Box>
  );
}
