import React, { useState } from "react";
import Navbar from "../Components/Navbar";
import {
  Box,
  Button,
  Container,
  Heading,
  Input,
  useColorModeValue,
  useToast,
  VStack,
} from "@chakra-ui/react";
import { useProductStore } from "../store/Product";

const CreatePage = () => {
  const { createProduct } = useProductStore();
  const [newProduct, setnewProduct] = useState({
    name: "",
    price: "",
    image: "",
  });
  const toast = useToast();
  return (
    <>
      <Container
        maxW={"container.sm"}
        py={16}
        backgroundImage={
          "linear-gradient(rgba(0,0,0,0.5), rgba(0,0,0,0.5)), url('https://images.unsplash.com/photo-1503602642458-232111445657?auto=format&fit=crop&w=1350&q=80')"
        }
        backgroundSize="cover"
        backgroundPosition="center"
        backgroundRepeat="no-repeat"
        // minH="100vh"
        display="flex"
        alignItems="center"
        justifyContent="center"
        borderRadius="xl"
        marginTop={"10"}
      >
        <VStack spacing={8}>
          <Heading as={"h1"} size={"2xl"} textAlign={"center"} mb={8}>
            Create new Product
          </Heading>

          <Box
            w={"full"}
            bg={useColorModeValue("white", "gray.800")}
            p={6}
            rounded={"lg"}
            shadow={"md"}
          >
            <VStack spacing={4}>
              <Input
                placeholder="Product Name"
                name="name"
                value={newProduct.name}
                onChange={(e) =>
                  setnewProduct({
                    ...newProduct,
                    name: e.target.value,
                  })
                }
              />

              <Input
                placeholder="Product Price"
                name="Price"
                type="number"
                value={newProduct.price}
                onChange={(e) =>
                  setnewProduct({
                    ...newProduct,
                    price: e.target.value,
                  })
                }
              />

              <Input
                placeholder="Product Image URL"
                name="image"
                value={newProduct.image}
                onChange={(e) =>
                  setnewProduct({
                    ...newProduct,
                    image: e.target.value,
                  })
                }
              />

              <Button
                colorScheme="blue"
                w="full"
                // onClick={() => {
                //   console.log(newProduct);
                // }}
                onClick={async () => {
                  const { success, message } = await createProduct(newProduct);
                  // console.log("the message are ", success, message);
                  if (!success) {
                    toast({
                      title: "Error",
                      description: message,
                      status: "error",
                      duration: 3000,
                      isClosable: true,
                    });
                  } else {
                    toast({
                      title: "Success",
                      description: message,
                      status: "success",
                      duration: 3000,
                      isClosable: true,
                    });
                  }
                  if (success) {
                    setnewProduct({ name: "", price: "", image: "" });
                  }
                }}
              >
                Add Product
              </Button>
            </VStack>
          </Box>
        </VStack>
      </Container>
      {/* <Navbar /> */}
      {/* <div>CreatePage</div> */}
    </>
  );
};

export default CreatePage;
