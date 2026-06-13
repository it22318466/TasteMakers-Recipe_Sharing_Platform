// frontend/src/components/recipes/SocialShare.jsx
import {
  Box,
  HStack,
  IconButton,
  Tooltip,
  useColorModeValue,
  Menu,
  MenuButton,
  MenuList,
  MenuItem,
  Badge,
  Fade,
  ScaleFade,
  Text,
} from "@chakra-ui/react";
import {
  FaFacebook,
  FaTwitter,
  FaPinterest,
  FaShareAlt,
  FaBookmark,
  FaRegBookmark,
  FaLink,
  FaCopy,
  FaWhatsapp,
  FaEnvelope,
  FaEllipsisH,
} from "react-icons/fa";
import { useState } from "react";

const SocialShare = ({ recipe, onBookmark, isBookmarked }) => {
  const [copied, setCopied] = useState(false);
  const textColor = useColorModeValue("gray.600", "gray.400");

  const shareUrl = typeof window !== "undefined" ? window.location.href : "";
  const shareTitle = recipe?.title || "Check out this amazing recipe!";
  const shareDescription =
    recipe?.description || "Delicious recipe from TasteMakers";

  const handleCopyLink = async () => {
    try {
      await navigator.clipboard.writeText(shareUrl);
      setCopied(true);
      setTimeout(() => setCopied(false), 2000);
    } catch (err) {
      console.error("Failed to copy link:", err);
    }
  };

  const handleNativeShare = async () => {
    if (navigator.share) {
      try {
        await navigator.share({
          title: shareTitle,
          text: shareDescription,
          url: shareUrl,
        });
      } catch (err) {
        console.error("Error sharing:", err);
      }
    }
  };

  const shareToFacebook = () => {
    const url = `https://www.facebook.com/sharer/sharer.php?u=${encodeURIComponent(shareUrl)}&t=${encodeURIComponent(shareTitle)}`;
    window.open(url, "_blank", "width=600,height=400");
  };

  const shareToTwitter = () => {
    const url = `https://twitter.com/intent/tweet?text=${encodeURIComponent(shareTitle)}&url=${encodeURIComponent(shareUrl)}`;
    window.open(url, "_blank", "width=600,height=400");
  };

  const shareToPinterest = () => {
    const url = `https://pinterest.com/pin/create/button/?url=${encodeURIComponent(shareUrl)}&description=${encodeURIComponent(shareDescription)}`;
    window.open(url, "_blank", "width=600,height=400");
  };

  const shareToWhatsapp = () => {
    const url = `https://wa.me/?text=${encodeURIComponent(`${shareTitle} ${shareUrl}`)}`;
    window.open(url, "_blank");
  };

  const shareToEmail = () => {
    const url = `mailto:?subject=${encodeURIComponent(shareTitle)}&body=${encodeURIComponent(`${shareDescription}\n\n${shareUrl}`)}`;
    window.open(url, "_blank");
  };

  return (
    <Box>
      <HStack spacing={2}>
        <Tooltip label="Share" hasArrow>
          <IconButton
            icon={<FaShareAlt />}
            variant="ghost"
            color={textColor}
            onClick={handleNativeShare}
            _hover={{ color: "blue.500", transform: "scale(1.1)" }}
            transition="all 0.2s"
            aria-label="Share recipe"
          />
        </Tooltip>

        <Tooltip
          label={isBookmarked ? "Remove from bookmarks" : "Add to bookmarks"}
        >
          <IconButton
            icon={isBookmarked ? <FaBookmark /> : <FaRegBookmark />}
            variant="ghost"
            color={isBookmarked ? "red.500" : textColor}
            onClick={() => onBookmark && onBookmark(recipe.id)}
            _hover={{ transform: "scale(1.1)" }}
            transition="all 0.2s"
            aria-label="Bookmark recipe"
          />
        </Tooltip>

        <Menu>
          <MenuButton
            as={IconButton}
            icon={<FaEllipsisH />}
            variant="ghost"
            color={textColor}
            _hover={{ color: "blue.500", transform: "scale(1.1)" }}
            transition="all 0.2s"
            aria-label="More options"
          />
          <MenuList>
            <MenuItem onClick={handleCopyLink} icon={<FaCopy />}>
              {copied ? "Copied!" : "Copy Link"}
            </MenuItem>
            <MenuItem
              onClick={shareToFacebook}
              icon={<FaFacebook />}
              colorScheme="blue"
            >
              Share on Facebook
            </MenuItem>
            <MenuItem
              onClick={shareToTwitter}
              icon={<FaTwitter />}
              colorScheme="blue"
            >
              Share on Twitter
            </MenuItem>
            <MenuItem
              onClick={shareToPinterest}
              icon={<FaPinterest />}
              colorScheme="red"
            >
              Share on Pinterest
            </MenuItem>
            <MenuItem
              onClick={shareToWhatsapp}
              icon={<FaWhatsapp />}
              colorScheme="green"
            >
              Share on WhatsApp
            </MenuItem>
            <MenuItem
              onClick={shareToEmail}
              icon={<FaEnvelope />}
              colorScheme="blue"
            >
              Share via Email
            </MenuItem>
          </MenuList>
        </Menu>
      </HStack>
    </Box>
  );
};

export default SocialShare;
