import {
    Box,
    Grid,
    Button,
    Text,
    Stack,
    Container
} from '@chakra-ui/react';

const Calculator = () => {
    return (
        <Container maxW="400px" py={8}>
            <Stack gap={4}>
                <Box
                    w="100%"
                    bg="white"
                    borderRadius="xl"
                    boxShadow="xl"
                    p={6}
                >
                    {/* Display Screen */}
                    <Box
                        w="100%"
                        h="80px"
                        bg="gray.100"
                        borderRadius="lg"
                        p={4}
                        mb={4}
                        display="flex"
                        alignItems="center"
                        justifyContent="flex-end"
                    >
                        <Text
                            fontSize="3xl"
                            fontWeight="bold"
                            color="gray.800"
                            textAlign="right"
                            overflow="hidden"
                            whiteSpace="nowrap"
                        >
                            0
                        </Text>
                    </Box>

                    {/* Button Grid */}
                    <Grid templateColumns="repeat(4, 1fr)" gap={3}>
                        {/* Row 1 */}
                        <Button h="60px" colorScheme="red" fontSize="lg" fontWeight="bold">AC</Button>
                        <Button h="60px" colorScheme="red" fontSize="lg" fontWeight="bold"></Button>
                        {/* <Button h="60px" colorScheme="red" variant="outline" fontSize="lg" fontWeight="bold">C</Button> */}
                        {/* <Button h="60px" colorScheme="blue" fontSize="lg" fontWeight="bold">%</Button> */}
                        <Button h="60px" colorScheme="blue" fontSize="lg" fontWeight="bold"></Button>
                        <Button h="60px" colorScheme="blue" fontSize="lg" fontWeight="bold">÷</Button>

                        {/* Row 2 */}
                        <Button h="60px" bg="gray.200" fontSize="lg" fontWeight="bold">7</Button>
                        <Button h="60px" bg="gray.200" fontSize="lg" fontWeight="bold">8</Button>
                        <Button h="60px" bg="gray.200" fontSize="lg" fontWeight="bold">9</Button>
                        <Button h="60px" colorScheme="blue" fontSize="lg" fontWeight="bold">×</Button>

                        {/* Row 3 */}
                        <Button h="60px" bg="gray.200" fontSize="lg" fontWeight="bold">4</Button>
                        <Button h="60px" bg="gray.200" fontSize="lg" fontWeight="bold">5</Button>
                        <Button h="60px" bg="gray.200" fontSize="lg" fontWeight="bold">6</Button>
                        <Button h="60px" colorScheme="blue" fontSize="lg" fontWeight="bold">−</Button>

                        {/* Row 4 */}
                        <Button h="60px" bg="gray.200" fontSize="lg" fontWeight="bold">1</Button>
                        <Button h="60px" bg="gray.200" fontSize="lg" fontWeight="bold">2</Button>
                        <Button h="60px" bg="gray.200" fontSize="lg" fontWeight="bold">3</Button>
                        <Button h="60px" colorScheme="blue" fontSize="lg" fontWeight="bold">+</Button>

                        {/* Row 5 */}
                        <Button h="60px" bg="gray.200" fontSize="lg" fontWeight="bold">0</Button>
                        <Button h="60px" bg="gray.200" fontSize="lg" fontWeight="bold">±</Button>
                        <Button h="60px" bg="gray.200" fontSize="lg" fontWeight="bold"></Button>
                        {/* <Button h="60px" bg="gray.200" fontSize="lg" fontWeight="bold">.</Button> */}
                        <Button h="60px" colorScheme="green" fontSize="lg" fontWeight="bold">=</Button>
                    </Grid>
                </Box>
            </Stack>
        </Container>
    );
};

export default Calculator;