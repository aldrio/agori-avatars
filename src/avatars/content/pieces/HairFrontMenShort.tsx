import { useAvatarPrefix } from "../../avatar/context";

function SvgHairFrontMenShort(props: React.SVGProps<SVGSVGElement>) {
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
        d="M70.3046 24.6218C67.2446 16.3778 59.3066 10.5038 49.9986 10.5038C40.6906 10.5038 32.7546 16.3778 29.6966 24.6218C28.8266 26.9678 28.3506 29.5058 28.3506 32.1538V35.9458H33.9586C36.4726 35.9458 38.6186 34.3718 39.4626 32.1538H60.5386C61.3826 34.3718 63.5286 35.9458 66.0426 35.9458H71.6506V32.1538C71.6506 29.5058 71.1746 26.9678 70.3046 24.6218Z"
        fill={`url(#${prefix}hairColorPattern)`}
      />
    </svg>
  );
}

export default SvgHairFrontMenShort;
