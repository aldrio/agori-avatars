import { useAvatarPrefix } from "../../avatar/context";

function SvgHairFrontMohawk(props: React.SVGProps<SVGSVGElement>) {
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
        d="M68.371 35.3916H66.161C62.907 35.3916 60.269 32.7536 60.269 29.4996V21.5676C61.263 22.2356 62.189 22.9976 63.033 23.8416C66.039 26.8496 68.013 30.8936 68.371 35.3916Z"
        fill={`url(#${prefix}hairColorPattern)`}
      />
      <path
        d="M39.9689 21.4888V29.5767C39.9689 32.8307 37.3309 35.4688 34.0769 35.4688H31.6289C32.0949 29.6088 35.3029 24.5208 39.9689 21.4888Z"
        fill={`url(#${prefix}hairColorPattern)`}
      />
      <path
        d="M56.983 22.5739H43.2552C41.4404 22.5739 39.9692 24.0451 39.9692 25.8601V27.2295H60.2692V25.8601C60.2692 24.0451 58.7978 22.5739 56.983 22.5739Z"
        fill={`url(#${prefix}hairColorPattern)`}
      />
      <path
        d="M68.371 35.3916H66.161C62.907 35.3916 60.269 32.7536 60.269 29.4996V21.5676C61.263 22.2356 62.189 22.9976 63.033 23.8416C66.039 26.8496 68.013 30.8936 68.371 35.3916Z"
        fill={`url(#${prefix}hairColorShadowPattern)`}
        fillOpacity={0.5}
      />
      <path
        d="M39.9689 21.4888V29.5767C39.9689 32.8307 37.3309 35.4688 34.0769 35.4688H31.6289C32.0949 29.6088 35.3029 24.5208 39.9689 21.4888Z"
        fill={`url(#${prefix}hairColorShadowPattern)`}
        fillOpacity={0.5}
      />
      <path
        d="M56.9825 22.5739H43.2547C41.4399 22.5739 39.9688 24.0451 39.9688 25.8601V27.2295H60.2687V25.8601C60.2687 24.0451 58.7973 22.5739 56.9825 22.5739Z"
        fill={`url(#${prefix}hairColorShadowPattern)`}
        fillOpacity={0.5}
      />
      <path
        d="M53.7739 27.2295H46.4637C44.9817 27.2295 43.7803 26.0281 43.7803 24.5461V4.46029H56.4573V24.5461C56.4573 26.0281 55.2559 27.2295 53.7739 27.2295Z"
        fill={`url(#${prefix}hairColorPattern)`}
      />
    </svg>
  );
}

export default SvgHairFrontMohawk;
