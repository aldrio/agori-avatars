import { useAvatarPrefix } from "../../avatar/context";

function SvgFacialHairSmallMustache(props: React.SVGProps<SVGSVGElement>) {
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
        d="M58.4415 57.7358H41.5581C41.5581 55.3164 43.5195 53.3552 45.9387 53.3552H54.0609C56.4803 53.3552 58.4415 55.3164 58.4415 57.7358Z"
        fill={`url(#${prefix}facialHairColorPattern)`}
      />
    </svg>
  );
}

export default SvgFacialHairSmallMustache;
