import { useAvatarPrefix } from "../../avatar/context";

function SvgHairFrontBuzzcut(props: React.SVGProps<SVGSVGElement>) {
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
        d="M63.1921 25.6033C62.2681 24.6793 61.2461 23.8513 60.1441 23.1353V23.4781C58.9665 22.9029 57.6437 22.5791 56.2449 22.5791H43.7553C42.3541 22.5791 41.0291 22.9041 39.8501 23.4813V23.1393C35.4861 25.9733 32.3821 30.5853 31.5601 35.9453H33.9581C36.7221 35.9453 39.0407 34.0415 39.6765 31.4741H64.7015L60.7601 32.6733C61.7221 34.6133 63.7241 35.9453 66.0361 35.9453H68.4401C67.8261 31.9353 65.9341 28.3453 63.1921 25.6033Z"
        fill={`url(#${prefix}hairColorPattern)`}
      />
    </svg>
  );
}

export default SvgHairFrontBuzzcut;
