import { useAvatarPrefix } from "../../avatar/context";

function SvgHairBackCurlyCowlick(props: React.SVGProps<SVGSVGElement>) {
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
        d="M63.4889 47.7676H36.5105C32.0031 47.7676 28.3491 44.1136 28.3491 39.6062V36.7202C28.3491 24.763 38.0425 15.0698 49.9997 15.0698C61.9571 15.0698 71.6503 24.763 71.6503 36.7202V39.6062C71.6503 44.1136 67.9963 47.7676 63.4889 47.7676Z"
        fill={`url(#${prefix}hairColorPattern)`}
      />
      <path
        d="M63.4894 47.7676H36.511C32.0036 47.7676 28.3496 44.1136 28.3496 39.6062V36.7202C28.3496 24.763 38.043 15.0698 50.0002 15.0698C61.9576 15.0698 71.6508 24.763 71.6508 36.7202V39.6062C71.6508 44.1136 67.9968 47.7676 63.4894 47.7676Z"
        fill={`url(#${prefix}hairColorShadowPattern)`}
        fillOpacity={0.5}
      />
    </svg>
  );
}

export default SvgHairBackCurlyCowlick;
