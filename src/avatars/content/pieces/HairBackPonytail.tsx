import { useAvatarPrefix } from "../../avatar/context";

function SvgHairBackPonytail(props: React.SVGProps<SVGSVGElement>) {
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
        d="M76.361 73.355V27.858C76.361 22.0284 71.6352 17.3024 65.8054 17.3024C59.9758 17.3024 55.25 22.0284 55.25 27.858V52.244C55.25 63.9032 64.7016 73.355 76.361 73.355Z"
        fill={`url(#${prefix}hairColorPattern)`}
      />
      <path
        d="M76.361 73.355V27.858C76.361 22.0284 71.6352 17.3024 65.8054 17.3024C59.9758 17.3024 55.25 22.0284 55.25 27.858V52.244C55.25 63.9032 64.7016 73.355 76.361 73.355Z"
        fill={`url(#${prefix}hairColorShadowPattern)`}
        fillOpacity={0.5}
      />
      <path
        d="M76.361 73.355V27.858C76.361 22.0284 71.6352 17.3024 65.8054 17.3024C59.9758 17.3024 55.25 22.0284 55.25 27.858V52.244C55.25 63.9032 64.7016 73.355 76.361 73.355Z"
        fill={`url(#${prefix}hairColorShadowPattern)`}
        fillOpacity={0.5}
      />
      <path
        d="M63.4894 47.7646H36.511C32.0036 47.7646 28.3496 44.1106 28.3496 39.6032V36.7172C28.3496 24.76 38.043 15.0668 50.0002 15.0668C61.9576 15.0668 71.6508 24.76 71.6508 36.7172V39.6032C71.6508 44.1106 67.9968 47.7646 63.4894 47.7646Z"
        fill={`url(#${prefix}hairColorPattern)`}
      />
      <path
        d="M63.4894 47.7646H36.511C32.0036 47.7646 28.3496 44.1106 28.3496 39.6032V36.7172C28.3496 24.76 38.043 15.0668 50.0002 15.0668C61.9576 15.0668 71.6508 24.76 71.6508 36.7172V39.6032C71.6508 44.1106 67.9968 47.7646 63.4894 47.7646Z"
        fill={`url(#${prefix}hairColorShadowPattern)`}
        fillOpacity={0.5}
      />
    </svg>
  );
}

export default SvgHairBackPonytail;
