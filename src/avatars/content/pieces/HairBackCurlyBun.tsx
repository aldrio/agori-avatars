import { useAvatarPrefix } from "../../avatar/context";

function SvgHairBackCurlyBun(props: React.SVGProps<SVGSVGElement>) {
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
        fillRule="evenodd"
        clipRule="evenodd"
        d="M57.4562 16.5127C58.3243 15.5133 58.8271 14.3274 58.8271 13.0556C58.8271 9.49001 54.8751 6.59961 49.9999 6.59961C45.1249 6.59961 41.1729 9.49001 41.1729 13.0556C41.1729 14.3274 41.6756 15.5132 42.5437 16.5127C35.2442 19.4635 30.0942 26.6177 30.0942 34.9748V39.6056C30.0942 44.113 33.7482 47.767 38.2556 47.767H61.7442C66.2516 47.767 69.9056 44.113 69.9056 39.6056V34.9748C69.9056 26.6177 64.7557 19.4635 57.4562 16.5127Z"
        fill={`url(#${prefix}hairColorPattern)`}
      />
      <path
        fillRule="evenodd"
        clipRule="evenodd"
        d="M57.4562 16.5127C58.3243 15.5133 58.8271 14.3274 58.8271 13.0556C58.8271 9.49001 54.8751 6.59961 49.9999 6.59961C45.1249 6.59961 41.1729 9.49001 41.1729 13.0556C41.1729 14.3274 41.6756 15.5132 42.5437 16.5127C35.2442 19.4635 30.0942 26.6177 30.0942 34.9748V39.6056C30.0942 44.113 33.7482 47.767 38.2556 47.767H61.7442C66.2516 47.767 69.9056 44.113 69.9056 39.6056V34.9748C69.9056 26.6177 64.7557 19.4635 57.4562 16.5127Z"
        fill={`url(#${prefix}hairColorShadowPattern)`}
        fillOpacity={0.5}
      />
    </svg>
  );
}

export default SvgHairBackCurlyBun;
