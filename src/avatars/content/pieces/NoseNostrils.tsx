import { useAvatarPrefix } from "../../avatar/context";

function SvgNoseNostrils(props: React.SVGProps<SVGSVGElement>) {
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
        d="M48.614 53.2314H47.2104C47.2104 52.8456 47.5243 52.5297 47.9122 52.5297C48.3001 52.5297 48.614 52.8456 48.614 53.2314Z"
        fill={`url(#${prefix}skinColorPattern)`}
      />
      <path
        d="M52.7898 53.231H51.3862C51.3862 52.8451 51.7001 52.5292 52.088 52.5292C52.4759 52.5292 52.7898 52.8451 52.7898 53.231Z"
        fill={`url(#${prefix}skinColorPattern)`}
      />
      <path
        d="M48.614 53.2314H47.2104C47.2104 52.8456 47.5243 52.5297 47.9122 52.5297C48.3001 52.5297 48.614 52.8456 48.614 53.2314Z"
        fill={`url(#${prefix}skinColorShadowPattern)`}
        fillOpacity={0.5}
      />
      <path
        d="M52.7898 53.231H51.3862C51.3862 52.8451 51.7001 52.5292 52.088 52.5292C52.4759 52.5292 52.7898 52.8451 52.7898 53.231Z"
        fill={`url(#${prefix}skinColorShadowPattern)`}
        fillOpacity={0.5}
      />
    </svg>
  );
}

export default SvgNoseNostrils;
