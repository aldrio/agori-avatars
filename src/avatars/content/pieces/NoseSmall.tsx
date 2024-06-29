import { useAvatarPrefix } from "../../avatar/context";

function SvgNoseSmall(props: React.SVGProps<SVGSVGElement>) {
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
        d="M48.0206 53.3491L46.8634 52.2761C46.377 51.8253 46.696 51.0121 47.3592 51.0121H52.6408C53.3038 51.0121 53.6228 51.8253 53.1366 52.2761L51.9794 53.3491C50.8628 54.3843 49.1372 54.3843 48.0206 53.3491Z"
        fill={`url(#${prefix}skinColorPattern)`}
      />
      <path
        d="M48.0206 53.3491L46.8634 52.2761C46.377 51.8253 46.696 51.0121 47.3592 51.0121H52.6408C53.3038 51.0121 53.6228 51.8253 53.1366 52.2761L51.9794 53.3491C50.8628 54.3843 49.1372 54.3843 48.0206 53.3491Z"
        fill={`url(#${prefix}skinColorShadowPattern)`}
        fillOpacity={0.5}
      />
    </svg>
  );
}

export default SvgNoseSmall;
