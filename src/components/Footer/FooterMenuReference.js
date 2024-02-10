import Link from "next/link";

function FooterMenuReference({ data, Close }) {
  return (
    <>
      {data?.menu && (
        <li>
          <Link
            href={data?.menuLink ? data?.menuLink : "#"}
            aria-label={data?.menu}
            onClick={Close}
          >
            {data?.menu}
          </Link>
        </li>
      )}
    </>
  );
}
export default FooterMenuReference;
