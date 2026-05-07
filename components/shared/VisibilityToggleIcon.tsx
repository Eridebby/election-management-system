import { LuEye, LuEyeOff } from "react-icons/lu";

const VisibilityToggleIcon = ({ reveal }: { reveal: boolean }) =>
  reveal ? (
    <LuEyeOff size={20} color="#929292" />
  ) : (
    <LuEye size={20} color="#929292" />
  );

  export default VisibilityToggleIcon