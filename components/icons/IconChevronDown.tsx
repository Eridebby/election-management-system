import { type SVGProps } from "react";
import icon from "./icon";

const IconChevronDown = (props: SVGProps<SVGSVGElement>) => {
  return (
    <svg xmlns="http://www.w3.org/2000/svg" {...props}>
      <path d="m2.815 8.728 7.814 7.355a2 2 0 0 0 2.742 0l7.814-7.355a1 1 0 0 0-1.37-1.456L12 14.627 4.185 7.272a1 1 0 0 0-1.37 1.456" />
    </svg>
  );
};

export default icon(IconChevronDown);
