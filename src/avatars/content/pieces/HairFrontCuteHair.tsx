import { useAvatarPrefix } from "../../avatar/context";

function SvgHairFrontCuteHair(props: React.SVGProps<SVGSVGElement>) {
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
        d="M28.3496 73.645V38.8904H35.3204V66.6742C35.3204 70.524 32.1994 73.645 28.3496 73.645Z"
        fill={`url(#${prefix}hairColorPattern)`}
      />
      <path
        d="M71.65 36.7928V42.9688C67.066 42.4248 61.642 39.6128 57.002 34.9648C50.438 28.3908 47.552 20.2448 49.558 15.1488C49.704 15.1448 49.852 15.1427 50 15.1427C51.782 15.1427 53.516 15.3608 55.174 15.7728C59.06 16.7348 62.54 18.7528 65.29 21.5028C69.214 25.4268 71.65 30.8388 71.65 36.7928Z"
        fill={`url(#${prefix}hairColorPattern)`}
      />
      <path
        d="M48.1581 34.0432C41.1721 40.7392 32.4601 43.0612 28.3501 39.4232V36.7932C28.3501 24.8852 38.0921 15.1432 50.0001 15.1432C51.7821 15.1432 53.5161 15.3612 55.1741 15.7732C57.2941 20.3172 54.4961 27.9692 48.1581 34.0432Z"
        fill={`url(#${prefix}hairColorPattern)`}
      />
    </svg>
  );
}

export default SvgHairFrontCuteHair;
