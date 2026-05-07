import { Flex } from "@mantine/core";
import SignupForm from "../_components/SignupForm";

const Signup = () => {
  return (
    <Flex>
      <Flex
        flex={1}
        align={"center"}
        justify={"center"}
        bg={"#F7F7F7"}
        py={100}
        px={20}
      >
        <SignupForm />
      </Flex>
    </Flex>
  );
};

export default Signup;
