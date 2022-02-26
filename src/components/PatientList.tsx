import React, { useEffect, useState } from "react";
import { Pagination } from "./Pagination";

export const PatientList = () => {
  const [itemPerPage, setItemPerPage] = useState(10);
  const [currentPage, setCurrentPage] = useState(1);
  const [totalPage, setTotalPage] = useState(() => Math.ceil(567 / itemPerPage));

  useEffect(() => {
    setTotalPage(Math.ceil(567 / itemPerPage));
  }, [itemPerPage]);
  return (
    <div>
      <p>Item per page: {itemPerPage}</p>
      <p>Current page: {currentPage}</p>
      <Pagination
        itemPerPage={itemPerPage}
        totalPage={totalPage}
        setCurrentPage={setCurrentPage}
        setItemPerPage={setItemPerPage}
        currentPage={currentPage}
      />
    </div>
  );
};
