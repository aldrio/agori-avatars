import { useAvatarPrefix } from "../../avatar/context";

function SvgHatFlappy(props: React.SVGProps<SVGSVGElement>) {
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
      <g clipPath={`url(#${prefix}clip0)`}>
        <path
          d="M66.0521 13.2048H33.9473C30.4423 13.2048 27.6011 16.0462 27.6011 19.551V38.6636H72.3985V19.551C72.3985 16.0462 69.5571 13.2048 66.0521 13.2048Z"
          fill={`url(#${prefix}hatColorPattern)`}
        />
        <path
          d="M20.1997 38.6641H27.6011V31.2627L20.1997 38.6641Z"
          fill={`url(#${prefix}hatColorPattern)`}
        />
        <path
          d="M79.7998 38.6636H72.3984V31.2622L79.7998 38.6636Z"
          fill={`url(#${prefix}hatColorPattern)`}
        />
        <path
          d="M72.3985 28.8843H27.6011V31.2627H72.3985V28.8843Z"
          fill={`url(#${prefix}hatColorShadowPattern)`}
          fillOpacity={0.5}
        />
        <path
          d="M55.0917 24.0181H44.9077V20.0167H55.0917V24.0181Z"
          fill={`url(#${prefix}hatColorShadowPattern)`}
          fillOpacity={0.5}
        />
        <mask
          id={`${prefix}hairBackMask`}
          mask-type="alpha"
          maskUnits="userSpaceOnUse"
          x={0}
          y={38}
          width={100}
          height={112}
        >
          <path
            d="M0 52.1646C0 52.1646 17.5406 43.9212 19.3737 42.4214C21.2068 40.9216 22.4284 38.0001 22.4284 38.0001L77.574 38C77.574 38 78.8072 40.9214 80.3072 42.4214C81.8072 43.9214 100 52.1646 100 52.1646V149.665H0V52.1646Z"
            fill="white"
          />
        </mask>
        <g mask={`url(#${prefix}hairBackMask)`}>
          <rect
            x={35.7681}
            y={47.1724}
            width={1}
            height={1}
            fill="#C4C4C4"
            fillOpacity={0.01}
          />
        </g>
        <mask
          id={`${prefix}hairFrontMask`}
          mask-type="alpha"
          maskUnits="userSpaceOnUse"
          x={0}
          y={38}
          width={100}
          height={112}
        >
          <path
            d="M0 52.2071C0 52.2071 17.5406 43.939 19.3737 42.4347C21.2068 40.9304 22.4284 38.0001 22.4284 38.0001L77.574 38C77.574 38 78.8072 40.9302 80.3072 42.4347C81.8072 43.9392 100 52.2071 100 52.2071V150H0V52.2071Z"
            fill="white"
          />
        </mask>
        <g mask={`url(#${prefix}hairFrontMask)`}>
          <rect
            x={36.0298}
            y={45.0796}
            width={1}
            height={1}
            fill="#C4C4C4"
            fillOpacity={0.01}
          />
        </g>
      </g>
      <defs>
        <clipPath id={`${prefix}clip0`}>
          <rect width={100} height={100} fill="white" />
        </clipPath>
      </defs>
    </svg>
  );
}

export default SvgHatFlappy;
