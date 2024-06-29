import { useAvatarPrefix } from "../../avatar/context";

function SvgHairBackLongBang(props: React.SVGProps<SVGSVGElement>) {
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
        d="M61.0858 47.7686H38.9138C34.4064 47.7686 30.7524 44.1146 30.7524 39.6072V34.318C30.7524 23.688 39.3698 15.0708 49.9998 15.0708C60.6298 15.0708 69.2472 23.688 69.2472 34.318V39.6072C69.2472 44.1146 65.5932 47.7686 61.0858 47.7686Z"
        fill={`url(#${prefix}hairColorPattern)`}
      />
      <path
        d="M61.0858 47.7686H38.9138C34.4064 47.7686 30.7524 44.1146 30.7524 39.6072V34.318C30.7524 23.688 39.3698 15.0708 49.9998 15.0708C60.6298 15.0708 69.2472 23.688 69.2472 34.318V39.6072C69.2472 44.1146 65.5932 47.7686 61.0858 47.7686Z"
        fill={`url(#${prefix}hairColorShadowPattern)`}
        fillOpacity={0.5}
      />
    </svg>
  );
}

export default SvgHairBackLongBang;
