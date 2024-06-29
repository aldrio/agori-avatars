import { useAvatarPrefix } from "../../avatar/context";

function SvgShirtVNeck(props: React.SVGProps<SVGSVGElement>) {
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
          d="M74.3007 94.649V100.001H25.7007V94.649C25.7007 86.637 31.5907 79.999 39.2787 78.831C40.0687 78.711 40.8767 78.649 41.7007 78.649L50.0007 84.735L58.3007 78.649C59.1247 78.649 59.9327 78.711 60.7227 78.831C68.4107 79.999 74.3007 86.637 74.3007 94.649Z"
          fill={`url(#${prefix}shirtColorPattern)`}
        />
        <path
          d="M60.7223 78.8316L50.0003 88.335L39.2783 78.8316C40.0683 78.7116 40.8763 78.6496 41.7003 78.6496L50.0003 84.7356L58.3003 78.6496C59.1243 78.6496 59.9323 78.7116 60.7223 78.8316Z"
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

export default SvgShirtVNeck;
