import { Flex } from "@mantine/core";
import SigninForm from "../_components/SigninForm";

const Signup = () => {
  return (
    <Flex>
      <Flex flex={1} align={"center"} justify={"center"} bg={"#F7F7F7"} px={20}>
        <SigninForm />
      </Flex>
    </Flex>
  );
};

export default Signup;
