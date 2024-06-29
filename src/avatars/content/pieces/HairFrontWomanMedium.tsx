import { useAvatarPrefix } from "../../avatar/context";

function SvgHairFrontWomanMedium(props: React.SVGProps<SVGSVGElement>) {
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
        d="M51.8414 34.4564C58.8274 41.2992 67.5394 43.6722 71.6494 39.9544V37.2668C71.6494 25.0976 61.9074 15.1418 49.9994 15.1418C48.2174 15.1418 46.4834 15.3646 44.8254 15.7856C42.7054 20.4294 45.5034 28.2492 51.8414 34.4564Z"
        fill={`url(#${prefix}hairColorPattern)`}
      />
      <path
        d="M43.8381 35.081C38.9661 41.445 32.4701 44.877 28.3501 43.563V36.795C28.3501 26.603 35.3941 18.055 44.8781 15.757C45.6001 15.921 46.2561 16.219 46.8321 16.659C50.7001 19.621 49.3601 27.869 43.8381 35.081Z"
        fill={`url(#${prefix}hairColorPattern)`}
      />
      <path
        d="M44.9379 37.5425C42.0759 41.2805 38.6539 44.0085 35.4819 45.3545C37.8779 43.8465 40.2939 41.6405 42.4039 38.8825C47.9259 31.6705 49.2659 23.4225 45.3979 20.4605L47.9319 19.1205C51.8497 21.9775 50.4599 30.3305 44.9379 37.5425Z"
        fill={`url(#${prefix}hairColorPattern)`}
      />
    </svg>
  );
}

export default SvgHairFrontWomanMedium;
