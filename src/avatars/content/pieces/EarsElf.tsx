import { useAvatarPrefix } from "../../avatar/context";

function SvgEarsElf(props: React.SVGProps<SVGSVGElement>) {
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
        d="M67.1426 51.4136L81.3202 44.0614C82.4876 43.456 82.0572 41.6908 80.742 41.6908H67.1426V51.4136Z"
        fill={`url(#${prefix}skinColorPattern)`}
      />
      <path
        d="M32.8572 51.4126L18.6796 44.0604C17.5122 43.455 17.9426 41.6898 19.2578 41.6898H32.8572V51.4126Z"
        fill={`url(#${prefix}skinColorPattern)`}
      />
      <path
        d="M67.1431 51.4136L81.3207 44.0614C82.4881 43.456 82.0577 41.6908 80.7425 41.6908H67.1431V51.4136Z"
        fill="black"
        fillOpacity={0.05}
      />
      <path
        d="M32.8572 51.4126L18.6796 44.0604C17.5122 43.455 17.9426 41.6898 19.2578 41.6898H32.8572V51.4126Z"
        fill="black"
        fillOpacity={0.05}
      />
      <path
        d="M67.1426 49.2061L74.8948 45.1859C75.5332 44.8549 75.2978 43.8897 74.5786 43.8897H67.1426V49.2061Z"
        fill={`url(#${prefix}skinColorShadowPattern)`}
        fillOpacity={0.5}
      />
      <path
        d="M32.8572 49.2061L25.105 45.1859C24.4666 44.8549 24.702 43.8897 25.4212 43.8897H32.8572V49.2061Z"
        fill={`url(#${prefix}skinColorShadowPattern)`}
        fillOpacity={0.5}
      />
    </svg>
  );
}

export default SvgEarsElf;
