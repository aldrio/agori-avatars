import { useAvatarPrefix } from "../../avatar/context";

function SvgFaceHuman(props: React.SVGProps<SVGSVGElement>) {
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
      <path d="M58 82H42V59H58V82Z" fill={`url(#${prefix}skinColorPattern)`} />
      <path
        d="M57.8996 59.4489V71.3729C55.5336 72.6129 52.8436 73.3149 49.9996 73.3149C47.1556 73.3149 44.4656 72.6129 42.0996 71.3729V59.4489H57.8996Z"
        fill={`url(#${prefix}skinColorPattern)`}
      />
      <path
        d="M74.2997 99.9995H25.6997V94.6471C25.6997 85.8105 32.8631 78.6471 41.6997 78.6471H58.2997C67.1363 78.6471 74.2997 85.8105 74.2997 94.6471V99.9995Z"
        fill={`url(#${prefix}skinColorPattern)`}
      />
      <path
        fillRule="evenodd"
        clipRule="evenodd"
        d="M42 78.6471V59H58V78.6471H58.2997C67.1363 78.6471 74.2997 85.8105 74.2997 94.6471V99.9995H25.6997V94.6471C25.6997 85.8105 32.8631 78.6471 41.6997 78.6471H42Z"
        fill={`url(#${prefix}skinColorShadowPattern)`}
        fillOpacity={0.5}
      />
      <path
        d="M58 59V71.0392C55.6041 72.2912 52.88 73 50 73C47.12 73 44.3959 72.2912 42 71.0392V59H58Z"
        fill={`url(#${prefix}skinColorShadowPattern)`}
        fillOpacity={0.5}
      />
      <path
        d="M49.9997 70.5127C40.5711 70.5127 32.8569 62.7985 32.8569 53.3699V39.7191C32.8569 30.2905 40.5711 22.5761 49.9997 22.5761C59.4283 22.5761 67.1425 30.2905 67.1425 39.7191V53.3699C67.1425 62.7985 59.4283 70.5127 49.9997 70.5127Z"
        fill={`url(#${prefix}skinColorPattern)`}
      />
    </svg>
  );
}

export default SvgFaceHuman;
