import { useAvatarPrefix } from "../../avatar/context";

function SvgHairFrontChoppedBangs(props: React.SVGProps<SVGSVGElement>) {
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
        d="M71.6505 35.9429H66.0415C62.7877 35.9429 60.1499 33.3051 60.1499 30.0513V18.5207C66.5015 18.5207 71.6505 23.6697 71.6505 30.0213V35.9429Z"
        fill={`url(#${prefix}hairColorPattern)`}
      />
      <path
        d="M71.6505 35.9429H66.0415C62.7877 35.9429 60.1499 33.3051 60.1499 30.0513V18.5207C66.5015 18.5207 71.6505 23.6697 71.6505 30.0213V35.9429Z"
        fill={`url(#${prefix}hairColorShadowPattern)`}
        fillOpacity={0.5}
      />
      <path
        d="M28.3496 35.9429H33.9586C37.2124 35.9429 39.8502 33.3051 39.8502 30.0513V18.5207C33.4986 18.5207 28.3496 23.6697 28.3496 30.0213V35.9429Z"
        fill={`url(#${prefix}hairColorPattern)`}
      />
      <path
        d="M28.3496 35.9429H33.9586C37.2124 35.9429 39.8502 33.3051 39.8502 30.0513V18.5207C33.4986 18.5207 28.3496 23.6697 28.3496 30.0213V35.9429Z"
        fill={`url(#${prefix}hairColorShadowPattern)`}
        fillOpacity={0.5}
      />
      <path
        d="M32.8574 67.561C30.3678 67.561 28.3496 65.5428 28.3496 63.0532V39.0522H32.8574V67.561Z"
        fill={`url(#${prefix}hairColorPattern)`}
      />
      <path
        d="M32.8574 67.561C30.3678 67.561 28.3496 65.5428 28.3496 63.0532V39.0522H32.8574V67.561Z"
        fill={`url(#${prefix}hairColorShadowPattern)`}
        fillOpacity={0.5}
      />
      <path
        d="M67.1426 67.5615C69.6322 67.5615 71.6504 65.5433 71.6504 63.0537V39.0527H67.1426V67.5615Z"
        fill={`url(#${prefix}hairColorPattern)`}
      />
      <path
        d="M67.1426 67.5615C69.6322 67.5615 71.6504 65.5433 71.6504 63.0537V39.0527H67.1426V67.5615Z"
        fill={`url(#${prefix}hairColorShadowPattern)`}
        fillOpacity={0.5}
      />
      <path
        d="M68.4339 33.5039H58.0999L53.6979 28.1019V33.5039H44.7659V30.4379L41.6999 33.5039H31.5659C31.5659 23.3219 39.8179 15.0699 49.9999 15.0699C60.1819 15.0699 68.4339 23.3219 68.4339 33.5039Z"
        fill={`url(#${prefix}hairColorPattern)`}
      />
    </svg>
  );
}

export default SvgHairFrontChoppedBangs;
