import { Anchor, Text } from "@mantine/core"
import Link from "next/link"
import { ComponentProps } from "react"

const getCrumbs = (
  paths: IPath[],
  options: IOptions = {}
) => {
  const { baseUrl = "", style = {}, styles = {} } = options
  return paths.map((item, index, items) =>
    index + 1 === items.length ? (
      <Text
        key={index}
        c={"#226422"}
        fw={600}
        {...{ ...style, ...styles.inactive }}
      >
        {item.title}
      </Text>
    ) : (
      <Anchor
        key={index}
        component={Link}
        href={baseUrl + item.href}
        c={"#98A2B3"}
        fw={500}
        {...{ ...style, ...styles.active }}
      >
        {item.title}
      </Anchor>
    )
  )
}

export default getCrumbs

interface IPath {
  title: string
  href: string
}

type TextProps = ComponentProps<typeof Text>

interface IOptions {
  baseUrl?: string
  style?: TextProps
  styles?: {
    inactive?: TextProps
    active?: TextProps
  }
}
