import React, { useState } from "react";
import { FaWrench } from "react-icons/fa";

export const CarePlanBuilder = () => {
  const [editName, setEditName] = useState(false);
  return (
    <div className="care_plan_builder">
      <div className="menu">
        <div>
          <input type="text" defaultValue={"Demo Care Plan"} readOnly={!editName} />
          <FaWrench onClick={() => setEditName(!editName)} />
        </div>
        <div>stage of care</div>
        <div>template</div>
      </div>
      <div>body</div>
      <div>
        <button>Save</button>
      </div>
    </div>
  );
};
