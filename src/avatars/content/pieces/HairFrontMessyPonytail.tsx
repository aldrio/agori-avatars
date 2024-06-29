import { useAvatarPrefix } from "../../avatar/context";

function SvgHairFrontMessyPonytail(props: React.SVGProps<SVGSVGElement>) {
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
        d="M45.1619 34.6148V15.6394H40.7219C32.3029 15.6394 25.4779 22.465 25.4777 30.884C25.4775 38.5128 25.4775 44.582 25.4775 44.582H35.1947C40.6995 44.582 45.1619 40.1196 45.1619 34.6148Z"
        fill={`url(#${prefix}hairColorPattern)`}
      />
      <path
        d="M71.6451 35.9443H66.0361C62.7823 35.9443 60.1445 33.3065 60.1445 30.0527V18.5221C66.4961 18.5221 71.6451 23.6711 71.6451 30.0227V35.9443Z"
        fill={`url(#${prefix}hairColorPattern)`}
      />
      <path
        d="M59.3173 25.9292H45.1621V15.6408H69.6057C69.6057 21.323 64.9993 25.9292 59.3173 25.9292Z"
        fill={`url(#${prefix}hairColorPattern)`}
      />
      <path
        d="M56.9805 8.82843C59.9481 12.2882 59.5467 17.5 56.0869 20.4676C52.6271 23.4352 47.4175 23.0362 44.4497 19.5764L56.9805 8.82843Z"
        fill={`url(#${prefix}hairColorPattern)`}
      />
      <path
        d="M49.7621 32.9995V25.9295H45.1621V28.3995C45.1621 30.9401 47.2215 32.9995 49.7621 32.9995Z"
        fill={`url(#${prefix}hairColorPattern)`}
      />
    </svg>
  );
}

export default SvgHairFrontMessyPonytail;
