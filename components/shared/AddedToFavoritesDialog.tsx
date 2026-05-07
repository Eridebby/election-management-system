import { RFC } from "@/types";
import {
  ActionIcon,
  Button,
  Card,
  Divider,
  Flex,
  Stack,
  Text,
} from "@mantine/core";
import { HiMiniXMark } from "react-icons/hi2";
import { RiHeart3Fill } from "react-icons/ri";

const AddedToFavoritesDialog: RFC<AddedToFavoritesDialogProps> = ({
  color = "#04802E",
  closeDialog,
}) => {
  return (
    <Card p={20} maw={568} styles={{ root: { borderLeft: `6px solid ${color}` } }}>
      <Flex gap={16}>
        <ActionIcon
          color={color}
          variant="light"
          radius={"md"}
          style={{ border: "1px solid #B5E3C4" }}
        >
          <RiHeart3Fill size={16} />
        </ActionIcon>

        <Stack gap={16} flex={1}>
          <Stack gap={4}>
            <Text fw={600}>Item added to favorites</Text>
            <Text size="14px" c={"#475367"}>
              View your saved items
            </Text>
          </Stack>

          <Flex gap={8}>
            <Button
              onClick={closeDialog}
              color={color}
              h={36}
              radius={"md"}
              style={{ border: "1px solid #D0D5DD" }}
            >
              View Saved Items
            </Button>
          </Flex>
        </Stack>

        <Divider orientation="vertical" />

        <ActionIcon onClick={closeDialog} variant="subtle">
          <HiMiniXMark size={24} color="black" />
        </ActionIcon>
      </Flex>
    </Card>
  );
};

export default AddedToFavoritesDialog;

interface AddedToFavoritesDialogProps {
  color?: string;
  closeDialog: () => void;
}
