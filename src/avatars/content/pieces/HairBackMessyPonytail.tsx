import { useAvatarPrefix } from "../../avatar/context";

function SvgHairBackMessyPonytail(props: React.SVGProps<SVGSVGElement>) {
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
        d="M44.5995 67.7061V59.2457H38.8603C35.6907 59.2457 33.1213 61.8145 33.1213 64.9839C33.1211 70.7871 33.1211 73.5181 33.1211 73.5181H38.7875C41.9973 73.5181 44.5995 70.9161 44.5995 67.7061Z"
        fill={`url(#${prefix}hairColorPattern)`}
      />
      <path
        d="M63.4894 47.4395H36.511C32.0036 47.4395 28.3496 43.7855 28.3496 39.2781V36.3921C28.3496 24.4349 38.043 14.7417 50.0002 14.7417C61.9576 14.7417 71.6508 24.4349 71.6508 36.3921V39.2781C71.6508 43.7855 67.9968 47.4395 63.4894 47.4395Z"
        fill={`url(#${prefix}hairColorPattern)`}
      />
      <path
        d="M44.5995 67.7061V59.2457H38.8603C35.6907 59.2457 33.1213 61.8145 33.1213 64.9839C33.1211 70.7871 33.1211 73.5181 33.1211 73.5181H38.7875C41.9973 73.5181 44.5995 70.9161 44.5995 67.7061Z"
        fill={`url(#${prefix}hairColorShadowPattern)`}
        fillOpacity={0.5}
      />
      <path
        d="M63.4894 47.4395H36.511C32.0036 47.4395 28.3496 43.7855 28.3496 39.2781V36.3921C28.3496 24.4349 38.043 14.7417 50.0002 14.7417C61.9576 14.7417 71.6508 24.4349 71.6508 36.3921V39.2781C71.6508 43.7855 67.9968 47.4395 63.4894 47.4395Z"
        fill={`url(#${prefix}hairColorShadowPattern)`}
        fillOpacity={0.5}
      />
    </svg>
  );
}

export default SvgHairBackMessyPonytail;
