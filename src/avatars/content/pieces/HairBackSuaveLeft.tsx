import { useAvatarPrefix } from "../../avatar/context";

function SvgHairBackSuaveLeft(props: React.SVGProps<SVGSVGElement>) {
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
        d="M61.2222 47.7686H38.7776C34.2702 47.7686 30.6162 44.1146 30.6162 39.6072V34.4544C30.6162 23.749 39.2946 15.0708 50 15.0708C60.7052 15.0708 69.3836 23.749 69.3836 34.4544V39.6072C69.3836 44.1146 65.7296 47.7686 61.2222 47.7686Z"
        fill={`url(#${prefix}hairColorPattern)`}
      />
      <path
        d="M61.2222 47.7686H38.7776C34.2702 47.7686 30.6162 44.1146 30.6162 39.6072V34.4544C30.6162 23.749 39.2946 15.0708 50 15.0708C60.7052 15.0708 69.3836 23.749 69.3836 34.4544V39.6072C69.3836 44.1146 65.7296 47.7686 61.2222 47.7686Z"
        fill={`url(#${prefix}hairColorShadowPattern)`}
        fillOpacity={0.5}
      />
    </svg>
  );
}

export default SvgHairBackSuaveLeft;
