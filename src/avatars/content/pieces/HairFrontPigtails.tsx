import { useAvatarPrefix } from "../../avatar/context";

function SvgHairFrontPigtails(props: React.SVGProps<SVGSVGElement>) {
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
        d="M70.131 20.821C63.5756 13.6514 54.6684 10.8572 50.2364 14.5802C50.154 14.6494 50.0782 14.724 50 14.7966C49.9218 14.724 49.846 14.6494 49.7636 14.5802C45.3316 10.8572 36.4246 13.6514 29.869 20.821C23.3136 27.9906 21.592 36.821 26.024 40.544C30.456 44.267 39.363 41.4728 45.9186 34.3032C47.609 32.4544 48.975 30.4952 50 28.5416C51.025 30.4952 52.391 32.4544 54.0814 34.3032C60.637 41.4728 69.544 44.267 73.976 40.544C78.408 36.821 76.6864 27.9906 70.131 20.821Z"
        fill={`url(#${prefix}hairColorPattern)`}
      />
    </svg>
  );
}

export default SvgHairFrontPigtails;
