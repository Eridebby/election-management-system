import { type SVGProps } from "react";
import icon from "./icon";

const IconChevronRight = (props: SVGProps<SVGSVGElement>) => {
  return (
    <svg xmlns="http://www.w3.org/2000/svg" {...props}>
      <path d="M16.083 13.37a2 2 0 0 0 0-2.74L8.728 2.814a1 1 0 1 0-1.456 1.37L14.627 12l-7.355 7.815a1 1 0 0 0 1.456 1.37z" />
    </svg>
  );
};

export default icon(IconChevronRight);
