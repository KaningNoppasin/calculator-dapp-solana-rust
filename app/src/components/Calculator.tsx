import {
    Box,
    Grid,
    Button,
    Text,
    Stack,
    Container
} from '@chakra-ui/react';
import { useState } from 'react';

const Calculator = () => {

    const [operand1, setOperand1] = useState("");
    const [operator, setOperator] = useState("+");
    const [isClickOperator, setIsClickOperator] = useState(false);
    const [operand2, setOperand2] = useState("");

    const buttonOperandHandler = (key : string) => {
        if (!isClickOperator){
            setOperand1(prevOp => prevOp + key)
        }else{
            setOperand2(prevOp => prevOp + key)
        }
    }

    const buttonOperatorHandler = (key : string) => {
        setOperator(key)
        setIsClickOperator(prevOp => !prevOp)
    }

    const buttonClearHandler = () => {
        setOperand1("")
        setOperand2("")
        setOperator("")
        setIsClickOperator(false)
    }

    const buttonEqualHandler = () => {
        console.log(`${operand1} ${operator} ${operand2}`);
    }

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
                            {!isClickOperator ?
                                (operand1 === "" ? "0" : operand1) :
                                (operand2 === "" ? "0" : operand2)
                            }
                        </Text>
                    </Box>

                    {/* Button Grid */}
                    <Grid templateColumns="repeat(4, 1fr)" gap={3}>
                        {/* Row 1 */}
                        <Button h="60px" colorScheme="red" fontSize="lg" fontWeight="bold" onClick={buttonClearHandler}>AC</Button>
                        <Button h="60px" colorScheme="red" fontSize="lg" fontWeight="bold"></Button>
                        {/* <Button h="60px" colorScheme="red" variant="outline" fontSize="lg" fontWeight="bold">C</Button> */}
                        {/* <Button h="60px" colorScheme="blue" fontSize="lg" fontWeight="bold">%</Button> */}
                        <Button h="60px" colorScheme="blue" fontSize="lg" fontWeight="bold"></Button>
                        <Button h="60px" colorScheme="blue" fontSize="lg" fontWeight="bold" onClick={() => buttonOperatorHandler("÷")}>÷</Button>

                        {/* Row 2 */}
                        <Button h="60px" bg="gray.200" fontSize="lg" fontWeight="bold" onClick={() => buttonOperandHandler("7")}>7</Button>
                        <Button h="60px" bg="gray.200" fontSize="lg" fontWeight="bold" onClick={() => buttonOperandHandler("8")}>8</Button>
                        <Button h="60px" bg="gray.200" fontSize="lg" fontWeight="bold" onClick={() => buttonOperandHandler("9")}>9</Button>
                        <Button h="60px" colorScheme="blue" fontSize="lg" fontWeight="bold" onClick={() => buttonOperatorHandler("x")}>×</Button>

                        {/* Row 3 */}
                        <Button h="60px" bg="gray.200" fontSize="lg" fontWeight="bold" onClick={() => buttonOperandHandler("4")}>4</Button>
                        <Button h="60px" bg="gray.200" fontSize="lg" fontWeight="bold" onClick={() => buttonOperandHandler("5")}>5</Button>
                        <Button h="60px" bg="gray.200" fontSize="lg" fontWeight="bold" onClick={() => buttonOperandHandler("6")}>6</Button>
                        <Button h="60px" colorScheme="blue" fontSize="lg" fontWeight="bold" onClick={() => buttonOperatorHandler("-")}>−</Button>

                        {/* Row 4 */}
                        <Button h="60px" bg="gray.200" fontSize="lg" fontWeight="bold" onClick={() => buttonOperandHandler("1")}>1</Button>
                        <Button h="60px" bg="gray.200" fontSize="lg" fontWeight="bold" onClick={() => buttonOperandHandler("2")}>2</Button>
                        <Button h="60px" bg="gray.200" fontSize="lg" fontWeight="bold" onClick={() => buttonOperandHandler("3")}>3</Button>
                        <Button h="60px" colorScheme="blue" fontSize="lg" fontWeight="bold" onClick={() => buttonOperatorHandler("+")}>+</Button>

                        {/* Row 5 */}
                        <Button h="60px" bg="gray.200" fontSize="lg" fontWeight="bold" onClick={() => buttonOperandHandler("0")}>0</Button>
                        {/* <Button h="60px" bg="gray.200" fontSize="lg" fontWeight="bold">±</Button> */}
                        <Button h="60px" bg="gray.200" fontSize="lg" fontWeight="bold"></Button>
                        <Button h="60px" bg="gray.200" fontSize="lg" fontWeight="bold"></Button>
                        {/* <Button h="60px" bg="gray.200" fontSize="lg" fontWeight="bold">.</Button> */}
                        <Button h="60px" colorScheme="green" fontSize="lg" fontWeight="bold" onClick={buttonEqualHandler}>=</Button>
                    </Grid>
                </Box>
            </Stack>
        </Container>
    );
};

export default Calculator;