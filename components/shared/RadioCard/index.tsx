import { RFC } from "@/types"
import { Radio, RadioCardProps } from "@mantine/core"
import styles from "./styles.module.css"

const RadioCard: RFC<RadioCardProps> = ({ children, ...props }) => {
  return (
    <Radio.Card className={styles.card} {...props}>
      {children}
    </Radio.Card>
  )
}

export default RadioCard
