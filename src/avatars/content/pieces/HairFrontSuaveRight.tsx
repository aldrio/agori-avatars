import { useAvatarPrefix } from "../../avatar/context";

function SvgHairFrontSuaveRight(props: React.SVGProps<SVGSVGElement>) {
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
        d="M56.8906 29.5605H42.9838C37.5482 29.5605 33.1416 25.1539 33.1416 19.7183C33.1416 14.2829 37.5468 9.87655 42.9822 9.87635C52.9342 9.87615 66.8578 9.87615 66.8578 9.87615V19.5933C66.8578 25.0981 62.3954 29.5605 56.8906 29.5605Z"
        fill={`url(#${prefix}hairColorPattern)`}
      />
      <path
        d="M71.65 35.9482H66.041C62.7872 35.9482 60.1494 33.3104 60.1494 30.0566V18.526C66.501 18.526 71.65 23.675 71.65 30.0266V35.9482Z"
        fill={`url(#${prefix}hairColorPattern)`}
      />
      <path
        d="M28.3491 35.9478H33.9581C37.2119 35.9478 39.8497 33.31 39.8497 30.0562V18.5256C33.4981 18.5256 28.3491 23.6746 28.3491 30.0262V35.9478Z"
        fill={`url(#${prefix}hairColorPattern)`}
      />
    </svg>
  );
}

export default SvgHairFrontSuaveRight;
