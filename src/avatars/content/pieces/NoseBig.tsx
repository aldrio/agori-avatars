import { useAvatarPrefix } from "../../avatar/context";

function SvgNoseBig(props: React.SVGProps<SVGSVGElement>) {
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
        d="M47.8536 53.8074C48.3521 54.4489 49.1306 54.8636 50.0012 54.8636C50.8718 54.8636 51.6502 54.4489 52.1488 53.8074H52.8462C53.5608 53.8074 53.9046 52.931 53.3806 52.4452L52.7204 51.833V49.262C52.7204 47.7666 51.4968 46.543 50.0012 46.543C48.5056 46.543 47.282 47.7666 47.282 49.262V51.8313L46.6198 52.4452C46.0958 52.931 46.4396 53.8074 47.1542 53.8074H47.8536Z"
        fill={`url(#${prefix}skinColorPattern)`}
      />
      <path
        fillRule="evenodd"
        clipRule="evenodd"
        d="M47.8536 53.8074C48.3521 54.4489 49.1306 54.8636 50.0012 54.8636C50.8718 54.8636 51.6502 54.4489 52.1488 53.8074H52.8462C53.5608 53.8074 53.9046 52.931 53.3806 52.4452L52.7204 51.833V49.262C52.7204 47.7666 51.4968 46.543 50.0012 46.543C48.5056 46.543 47.282 47.7666 47.282 49.262V51.8313L46.6198 52.4452C46.0958 52.931 46.4396 53.8074 47.1542 53.8074H47.8536Z"
        fill={`url(#${prefix}skinColorShadowPattern)`}
        fillOpacity={0.5}
      />
    </svg>
  );
}

export default SvgNoseBig;
