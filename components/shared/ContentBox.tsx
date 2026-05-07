import { Container, ContainerProps } from "@mantine/core";
import { RFC } from "types";

const ContentBox: RFC<ContainerProps> = ({ children, ...props }) => {
  return <Container size={1200} {...props}>{children}</Container>;
};

export default ContentBox;
