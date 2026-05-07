import {
  Box,
  Burger,
  Button,
  Flex,
  Group,
  Indicator,
  Text,
  TextInput,
} from "@mantine/core";
import Link from "next/link";
import ContentBox from "@/components/shared/ContentBox";
import { LuSearch, LuShoppingCart } from "react-icons/lu";
import Logo from "@/public/images/brand/logo.svg";
import { RFC } from "types";
import Image from "next/image";
// import useCart from "@/hooks/useCart"
import { usePathname } from "next/navigation";
import React from "react";

const Header: RFC<HeaderProps> = ({ navbarOpened, toggleNavbar, openCart }) => {
  // const { cartItems } = useCart()
  // const cartItemCount = cartItems.length
  const pathname = usePathname();

  const route = (href: string) => {
    return {
      href,
      c: href === pathname ? "green" : "black",
    };
  };

  const linkProps = {
    variant: "transparent",
    c: "black",
    fz: 16,
    fw: 400,
    px: 0,
    radius: 0,
  };

  return (
    <ContentBox>
      <Flex
        direction={{ base: "row-reverse", md: "unset" }}
        align="center"
        justify="space-between"
      >
        <Burger
          opened={navbarOpened}
          onClick={toggleNavbar}
          hiddenFrom="md"
          size="sm"
          mr={10}
        />

        <Link href={"/"}>
          <Image src={Logo} alt="logo" width={148.6} height={40} />
        </Link>

        <Box hidden display={{ md: "contents" }}>
          <Group gap={20}>
            <Button component={Link} href="/" children="Home" {...linkProps} />
            <Button
              component={Link}
              href="/market"
              children="Shop"
              {...linkProps}
            />
            <Button
              component={Link}
              href="#"
              children="About Us"
              {...linkProps}
            />
            <Button
              component={Link}
              href="#"
              children="Contact"
              {...linkProps}
            />
          </Group>

          <Group gap={40}>
            <TextInput
              placeholder="Search for products..."
              leftSection={<LuSearch size={20} />}
              variant="filled"
              w="340px"
              radius="12px"
              styles={{
                input: {
                  height: 44,
                },
              }}
            />

            <Button
              onClick={openCart}
              children="My Cart"
              variant="subtle"
              c="black"
              leftSection={
                <Indicator
                  // label={cartItemCount}
                  // disabled={cartItemCount === 0}
                  position="top-start"
                  size={14}
                  offset={-1}
                  radius={9999}
                  inline
                  styles={{
                    indicator: {
                      // height: 18,
                      // transform: "translateY(10px)",
                    },
                  }}
                >
                  <LuShoppingCart />
                </Indicator>
              }
            />
          </Group>
        </Box>
      </Flex>
    </ContentBox>
  );
};

export default Header;

interface HeaderProps {
  navbarOpened: boolean;
  toggleNavbar: () => void;
  openCart: () => void;
}
