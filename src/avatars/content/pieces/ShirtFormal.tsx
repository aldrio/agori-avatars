import { useAvatarPrefix } from "../../avatar/context";

function SvgShirtFormal(props: React.SVGProps<SVGSVGElement>) {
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
          d="M74.2987 94.6495V100.001H25.6987V94.6495C25.6987 85.8135 32.8627 78.6495 41.6987 78.6495L49.9987 84.7355L52.3467 83.0135L58.2987 78.6495C60.9207 78.6495 63.3947 79.2795 65.5787 80.3975C70.7547 83.0475 74.2987 88.4355 74.2987 94.6495Z"
          fill="#F2E6D0"
        />
        <path
          d="M52.2 92.6015L53.123 100.001H46.873L47.8 92.6015H52.2Z"
          fill={`url(#${prefix}shirtColorPattern)`}
        />
        <path
          d="M49.9975 94.4678C48.1443 94.4678 46.6279 92.9514 46.6279 91.0982V88.5284C46.6279 86.675 48.1443 85.1588 49.9975 85.1588C51.8507 85.1588 53.3671 86.675 53.3671 88.5284V91.0982C53.3671 92.9514 51.8507 94.4678 49.9975 94.4678Z"
          fill={`url(#${prefix}shirtColorPattern)`}
        />
        <path
          d="M49.9975 94.4678C48.1443 94.4678 46.6279 92.9514 46.6279 91.0982V88.5284C46.6279 86.675 48.1443 85.1588 49.9975 85.1588C51.8507 85.1588 53.3671 86.675 53.3671 88.5284V91.0982C53.3671 92.9514 51.8507 94.4678 49.9975 94.4678Z"
          fill={`url(#${prefix}shirtColorShadowPattern)`}
          fillOpacity={0.5}
        />
        <path
          d="M58.2985 78.6532C59.3511 78.6532 60.7391 78.9444 62.0235 79.2928C63.5689 79.712 63.9563 81.7264 62.6819 82.6956L54.6463 88.8066L49.9985 84.8032"
          fill="#F2E6D0"
        />
        <path
          d="M58.2985 78.6532C59.3511 78.6532 60.7391 78.9444 62.0235 79.2928C63.5689 79.712 63.9563 81.7264 62.6819 82.6956L54.6463 88.8066L49.9985 84.8032"
          stroke="#BFB39B"
          strokeWidth={0.60012}
          strokeMiterlimit={10}
          strokeLinecap="round"
          strokeLinejoin="round"
        />
        <path
          d="M41.698 78.6495C40.3434 78.6495 39.0282 78.8177 37.7722 79.1345C36.25 79.5183 35.8528 81.4997 37.0978 82.4559L44.7264 88.3159L49.998 84.7995"
          fill="#F2E6D0"
        />
        <path
          d="M41.698 78.6495C40.3434 78.6495 39.0282 78.8177 37.7722 79.1345C36.25 79.5183 35.8528 81.4997 37.0978 82.4559L44.7264 88.3159L49.998 84.7995"
          stroke="#BFB39B"
          strokeWidth={0.60012}
          strokeMiterlimit={10}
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

export default SvgShirtFormal;
