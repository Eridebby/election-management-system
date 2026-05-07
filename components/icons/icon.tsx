import { RFC } from "@/types"
import { ComponentProps, SVGProps } from "react"

const icon = (Icon: RFC<Props>) => {
  return ({
    size = 24,
    fill = "currentcolor",
    viewBox="0 0 24 24",
    ...props
  }: ComponentProps<typeof Icon>) => (
    <Icon
      fill={fill}
      viewBox={viewBox}
      height={props.height ?? size}
      width={props.width ?? size}
      {...props}
    />
  )
}

export default icon

interface Props extends SVGProps<SVGSVGElement> {
  size?: number
}
