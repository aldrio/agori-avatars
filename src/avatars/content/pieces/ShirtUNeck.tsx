import { useAvatarPrefix } from "../../avatar/context";

function SvgShirtUNeck(props: React.SVGProps<SVGSVGElement>) {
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
          d="M74.3004 94.649V100.001H25.7004V94.649C25.7004 86.637 31.5904 79.999 39.2784 78.831C40.0684 78.711 40.8764 78.649 41.7004 78.649C41.7004 78.649 43.5009 83 50.0004 83C56.5 83 58.3004 78.649 58.3004 78.649C59.1244 78.649 59.9324 78.711 60.7224 78.831C68.4104 79.999 74.3004 86.637 74.3004 94.649Z"
          fill={`url(#${prefix}shirtColorPattern)`}
        />
        <path
          d="M41.7004 78.649L39.2784 78.831C39.2784 78.831 42.5009 85.5 50.0004 85.5C57.5 85.5 60.7224 78.8309 60.7224 78.8309C59.9324 78.7109 59.1244 78.649 58.3004 78.649C58.3004 78.649 56.5 83 50.0004 83C43.5009 83 41.7004 78.649 41.7004 78.649Z"
          fill={`url(#${prefix}shirtColorShadowPattern)`}
          fillOpacity={0.5}
        />
      </g>
      <defs>
        <clipPath id={`${prefix}clip0`}>
          <rect width={100} height={100} fill="white" />
        </clipPath>
      </defs>
    </svg>
  );
}

export default SvgShirtUNeck;
