import { useAvatarPrefix } from "../../avatar/context";

function SvgShirtTankTop(props: React.SVGProps<SVGSVGElement>) {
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
          d="M67.3499 81.4525V100H32.6499V81.4525C34.5139 80.1725 36.6639 79.2745 38.9839 78.8785V82.7845C38.9839 88.8685 43.9159 93.8005 49.9999 93.8005C56.0839 93.8005 61.0159 88.8685 61.0159 82.7845V78.8785C63.3359 79.2745 65.4859 80.1725 67.3499 81.4525Z"
          fill={`url(#${prefix}shirtColorPattern)`}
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

export default SvgShirtTankTop;
