import { useAvatarPrefix } from "../../avatar/context";

function SvgHairFrontWomanLong(props: React.SVGProps<SVGSVGElement>) {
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
        d="M71.6499 91.7026V69.8692H57.8999V77.9526C57.8999 85.5466 64.0559 91.7026 71.6499 91.7026Z"
        fill={`url(#${prefix}hairColorPattern)`}
      />
      <path
        d="M48.1581 34.0471C41.1721 40.7431 32.4601 43.0651 28.3501 39.4271V36.7971C28.3501 24.8891 38.0921 15.1471 50.0001 15.1471C51.7821 15.1471 53.5161 15.3651 55.1741 15.7771C57.2941 20.3211 54.4961 27.9731 48.1581 34.0471Z"
        fill={`url(#${prefix}hairColorPattern)`}
      />
    </svg>
  );
}

export default SvgHairFrontWomanLong;
