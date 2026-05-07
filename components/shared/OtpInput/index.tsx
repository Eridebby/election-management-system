import { Group, Box } from "@mantine/core"
import { OTPInput, SlotProps } from "input-otp"
import styles from "./style.module.css"
import { RFC } from "types"

// OtpInput component
const OtpInput: RFC<OtpInputProps> = ({
  maxLength = 6,
  align = 'center',
  onChange,
}) => {
  return (
    <OTPInput
      onChange={onChange}
      maxLength={maxLength}
      containerClassName={`${styles.container} ${styles[align]}`}
      style={{backgroundColor: 'red'}}
      render={({ slots }) => (
        <Group gap="xs">
          {slots.map((slot, idx) => (
            <Slot key={idx} {...slot} />
          ))}

          {/* First 3 slots */}
          {/* <div className={styles.flex}>
              {slots.slice(0, 3).map((slot, idx) => (
                <Slot key={idx} {...slot} />
              ))}
          </div> */}

          {/* Dash separator */}
          {/* <FakeDash /> */}

          {/* Last 3 slots */}
          {/* <div className={styles.flex}>
              {slots.slice(3).map((slot, idx) => (
                <Slot key={idx} {...slot} />
              ))}
          </div> */}
        </Group>
      )}
    />
  )
}

export default OtpInput

interface OtpInputProps {
  maxLength: number
  onChange: React.Dispatch<React.SetStateAction<string>>
  align?: 'left' | 'center' | 'right'
}

// Slot component
const Slot = ({ char, hasFakeCaret, isActive }: SlotProps) => {
  return (
    <Box className={`${styles.slot} ${isActive ? styles.active : ""}`}>
      {char !== null && <div>{char}</div>}
      {hasFakeCaret && <FakeCaret />}
    </Box>
  )
}

// FakeCaret component to emulate a blinking caret
const FakeCaret = () => {
  return (
    <div className={styles.fakeCaretWrapper}>
      <div className={styles.fakeCaret}></div>
    </div>
  )
}

// FakeDash component for a visual separator
const FakeDash = () => {
  return (
    <div className={styles.fakeDashWrapper}>
      <div className={styles.fakeDash}></div>
    </div>
  )
}
