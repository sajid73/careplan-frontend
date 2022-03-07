import React from "react";
import { FaWrench } from "react-icons/fa";
import { VscCopy } from "react-icons/vsc";
type Props = {
  item: any;
  onOpen: any;
};
export const CareItem = ({ item, onOpen }: Props) => {
  return (
    <div className="care_item">
      <div>
        <FaWrench onClick={onOpen} />
        <VscCopy />
      </div>
      <div>{item.name}</div>
      <div>{item.stage}</div>
    </div>
  );
};
