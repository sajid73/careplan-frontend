import React from "react";
import { FaWrench } from "react-icons/fa";
import { VscCopy } from "react-icons/vsc";
type Props = {
  item: any;
};
export const CareItem = ({ item }: Props) => {
  return (
    <>
      <div className="care_item">
        <div>
          <FaWrench />
          <VscCopy />
        </div>
        <div>{item.planName}</div>
        <div>{item.stage}</div>
      </div>
    </>
  );
};
