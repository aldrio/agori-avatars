import { useAvatarPrefix } from "../../avatar/context";

function SvgHairFrontMiddlePart(props: React.SVGProps<SVGSVGElement>) {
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
        d="M71.6505 35.9438H66.0415C62.7877 35.9438 60.1499 33.306 60.1499 30.0522V18.5216C66.5015 18.5216 71.6505 23.6706 71.6505 30.0222V35.9438Z"
        fill={`url(#${prefix}hairColorPattern)`}
      />
      <path
        d="M71.65 35.9438H66.041C62.7872 35.9438 60.1494 33.306 60.1494 30.0522V18.5216C66.501 18.5216 71.65 23.6706 71.65 30.0222V35.9438Z"
        fill={`url(#${prefix}hairColorShadowPattern)`}
        fillOpacity={0.5}
      />
      <path
        d="M28.3477 35.9438H33.9567C37.2105 35.9438 39.8483 33.306 39.8483 30.0522V18.5216C33.4967 18.5216 28.3477 23.6706 28.3477 30.0222V35.9438Z"
        fill={`url(#${prefix}hairColorPattern)`}
      />
      <path
        d="M28.3477 35.9438H33.9567C37.2105 35.9438 39.8483 33.306 39.8483 30.0522V18.5216C33.4967 18.5216 28.3477 23.6706 28.3477 30.0222V35.9438Z"
        fill={`url(#${prefix}hairColorShadowPattern)`}
        fillOpacity={0.5}
      />
      <path
        d="M61.2121 13.0681H54.2377C52.5325 13.0681 51.0087 13.8443 49.9999 15.0623C48.9911 13.8443 47.4673 13.0681 45.7621 13.0681H38.7877C31.3461 13.0681 25.3135 19.1007 25.3135 26.5425V33.5015H41.2621C45.0195 33.5015 48.2911 31.4281 49.9999 28.3641C51.7087 31.4281 54.9803 33.5015 58.7377 33.5015H74.6865V26.5425C74.6865 19.1007 68.6537 13.0681 61.2121 13.0681Z"
        fill={`url(#${prefix}hairColorPattern)`}
      />
    </svg>
  );
}

export default SvgHairFrontMiddlePart;
