import { RFC } from "@/types"
import { Card } from "@mantine/core"

const Dot: RFC<Props> = ({ size = 4, color = "#000" }) => {
  return <Card bg={color} h={size} w={size} radius={999999999999} p={0} />
}

export default Dot

interface Props {
  size?: number
  color?: string
}
