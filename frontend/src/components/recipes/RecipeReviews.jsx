// frontend/src/components/recipes/RecipeReviews.jsx
import { useState, useEffect, useMemo } from "react";
import {
  Box,
  VStack,
  HStack,
  Text,
  Avatar,
  Button,
  Textarea,
  Rating,
  RatingGroup,
  useColorModeValue,
  Divider,
  Flex,
  Badge,
  SimpleGrid,
  Heading,
  IconButton,
  Collapse,
  Fade,
  ScaleFade,
} from "@chakra-ui/react";
import {
  FaStar,
  FaThumbsUp,
  FaThumbsDown,
  FaReply,
  FaEllipsisH,
} from "react-icons/fa";
import { formatDistanceToNow } from "date-fns";

const ReviewCard = ({ review, onReply, onLike, onDislike }) => {
  const [showReply, setShowReply] = useState(false);
  const [replyText, setReplyText] = useState("");
  const bgColor = useColorModeValue("white", "gray.700");
  const borderColor = useColorModeValue("gray.200", "gray.600");
  const textColor = useColorModeValue("gray.600", "gray.400");

  const handleReplySubmit = () => {
    if (replyText.trim()) {
      onReply(review.id, replyText);
      setReplyText("");
      setShowReply(false);
    }
  };

  return (
    <Box
      bg={bgColor}
      p={6}
      borderRadius="xl"
      borderWidth="1px"
      borderColor={borderColor}
      shadow="md"
      _hover={{ shadow: "lg" }}
      transition="all 0.3s ease"
    >
      <Flex align="start" spacing={4}>
        <Avatar
          size="md"
          name={review.author?.username || "Anonymous"}
          src={review.author?.avatar}
          bg="blue.500"
          color="white"
        >
          {(review.author?.username || "A").charAt(0).toUpperCase()}
        </Avatar>

        <Box flex={1}>
          <Flex justify="space-between" align="start" mb={2}>
            <VStack align="start" spacing={1}>
              <HStack spacing={2}>
                <Text fontWeight="bold" fontSize="md">
                  {review.author?.username || "Anonymous"}
                </Text>
                {review.author?.isVerified && (
                  <Badge colorScheme="blue" size="sm" variant="subtle">
                    ✓ Verified
                  </Badge>
                )}
              </HStack>
              <Text fontSize="sm" color={textColor}>
                {formatDistanceToNow(new Date(review.createdAt))} ago
              </Text>
            </VStack>

            <HStack spacing={4}>
              <HStack spacing={1}>
                {[...Array(5)].map((_, i) => (
                  <FaStar
                    key={i}
                    color={i < review.rating ? "yellow.400" : "gray.300"}
                    size="sm"
                  />
                ))}
                <Text fontSize="sm" fontWeight="medium" ml={2}>
                  {review.rating}/5
                </Text>
              </HStack>
              <IconButton
                size="xs"
                icon={<FaEllipsisH />}
                variant="ghost"
                aria-label="More options"
              />
            </HStack>
          </Flex>

          <Text color={textColor} mb={4} lineHeight="tall">
            {review.content}
          </Text>

          {review.images && review.images.length > 0 && (
            <SimpleGrid
              columns={review.images.length > 2 ? 3 : review.images.length}
              spacing={2}
              mb={4}
            >
              {review.images.map((image, idx) => (
                <Box
                  key={idx}
                  as="img"
                  src={image}
                  alt={`Review image ${idx + 1}`}
                  borderRadius="md"
                  objectFit="cover"
                  h="100px"
                  w="full"
                  cursor="pointer"
                  _hover={{ opacity: 0.8 }}
                  transition="opacity 0.2s"
                />
              ))}
            </SimpleGrid>
          )}

          <Flex justify="space-between" align="center">
            <HStack spacing={4}>
              <Button
                size="sm"
                variant="ghost"
                leftIcon={<FaThumbsUp />}
                color={review.liked ? "blue.500" : textColor}
                onClick={() => onLike(review.id)}
              >
                {review.likes || 0}
              </Button>
              <Button
                size="sm"
                variant="ghost"
                leftIcon={<FaThumbsDown />}
                color={review.disliked ? "red.500" : textColor}
                onClick={() => onDislike(review.id)}
              >
                {review.dislikes || 0}
              </Button>
              <Button
                size="sm"
                variant="ghost"
                leftIcon={<FaReply />}
                onClick={() => setShowReply(!showReply)}
              >
                Reply
              </Button>
            </HStack>

            {review.replies && review.replies.length > 0 && (
              <Text fontSize="sm" color="blue.500" cursor="pointer">
                {review.replies.length}{" "}
                {review.replies.length === 1 ? "reply" : "replies"}
              </Text>
            )}
          </Flex>

          <Collapse in={showReply} animateOpacity>
            <Box mt={4} pt={4} borderTop="1px" borderColor={borderColor}>
              <VStack spacing={3} align="stretch">
                <Textarea
                  value={replyText}
                  onChange={(e) => setReplyText(e.target.value)}
                  placeholder="Write a reply..."
                  size="sm"
                  resize="none"
                  rows={3}
                />
                <HStack justify="end" spacing={2}>
                  <Button
                    size="sm"
                    variant="ghost"
                    onClick={() => setShowReply(false)}
                  >
                    Cancel
                  </Button>
                  <Button
                    size="sm"
                    colorScheme="blue"
                    onClick={handleReplySubmit}
                    isDisabled={!replyText.trim()}
                  >
                    Reply
                  </Button>
                </HStack>
              </VStack>
            </Box>
          </Collapse>

          {review.replies && review.replies.length > 0 && (
            <Box mt={4} pt={4} borderTop="1px" borderColor={borderColor}>
              <VStack spacing={4} align="stretch">
                {review.replies.slice(0, 2).map((reply) => (
                  <Flex key={reply.id} align="start" spacing={3}>
                    <Avatar
                      size="sm"
                      name={reply.author?.username || "Anonymous"}
                    >
                      {(reply.author?.username || "A").charAt(0).toUpperCase()}
                    </Avatar>
                    <Box flex={1}>
                      <HStack spacing={2} mb={1}>
                        <Text fontWeight="medium" fontSize="sm">
                          {reply.author?.username || "Anonymous"}
                        </Text>
                        <Text fontSize="xs" color={textColor}>
                          {formatDistanceToNow(new Date(reply.createdAt))} ago
                        </Text>
                      </HStack>
                      <Text fontSize="sm" color={textColor}>
                        {reply.content}
                      </Text>
                    </Box>
                  </Flex>
                ))}
                {review.replies.length > 2 && (
                  <Button size="sm" variant="ghost" color="blue.500">
                    View all {review.replies.length} replies
                  </Button>
                )}
              </VStack>
            </Box>
          )}
        </Box>
      </Flex>
    </Box>
  );
};

