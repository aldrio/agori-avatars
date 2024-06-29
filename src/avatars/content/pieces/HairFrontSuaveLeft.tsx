import { useAvatarPrefix } from "../../avatar/context";

function SvgHairFrontSuaveLeft(props: React.SVGProps<SVGSVGElement>) {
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
        d="M44.2845 29.96H56.2673C60.9511 29.96 64.7479 26.1632 64.7479 21.4794C64.7479 16.7958 60.9523 12.9992 56.2687 12.999C47.6935 12.9988 35.6963 12.9988 35.6963 12.9988V21.3718C35.6963 26.1148 39.5413 29.96 44.2845 29.96Z"
        fill={`url(#${prefix}hairColorPattern)`}
      />
      <path
        d="M69.383 35.9453H66.2632C63.0094 35.9453 60.3716 33.3075 60.3716 30.0537V18.5231C65.3484 18.5231 69.383 22.5577 69.383 27.5345V35.9453Z"
        fill={`url(#${prefix}hairColorPattern)`}
      />
      <path
        d="M30.6162 35.9448H34.1804C37.4344 35.9448 40.0722 33.307 40.0722 30.0532V18.5226C34.8498 18.5226 30.6162 22.7562 30.6162 27.9786V35.9448Z"
        fill={`url(#${prefix}hairColorPattern)`}
      />
    </svg>
  );
}

export default SvgHairFrontSuaveLeft;
