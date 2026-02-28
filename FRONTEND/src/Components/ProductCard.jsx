import {
  Box,
  Button,
  Heading,
  HStack,
  IconButton,
  Image,
  Input,
  Modal,
  ModalBody,
  ModalCloseButton,
  ModalContent,
  ModalFooter,
  ModalHeader,
  ModalOverlay,
  Text,
  useDisclosure,
  useToast,
  VStack,
} from "@chakra-ui/react";
import React, { useState } from "react";
import { useProductStore } from "../store/Product";
import { FaRegEdit } from "react-icons/fa";
import { RiDeleteBin5Fill } from "react-icons/ri";

const ProductCard = ({ eachProduct }) => {
  const [updatedProduct, setupdatedProduct] = useState(eachProduct);
  const { deleteProduct, updateProduct } = useProductStore();
  const toast = useToast();
  const { isOpen, onOpen, onClose } = useDisclosure();
  // 3 VALUES : isOpen , onOpen , onClose
  // isOpen : boolean value tells whether the modal is open or closed (always false at the begining )
  // onOpen : function to open the modal (sets isOpen to true
  // onClose : function to close the modal (sets isOpen to false )
  return (
    <Box
      shadow={"1G"}
      rounded={"1G"}
      overflow={"hidden"}
      transition={"all 0.3s"}
      _hover={{ transform: "scale(1.05)", shadow: "2G" }}
    >
      <Image
        src={eachProduct.image}
        alt={eachProduct.name}
        h={48}
        w={"full"}
        objectFit={"cover"}
      />
      <Box p={4}>
        <Heading as={"h3"} size={"md"} mb={2}>
          {eachProduct.name}
        </Heading>

        <Text fontWeight={"bold"} fontSize={"xl"} color={"GrayText"} mb={4}>
          ${eachProduct.price}
        </Text>

        <HStack spacing={4}>
          <IconButton
            icon={<FaRegEdit />}
            aria-label="Edit product"
            colorScheme="blue"
            onClick={onOpen}
          />

          <IconButton
            icon={<RiDeleteBin5Fill />}
            aria-label="Delete Product"
            onClick={async () => {
              console.log("delete clicked");

              const { success, message } = await deleteProduct(eachProduct._id);

              toast({
                title: success ? "Product Deleted" : "Delete Failed",
                description: message,
                status: success ? "success" : "error",
                duration: 2000,
              });
            }}
            colorScheme="red"
          />
        </HStack>
      </Box>
      <Modal isOpen={isOpen} onClose={onClose}>
        <ModalOverlay />

        <ModalContent>
          <ModalHeader>Update Product</ModalHeader>
          <ModalCloseButton />
          <ModalBody>
            <VStack spacing={4}>
              <Input
                placeholder="Product Name"
                name="name"
                value={updatedProduct.name}
                onChange={(e) => {
                  setupdatedProduct({
                    ...updatedProduct,
                    name: e.target.value,
                  });
                }}
              />
              <Input
                placeholder="Price"
                name="price"
                value={updatedProduct.price}
                onChange={(e) => {
                  setupdatedProduct({
                    ...updatedProduct,
                    price: e.target.value,
                  });
                }}
              />
              <Input
                placeholder="Image URL"
                name="image"
                value={updatedProduct.image}
                onChange={(e) => {
                  setupdatedProduct({
                    ...updatedProduct,
                    image: e.target.value,
                  });
                }}
              />
            </VStack>
          </ModalBody>
          <ModalFooter>
            <Button
              colorScheme="blue"
              mr={3}
              onClick={async () => {
                // console.log(productIdValue._id);

                const { success, message } = await updateProduct(
                  eachProduct._id,
                  updatedProduct
                );

                if (!success) {
                  toast({
                    title: "Error",
                    description: message,
                    status: "error",
                    duration: 2000,
                    isClosable: true,
                  });
                } else {
                  toast({
                    title: "Success",
                    description: message,
                    status: "success",
                    duration: 2000,
                    isClosable: true,
                  });
                }
                onClose();
              }}
            >
              Update
            </Button>
            <Button variant={"ghost"} onClick={onClose}>
              Cancel
            </Button>
          </ModalFooter>
        </ModalContent>
      </Modal>
    </Box>
  );
};

export default ProductCard;
