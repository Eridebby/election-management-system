import { RFC } from "@/types"
import {
  ActionIcon,
  Box,
  Button,
  Card,
  Divider,
  Flex,
  Modal,
  Stack,
  Text,
} from "@mantine/core"
import { IconType } from "react-icons"
import { HiMiniXMark } from "react-icons/hi2"
import { RiHeart3Fill } from "react-icons/ri"

const Dialog: RFC<Props> = ({
  opened,
  title,
  children,
  color = "140, 94%, 26%",
  closeBtnLabel,
  confirmBtnLabel,
  close,
  onClose,
  onConfirm,
  ...props
}) => {
  const hsl = (color: string, alpha?: number) =>
    `hsl(${color}${alpha ? `, ${alpha}` : ""})`

  const handleClose = () => {
    close()
    onClose && onClose()
  }

  const handleConfirm = () => {
    close()
    onConfirm && onConfirm()
  }

  return (
    <Modal
      opened={opened}
      onClose={close}
      size={568}
      withCloseButton={false}
      styles={{ body: { padding: 0 } }}
      overlayProps={{
        backgroundOpacity: 0.55,
        blur: 3,
      }}
      centered
      zIndex={9999}
    >
      <Card
        p={20}
        maw={568}
        styles={{ root: { borderLeft: `6px solid ${hsl(color)}` } }}
      >
        <Flex gap={16}>
          <ActionIcon
            size={32}
            color={hsl(color)}
            variant="light"
            radius={"md"}
            style={{ border: `1px solid ${hsl(color, 0.2)}` }}
          >
            {props.icon ? <props.icon size={16} /> : <RiHeart3Fill size={16} />}
          </ActionIcon>

          <Stack gap={16} flex={1}>
            <Stack gap={4}>
              {title && (
                <Text fw={600} c={"#101928"}>
                  {title}
                </Text>
              )}
              {children && (
                <Box fz={14} c={"#475367"}>
                  {children}
                </Box>
              )}
            </Stack>

            <Flex gap={8}>
              <Button
                onClick={handleConfirm}
                color={hsl(color)}
                h={36}
                px={16}
                radius={"md"}
              >
                {confirmBtnLabel ?? "Confirm"}
              </Button>

              <Button
                variant="outline"
                onClick={handleClose}
                c={"black"}
                h={36}
                px={16}
                radius={"md"}
                style={{ border: "1px solid #D0D5DD" }}
              >
                {closeBtnLabel ?? "Cancel"}
              </Button>
            </Flex>
          </Stack>

          <Divider orientation="vertical" color="#F0F2F5" />
          <ActionIcon color={hsl(color)} onClick={handleClose} variant="subtle">
            <HiMiniXMark size={24} color="black" />
          </ActionIcon>
        </Flex>
      </Card>
    </Modal>
  )
}

export default Dialog

interface Props {
  title?: string
  description?: string
  color?: `${number}, ${number}%, ${number}%`
  opened: boolean
  icon?: IconType
  close: () => void
  onClose?: () => void
  onConfirm?: () => void
  confirmBtnLabel?: string
  closeBtnLabel?: string
}
