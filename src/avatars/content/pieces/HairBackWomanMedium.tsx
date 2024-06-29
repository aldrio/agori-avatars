import { useAvatarPrefix } from "../../avatar/context";

function SvgHairBackWomanMedium(props: React.SVGProps<SVGSVGElement>) {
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
        d="M71.6496 36.793V48.017C71.6496 59.975 61.9556 69.667 49.9996 69.667H28.3496V36.793C28.3496 26.601 35.3936 18.053 44.8776 15.755C46.5196 15.355 48.2356 15.143 49.9996 15.143C55.9776 15.143 61.3896 17.567 65.3076 21.485C69.2256 25.403 71.6496 30.815 71.6496 36.793Z"
        fill={`url(#${prefix}hairColorPattern)`}
      />
      <path
        d="M71.6496 36.793V48.017C71.6496 59.975 61.9556 69.667 49.9996 69.667H28.3496V36.793C28.3496 26.601 35.3936 18.053 44.8776 15.755C46.5196 15.355 48.2356 15.143 49.9996 15.143C55.9776 15.143 61.3896 17.567 65.3076 21.485C69.2256 25.403 71.6496 30.815 71.6496 36.793Z"
        fill={`url(#${prefix}hairColorShadowPattern)`}
        fillOpacity={0.5}
      />
    </svg>
  );
}

export default SvgHairBackWomanMedium;
