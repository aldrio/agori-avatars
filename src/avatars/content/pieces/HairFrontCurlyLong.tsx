import { useAvatarPrefix } from "../../avatar/context";

function SvgHairFrontCurlyLong(props: React.SVGProps<SVGSVGElement>) {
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
        d="M66.9194 20.6132C66.9194 26.217 59.433 30.7598 50.198 30.7598C40.963 30.7598 33.4766 26.217 33.4766 20.6132C33.4766 15.0094 40.963 10.4666 50.198 10.4666C59.433 10.4666 66.9194 15.0094 66.9194 20.6132Z"
        fill={`url(#${prefix}hairColorPattern)`}
      />
      <path
        d="M33.6068 20.5846C37.176 21.2378 39.1486 26.7984 38.0128 33.0048C36.877 39.211 33.063 43.7128 29.4938 43.0596C25.9246 42.4064 23.952 36.8456 25.0878 30.6394C26.2234 24.4332 30.0376 19.9314 33.6068 20.5846Z"
        fill={`url(#${prefix}hairColorPattern)`}
      />
      <path
        d="M66.3927 20.5856C62.8235 21.2388 60.8509 26.7994 61.9867 33.0058C63.1225 39.212 66.9365 43.7138 70.5057 43.0606C74.0749 42.4074 76.0475 36.8466 74.9117 30.6404C73.7761 24.4342 69.9619 19.9324 66.3927 20.5856Z"
        fill={`url(#${prefix}hairColorPattern)`}
      />
    </svg>
  );
}

export default SvgHairFrontCurlyLong;