export default function RecipeReviews({ recipeId }) {
  const mockReviews = [
    {
      id: 1,
      rating: 5,
      content:
        "Absolutely delicious! My family loved this recipe. The instructions were clear and the result was perfect. Will definitely make this again!",
      author: { username: "Foodie123", isVerified: true },
      createdAt: new Date(Date.now() - 86400000 * 2),
      likes: 24,
      dislikes: 2,
      liked: false,
      disliked: false,
      replies: [
        {
          id: 101,
          content: "Glad you liked it! Let me know if you try any variations.",
          author: { username: "ChefMaster" },
          createdAt: new Date(Date.now() - 86400000),
        },
      ],
    },
    {
      id: 2,
      rating: 4,
      content:
        "Great recipe overall. I made a few substitutions based on what I had available and it still turned out well. Next time I'll follow it exactly.",
      author: { username: "HomeCook99" },
      createdAt: new Date(Date.now() - 86400000 * 5),
      likes: 15,
      dislikes: 1,
      liked: false,
      disliked: false,
    },
  ];

  const [reviews, setReviews] = useState(mockReviews);
  const [loading, setLoading] = useState(false);
  const [showReviewForm, setShowReviewForm] = useState(false);
  const [newReview, setNewReview] = useState({
    rating: 5,
    content: "",
  });

  const bgColor = useColorModeValue("white", "gray.700");
  const borderColor = useColorModeValue("gray.200", "gray.600");
  const textColor = useColorModeValue("gray.600", "gray.400");
  const headingColor = useColorModeValue("gray.800", "white");

  useEffect(() => {
    // TODO: Fetch reviews from API when recipeId changes
    // setReviews(apiResponse);
  }, [recipeId]);

  const handleSubmitReview = () => {
    // TODO: Submit review to API
    const review = {
      id: Date.now(),
      rating: newReview.rating,
      content: newReview.content,
      author: { username: "CurrentUser", isVerified: true },
      createdAt: new Date(),
      likes: 0,
      dislikes: 0,
      liked: false,
      disliked: false,
      replies: [],
    };
    setReviews([review, ...reviews]);
    setNewReview({ rating: 5, content: "" });
    setShowReviewForm(false);
  };

  const handleLike = (reviewId) => {
    setReviews(
      reviews.map((review) =>
        review.id === reviewId
          ? {
              ...review,
              liked: !review.liked,
              likes: review.liked ? review.likes - 1 : review.likes + 1,
            }
          : review,
      ),
    );
  };

  const handleDislike = (reviewId) => {
    setReviews(
      reviews.map((review) =>
        review.id === reviewId
          ? {
              ...review,
              disliked: !review.disliked,
              dislikes: review.disliked
                ? review.dislikes - 1
                : review.dislikes + 1,
            }
          : review,
      ),
    );
  };

  const handleReply = (reviewId, replyText) => {
    // TODO: Submit reply to API
    console.log("Reply to review", reviewId, replyText);
  };

  const averageRating =
    reviews.length > 0
      ? (
          reviews.reduce((sum, review) => sum + review.rating, 0) /
          reviews.length
        ).toFixed(1)
      : "0.0";

  const ratingDistribution = [5, 4, 3, 2, 1].map((star) => ({
    star,
    count: reviews.filter((r) => r.rating === star).length,
    percentage:
      reviews.length > 0
        ? (reviews.filter((r) => r.rating === star).length / reviews.length) *
          100
        : 0,
  }));

  if (loading) {
    return (
      <Box py={8}>
        <Text textAlign="center">Loading reviews...</Text>
      </Box>
    );
  }

  return (
    <Box py={8}>
      <VStack spacing={8} align="stretch">
        {/* Rating Summary */}
        <Box
          bg={bgColor}
          p={6}
          borderRadius="xl"
          borderWidth="1px"
          borderColor={borderColor}
          shadow="md"
        >
          <SimpleGrid columns={{ base: 1, md: 2 }} spacing={8}>
            <VStack align="start" spacing={4}>
              <Heading size="lg" fontWeight="bold" color={headingColor}>
                Rating Summary
              </Heading>
              <HStack spacing={4} align="end">
                <Text fontSize="6xl" fontWeight="bold" color="blue.500">
                  {averageRating}
                </Text>
                <VStack align="start" spacing={1}>
                  <HStack spacing={1}>
                    {[...Array(5)].map((_, i) => (
                      <FaStar
                        key={i}
                        color={
                          i < Math.round(averageRating)
                            ? "yellow.400"
                            : "gray.300"
                        }
                        size="lg"
                      />
                    ))}
                  </HStack>
                  <Text fontSize="sm" color={textColor}>
                    Based on {reviews.length}{" "}
                    {reviews.length === 1 ? "review" : "reviews"}
                  </Text>
                </VStack>
              </HStack>
            </VStack>

            <VStack align="stretch" spacing={3}>
              {ratingDistribution.map(({ star, count, percentage }) => (
                <HStack key={star} spacing={3} align="center">
                  <Text fontSize="sm" width="8">
                    {star}★
                  </Text>
                  <Box
                    flex={1}
                    h="2"
                    bg="gray.200"
                    rounded="full"
                    overflow="hidden"
                  >
                    <Box
                      h="full"
                      bg="yellow.400"
                      width={`${percentage}%`}
                      transition="width 0.3s ease"
                    />
                  </Box>
                  <Text fontSize="sm" width="12" textAlign="right">
                    {count}
                  </Text>
                </HStack>
              ))}
            </VStack>
          </SimpleGrid>
        </Box>

        {/* Write Review Button */}
        <Button
          colorScheme="blue"
          size="lg"
          leftIcon={<FaStar />}
          onClick={() => setShowReviewForm(!showReviewForm)}
          _hover={{ transform: "translateY(-2px)" }}
          transition="all 0.3s ease"
          width="full"
          maxW="md"
        >
          {showReviewForm ? "Cancel Review" : "Write a Review"}
        </Button>

        {/* Review Form */}
        <Collapse in={showReviewForm} animateOpacity>
          <Box
            bg={bgColor}
            p={6}
            borderRadius="xl"
            borderWidth="1px"
            borderColor={borderColor}
            shadow="md"
          >
            <VStack spacing={4} align="stretch">
              <Heading size="md" fontWeight="bold" color={headingColor}>
                Write Your Review
              </Heading>

              <Box>
                <Text mb={2} fontWeight="medium">
                  Rating
                </Text>
                <RatingGroup
                  defaultValue={5}
                  value={newReview.rating}
                  onChange={(value) =>
                    setNewReview({ ...newReview, rating: value })
                  }
                >
                  <RatingGroup.Control>
                    {[...Array(5)].map((_, i) => (
                      <Rating
                        key={i}
                        index={i}
                        _filled={{ color: "yellow.400" }}
                        _empty={{ color: "gray.300" }}
                      />
                    ))}
                  </RatingGroup.Control>
                </RatingGroup>
              </Box>

              <Box>
                <Text mb={2} fontWeight="medium">
                  Your Review
                </Text>
                <Textarea
                  value={newReview.content}
                  onChange={(e) =>
                    setNewReview({ ...newReview, content: e.target.value })
                  }
                  placeholder="Share your experience with this recipe..."
                  rows={4}
                  resize="none"
                />
              </Box>

              <HStack justify="end" spacing={2}>
                <Button
                  variant="ghost"
                  onClick={() => setShowReviewForm(false)}
                >
                  Cancel
                </Button>
                <Button
                  colorScheme="blue"
                  onClick={handleSubmitReview}
                  isDisabled={!newReview.content.trim()}
                >
                  Submit Review
                </Button>
              </HStack>
            </VStack>
          </Box>
        </Collapse>

        {/* Reviews List */}
        <VStack spacing={6} align="stretch">
          <Heading size="lg" fontWeight="bold" color={headingColor}>
            Reviews ({reviews.length})
          </Heading>

          {reviews.length === 0 ? (
            <Box
              bg={bgColor}
              p={8}
              borderRadius="xl"
              borderWidth="1px"
              borderColor={borderColor}
              textAlign="center"
            >
              <Text color={textColor} mb={4}>
                No reviews yet. Be the first to review this recipe!
              </Text>
              <Button
                colorScheme="blue"
                onClick={() => setShowReviewForm(true)}
              >
                Write a Review
              </Button>
            </Box>
          ) : (
            <VStack spacing={4} align="stretch">
              {reviews.map((review, index) => (
                <ScaleFade key={review.id} in={true} delay={index * 0.1}>
                  <ReviewCard
                    review={review}
                    onReply={handleReply}
                    onLike={handleLike}
                    onDislike={handleDislike}
                  />
                </ScaleFade>
              ))}
            </VStack>
          )}
        </VStack>
      </VStack>
    </Box>
  );
}
