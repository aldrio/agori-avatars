import { useAvatarPrefix } from "../../avatar/context";

function SvgHairFrontLongBang(props: React.SVGProps<SVGSVGElement>) {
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
        d="M58.9325 29.1191H28.9631H24.1445C24.1445 18.7263 32.5695 10.3013 42.9623 10.3013H50.8369C58.2687 10.3013 64.2935 16.3261 64.2935 23.7581C64.2935 26.7189 61.8933 29.1191 58.9325 29.1191Z"
        fill={`url(#${prefix}hairColorPattern)`}
      />
      <path
        d="M41.8504 64.0439H36.1288C28.4174 64.0439 22.166 57.7925 22.166 50.0811V35.7204C22.166 28.669 27.8824 22.9526 34.9338 22.9526C38.7538 22.9526 41.8504 26.0494 41.8504 29.8692V64.0439Z"
        fill={`url(#${prefix}hairColorPattern)`}
      />
      <path
        d="M41.8086 35.1084V29.1168H47.8002C44.4912 29.1168 41.8086 31.7994 41.8086 35.1084Z"
        fill={`url(#${prefix}hairColorPattern)`}
      />
      <path
        d="M57.5161 29L64.8299 16.1602C66.2383 18.659 66.3115 21.8722 64.7481 24.6166C63.1849 27.361 60.3839 28.9368 57.5161 29Z"
        fill={`url(#${prefix}hairColorPattern)`}
      />
      <path
        d="M56.5903 26.7061L61.3471 12.7159C63.2023 14.9039 63.8811 18.0453 62.8643 21.0355C61.8475 24.0259 59.3945 26.1025 56.5903 26.7061Z"
        fill={`url(#${prefix}hairColorPattern)`}
      />
    </svg>
  );
}

export default SvgHairFrontLongBang;
