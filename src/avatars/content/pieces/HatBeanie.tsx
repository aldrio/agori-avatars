import { useAvatarPrefix } from "../../avatar/context";

function SvgHatBeanie(props: React.SVGProps<SVGSVGElement>) {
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
      <g clipPath={`url(#${prefix}clip0)`}>
        <path
          d="M71.6513 31.3389H28.3501V21.5475C28.3501 13.8475 34.5921 7.60547 42.2921 7.60547H57.7093C65.4093 7.60547 71.6513 13.8475 71.6513 21.5475V31.3389Z"
          fill={`url(#${prefix}hatColorPattern)`}
        />
        <path
          d="M71.7172 41.0503H28.2838C26.598 41.0503 25.2314 39.6837 25.2314 37.9979V31.7861C25.2314 30.1003 26.598 28.7337 28.2838 28.7337H71.7172C73.403 28.7337 74.7696 30.1003 74.7696 31.7861V37.9979C74.7696 39.6837 73.403 41.0503 71.7172 41.0503Z"
          fill={`url(#${prefix}hatColorPattern)`}
        />
        <path
          d="M31.4014 41.0518H29.9014V32.8018C29.9014 32.3876 30.2372 32.0518 30.6514 32.0518C31.0656 32.0518 31.4014 32.3876 31.4014 32.8018V41.0518Z"
          fill={`url(#${prefix}hatColorShadowPattern)`}
          fillOpacity={0.5}
        />
        <path
          d="M36.8213 41.0518H35.3213V32.8018C35.3213 32.3876 35.6571 32.0518 36.0713 32.0518C36.4855 32.0518 36.8213 32.3876 36.8213 32.8018V41.0518Z"
          fill={`url(#${prefix}hatColorShadowPattern)`}
          fillOpacity={0.5}
        />
        <path
          d="M42.2412 41.0518H40.7412V32.8018C40.7412 32.3876 41.077 32.0518 41.4912 32.0518C41.9054 32.0518 42.2412 32.3876 42.2412 32.8018V41.0518Z"
          fill={`url(#${prefix}hatColorShadowPattern)`}
          fillOpacity={0.5}
        />
        <path
          d="M47.6611 41.0518H46.1611V32.8018C46.1611 32.3876 46.4969 32.0518 46.9111 32.0518C47.3253 32.0518 47.6611 32.3876 47.6611 32.8018V41.0518Z"
          fill={`url(#${prefix}hatColorShadowPattern)`}
          fillOpacity={0.5}
        />
        <path
          d="M53.0815 41.0518H51.5815V32.8018C51.5815 32.3876 51.9173 32.0518 52.3315 32.0518C52.7457 32.0518 53.0815 32.3876 53.0815 32.8018V41.0518Z"
          fill={`url(#${prefix}hatColorShadowPattern)`}
          fillOpacity={0.5}
        />
        <path
          d="M58.502 41.0518H57.002V32.8018C57.002 32.3876 57.3378 32.0518 57.752 32.0518C58.1662 32.0518 58.502 32.3876 58.502 32.8018V41.0518Z"
          fill={`url(#${prefix}hatColorShadowPattern)`}
          fillOpacity={0.5}
        />
        <path
          d="M63.9219 41.0518H62.4219V32.8018C62.4219 32.3876 62.7577 32.0518 63.1719 32.0518C63.5861 32.0518 63.9219 32.3876 63.9219 32.8018V41.0518Z"
          fill={`url(#${prefix}hatColorShadowPattern)`}
          fillOpacity={0.5}
        />
        <path
          d="M69.3428 41.0518H67.8428V32.8018C67.8428 32.3876 68.1786 32.0518 68.5928 32.0518C69.007 32.0518 69.3428 32.3876 69.3428 32.8018V41.0518Z"
          fill={`url(#${prefix}hatColorShadowPattern)`}
          fillOpacity={0.5}
        />
        <path
          d="M71.6513 26.5515H28.3501V28.7349H71.6513V26.5515Z"
          fill={`url(#${prefix}hatColorShadowPattern)`}
          fillOpacity={0.5}
        />
        <mask
          id={`${prefix}hairBackMask`}
          mask-type="alpha"
          maskUnits="userSpaceOnUse"
          x={0}
          y={37}
          width={100}
          height={112}
        >
          <path
            d="M0 51.2071C0 51.2071 23.6122 42.939 25.4453 41.4347C27.2784 39.9304 28.5 37.0001 28.5 37.0001L71.5 37C71.5 37 72.7332 39.9302 74.2332 41.4347C75.7332 42.9392 100 51.2071 100 51.2071V149H0V51.2071Z"
            fill="white"
          />
        </mask>
        <g mask={`url(#${prefix}hairBackMask)`}>
          <rect
            x={36.0298}
            y={44.0796}
            width={1}
            height={1}
            fill="#C4C4C4"
            fillOpacity={0.01}
          />
        </g>
        <mask
          id={`${prefix}hairFrontMask`}
          mask-type="alpha"
          maskUnits="userSpaceOnUse"
          x={0}
          y={37}
          width={100}
          height={112}
        >
          <path
            d="M0 51.2071C0 51.2071 23.6122 42.939 25.4453 41.4347C27.2784 39.9304 28.5 37.0001 28.5 37.0001L71.5 37C71.5 37 72.7332 39.9302 74.2332 41.4347C75.7332 42.9392 100 51.2071 100 51.2071V149H0V51.2071Z"
            fill="white"
          />
        </mask>
        <g mask={`url(#${prefix}hairFrontMask)`}>
          <rect
            x={36.0298}
            y={44.0796}
            width={1}
            height={1}
            fill="#C4C4C4"
            fillOpacity={0.01}
          />
        </g>
      </g>
      <defs>
        <clipPath id={`${prefix}clip0`}>
          <rect width={100} height={100} fill="white" />
        </clipPath>
      </defs>
    </svg>
  );
}

export default SvgHatBeanie;
