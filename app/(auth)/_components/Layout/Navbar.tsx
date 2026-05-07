import { Button, Stack, TextInput, UnstyledButton } from "@mantine/core";
import ContentBox from "@/components/shared/ContentBox";
import Link from "next/link";
import { LuSearch, LuShoppingCart } from "react-icons/lu";
import { HiOutlineUser } from "react-icons/hi2";
import classes from "@/app/_components/HomeLayout/Navbar.module.css";
import { RFC } from "types";

const Navbar: RFC<NavbarProps> = ({ openCart }) => {
  return (
    <ContentBox mx={"unset"} p={10}>
      <TextInput
        placeholder="Search for products..."
        leftSection={<LuSearch size={20} />}
        variant="filled"
        radius="12px"
        mb={20}
        styles={{
          input: {
            height: 44,
          },
        }}
      />

      <Stack gap={16}>
        <UnstyledButton
          component={Link}
          href="/"
          children="Home"
          className={classes.control}
        />
        <UnstyledButton
          component={Link}
          href="#"
          children="Shop"
          className={classes.control}
        />
        <UnstyledButton
          onClick={openCart}
          children="My Cart"
          className={classes.control}
        />
        <UnstyledButton
          component={Link}
          href="#"
          children="About Us"
          className={classes.control}
        />
        <UnstyledButton
          component={Link}
          href="#"
          children="Contact"
          className={classes.control}
        />
      </Stack>
    </ContentBox>
  );
};

export default Navbar;

interface NavbarProps {
  openCart: () => void;
}
