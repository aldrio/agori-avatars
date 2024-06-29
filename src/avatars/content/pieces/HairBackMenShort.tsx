import { useAvatarPrefix } from "../../avatar/context";

function SvgHairBackMenShort(props: React.SVGProps<SVGSVGElement>) {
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
        d="M63.4889 47.77H36.5105C32.0031 47.77 28.3491 44.116 28.3491 39.6086V36.7226C28.3491 24.7654 38.0425 15.0722 49.9997 15.0722C61.9571 15.0722 71.6503 24.7654 71.6503 36.7226V39.6086C71.6503 44.116 67.9963 47.77 63.4889 47.77Z"
        fill={`url(#${prefix}hairColorPattern)`}
      />
      <path
        d="M63.4889 47.77H36.5105C32.0031 47.77 28.3491 44.116 28.3491 39.6086V36.7226C28.3491 24.7654 38.0425 15.0722 49.9997 15.0722C61.9571 15.0722 71.6503 24.7654 71.6503 36.7226V39.6086C71.6503 44.116 67.9963 47.77 63.4889 47.77Z"
        fill={`url(#${prefix}hairColorShadowPattern)`}
        fillOpacity={0.5}
      />
    </svg>
  );
}

export default SvgHairBackMenShort;
