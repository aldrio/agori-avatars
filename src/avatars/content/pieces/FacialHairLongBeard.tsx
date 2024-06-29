import { useAvatarPrefix } from "../../avatar/context";

function SvgFacialHairLongBeard(props: React.SVGProps<SVGSVGElement>) {
  const prefix = useAvatarPrefix();
  return (
    <svg
      width={100}
      height={100}
      viewBox="0 0 100 100"
      fill="none"
      xmlns="http://www.w3.org/2000/svg"
      {...props}
    >
      <path
        fillRule="evenodd"
        clipRule="evenodd"
        d="M60.292 55.4778C61.1548 52.5088 63.8953 50.3389 67.1427 50.3389V75.0845C67.1427 79.0241 63.9491 82.2177 60.0095 82.2177H39.9901C36.0505 82.2177 32.8569 79.0241 32.8569 75.0845V50.3389C36.1042 50.3389 38.8446 52.5086 39.7075 55.4775C40.5015 54.6663 41.6086 54.1629 42.8333 54.1629H57.1659C58.3908 54.1629 59.498 54.6665 60.292 55.4778ZM60.0095 58.5365H39.9901V60.1345C39.9901 62.5573 41.9541 64.5213 44.3769 64.5213H55.6227C58.0455 64.5213 60.0095 62.5573 60.0095 60.1345V58.5365Z"
        fill={`url(#${prefix}facialHairColorPattern)`}
      />
    </svg>
  );
}

export default SvgFacialHairLongBeard;
