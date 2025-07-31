import { Heading, HStack, Image, Text, VStack } from "@chakra-ui/react";
import { FontAwesomeIcon } from "@fortawesome/react-fontawesome";
import { faArrowRight } from "@fortawesome/free-solid-svg-icons";
import React from "react";

const Card = ({ title, description, imageSrc }) => {
  // Implement the UI for the Card component according to the instructions.
  // You should be able to implement the component with the elements imported above.
  // Feel free to import other UI components from Chakra UI if you wish to.
  return (
    <VStack spacing={4}
      bg="white"
      borderRadius="md"
      boxShadow="md"
      alignItems="flex-start"
      overflow="hidden"
    >
      <Image src={imageSrc} w="100%" objectFit="cover"/>
      <Heading pl={4} size="md" color="black">{title}</Heading>
      <Text pl={4} color="gray.500">{description}</Text>
      <HStack spacing={2} pb={4}>
        <Text pl={4} color="black">See more</Text>
        <FontAwesomeIcon icon={faArrowRight} size="1x" color="black" />
      </HStack>
    </VStack>
  );
};

export default Card;
