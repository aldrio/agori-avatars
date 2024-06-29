import { useAvatarPrefix } from "../../avatar/context";

function SvgHairFrontPonytail(props: React.SVGProps<SVGSVGElement>) {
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
        d="M56.205 18.09C59.9448 22.285 57.288 30.7566 50.2712 37.0118C43.2544 43.267 34.5344 44.937 30.7948 40.742C27.055 36.547 29.7118 28.0754 36.7286 21.8202C43.7454 15.565 52.4652 13.895 56.205 18.09Z"
        fill={`url(#${prefix}hairColorPattern)`}
      />
    </svg>
  );
}

export default SvgHairFrontPonytail;
