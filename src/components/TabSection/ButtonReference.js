import Link from "next/link";
import { useEffect, useState } from "react";


function ButtonReference({ Id, Class }) {
  const [updateData, setUpdateData] = useState([]);

  useEffect(() => {
    getEntrydd(Id);
  }, []);

  const getEntrydd = async id => {
    var detail = await Client.getEntry(id);
    setUpdateData(detail);
  };
  return (
    <>
      {updateData?.fields?.buttonName && (
        <Link
          aria-label={updateData?.fields?.buttonName}
          href={
            updateData?.fields?.buttonLink
              ? updateData?.fields?.buttonLink
              : "#"
          }
          style={{
            background: updateData?.fields?.buttonBackgroundColor
              ? updateData?.fields?.buttonBackgroundColor
              : "",
            color: updateData?.fields?.buttonTextColor
              ? updateData?.fields?.buttonTextColor
              : "",
          }}
          className={`tab-read-more btn ${Class}`}
        >
          {updateData?.fields?.buttonName}
        </Link>
      )}
    </>
  );
}
export default ButtonReference;
