import { useAvatarPrefix } from "../../avatar/context";

function SvgHairBackChoppedBangs(props: React.SVGProps<SVGSVGElement>) {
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
        d="M58.5495 16.824C58.5498 16.7949 58.5499 16.7657 58.5499 16.7365C58.5499 12.0145 54.7219 8.18652 49.9999 8.18652C45.278 8.18652 41.45 12.0145 41.45 16.7365C41.45 16.7658 41.4501 16.7951 41.4504 16.8243C33.7449 20.1398 28.3496 27.8003 28.3496 36.7211V39.6071C28.3496 44.1145 32.0036 47.7685 36.511 47.7685H63.4894C67.9968 47.7685 71.6508 44.1145 71.6508 39.6071V36.7211C71.6508 27.8001 66.2553 20.1394 58.5495 16.824Z"
        fill={`url(#${prefix}hairColorPattern)`}
      />
      <path
        fillRule="evenodd"
        clipRule="evenodd"
        d="M58.5495 16.824C58.5498 16.7949 58.5499 16.7657 58.5499 16.7365C58.5499 12.0145 54.7219 8.18652 49.9999 8.18652C45.278 8.18652 41.45 12.0145 41.45 16.7365C41.45 16.7658 41.4501 16.7951 41.4504 16.8243C33.7449 20.1398 28.3496 27.8003 28.3496 36.7211V39.6071C28.3496 44.1145 32.0036 47.7685 36.511 47.7685H63.4894C67.9968 47.7685 71.6508 44.1145 71.6508 39.6071V36.7211C71.6508 27.8001 66.2553 20.1394 58.5495 16.824Z"
        fill={`url(#${prefix}hairColorShadowPattern)`}
        fillOpacity={0.5}
      />
    </svg>
  );
}

export default SvgHairBackChoppedBangs;
