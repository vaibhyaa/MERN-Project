import {
  Box,
  Button,
  Container,
  Flex,
  HStack,
  Text,
  useColorMode,
  useColorModeValue,
} from "@chakra-ui/react";
import { Link } from "react-router-dom";
import { CiSquarePlus } from "react-icons/ci";
import { FaBabyCarriage } from "react-icons/fa";

const Navbar = () => {
  // this hook is from chukra ui lib
  const { colorMode, toggleColorMode } = useColorMode();

  return (
    <Box
      display={"flex"}
      alignItems={"center"}
      justify="space-between"
      w="100%"
      bgGradient="linear(to-r, blue.50, teal.100, purple.50)"
      backdropFilter="blur(12px)"
      borderBottom="1px solid"
      borderColor={useColorModeValue("gray.200", "gray.700")}
      boxShadow="sm"
      position="sticky"
      top="0"
      zIndex="1000"
    >
      <Container
        // w="100%"
        // bg={useColorModeValue("gray.100", "gray.900")}
        //--------------------------------------------------------
        // maxW="1240px"
        // px={4}
        // py={3}
        // boxShadow="md"
        // borderRadius="md"
        // position="sticky"
        // top={0}
        // zIndex={10}
        // bgGradient="linear(to-r, blue.100, teal.100)"
        // color="white"
        //--------------------------------------------------------
        maxW="7xl"
        px={{ base: 7, md: 10 }}
        py={4}
      >
        <Flex
          h={19}
          // mx="auto"
          alignItems={"center"}
          justify="space-between"
          flexDir={{ base: "column", sm: "row" }}
        >
          {/* Logo / Brand */}
          <FaBabyCarriage />
          <Text
            fontSize={{ base: "30px", md: "35px" }}
            fontWeight="extrabold"
            textTransform="uppercase"
            bgGradient="linear(to-r, cyan.400, blue.500)"
            bgClip="text"
            mx="auto" // 👈 This centers horizontally
            display="flex"
            alignItems="center"
            gap={2}
          >
            <Link to="/">Product Store 🧺</Link>
          </Text>

          {/* Buttons */}
          <HStack spacing={4} alignItems={"center"} mt={{ base: 3, sm: 0 }}>
            <Link to="/Create">
              <Button
                size="lg"
                rounded="full"
                px={4}
                bg="blue.400"
                color="white"
                _hover={{ bg: "blue.500", transform: "scale(1.05)" }}
                transition="all 0.2s ease"
                shadow="md"
              >
                <CiSquarePlus fontSize="20px" />
              </Button>
            </Link>
            <Button
              onClick={toggleColorMode}
              size="lg"
              rounded="full"
              px={4}
              bg="blue.400"
              color="white"
              _hover={{ bg: "blue.500", transform: "scale(1.05)" }}
              transition="all 0.2s ease"
              shadow="md"
            >
              {colorMode === "light" ? "🌙" : "☀️"}
            </Button>
          </HStack>
        </Flex>
      </Container>
    </Box>
  );
};

export default Navbar;
