import { useAvatarPrefix } from "../../avatar/context";

function SvgHairBackMiddlePart(props: React.SVGProps<SVGSVGElement>) {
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
        d="M63.4894 47.7686H36.511C32.0036 47.7686 28.3496 44.1146 28.3496 39.6072V36.7212C28.3496 24.764 38.043 15.0708 50.0002 15.0708C61.9576 15.0708 71.6508 24.764 71.6508 36.7212V39.6072C71.6508 44.1146 67.9968 47.7686 63.4894 47.7686Z"
        fill={`url(#${prefix}hairColorPattern)`}
      />
      <path
        d="M63.4894 47.7686H36.511C32.0036 47.7686 28.3496 44.1146 28.3496 39.6072V36.7212C28.3496 24.764 38.043 15.0708 50.0002 15.0708C61.9576 15.0708 71.6508 24.764 71.6508 36.7212V39.6072C71.6508 44.1146 67.9968 47.7686 63.4894 47.7686Z"
        fill={`url(#${prefix}hairColorShadowPattern)`}
        fillOpacity={0.5}
      />
    </svg>
  );
}

export default SvgHairBackMiddlePart;
