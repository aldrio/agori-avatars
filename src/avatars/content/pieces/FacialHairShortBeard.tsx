import { useAvatarPrefix } from "../../avatar/context";

function SvgFacialHairShortBeard(props: React.SVGProps<SVGSVGElement>) {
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
        d="M60.2925 55.4733C61.1558 52.5051 63.8959 50.3359 67.1427 50.3359V64.5005C67.1427 68.4399 63.9491 71.6335 60.0095 71.6335H39.9901C36.0505 71.6335 32.8569 68.4399 32.8569 64.5005V50.3359C36.1036 50.3359 38.8437 52.5049 39.7071 55.473C40.5011 54.6615 41.6084 54.1579 42.8333 54.1579H57.1659C58.391 54.1579 59.4985 54.6616 60.2925 55.4733ZM60.0095 58.5315H39.9901V60.1315C39.9901 62.5543 41.9541 64.5183 44.3769 64.5183H55.6227C58.0455 64.5183 60.0095 62.5543 60.0095 60.1315V58.5315Z"
        fill={`url(#${prefix}facialHairColorPattern)`}
      />
    </svg>
  );
}

export default SvgFacialHairShortBeard;
