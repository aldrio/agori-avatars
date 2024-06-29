import { useAvatarPrefix } from "../../avatar/context";

function SvgHairBackSuaveRight(props: React.SVGProps<SVGSVGElement>) {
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
        d="M63.4889 47.769H36.5105C32.0031 47.769 28.3491 44.115 28.3491 39.6076V36.7216C28.3491 24.7644 38.0425 15.0712 49.9997 15.0712C61.9571 15.0712 71.6503 24.7644 71.6503 36.7216V39.6076C71.6503 44.115 67.9963 47.769 63.4889 47.769Z"
        fill={`url(#${prefix}hairColorPattern)`}
      />
      <path
        d="M63.4889 47.769H36.5105C32.0031 47.769 28.3491 44.115 28.3491 39.6076V36.7216C28.3491 24.7644 38.0425 15.0712 49.9997 15.0712C61.9571 15.0712 71.6503 24.7644 71.6503 36.7216V39.6076C71.6503 44.115 67.9963 47.769 63.4889 47.769Z"
        fill={`url(#${prefix}hairColorShadowPattern)`}
        fillOpacity={0.5}
      />
    </svg>
  );
}

export default SvgHairBackSuaveRight;
