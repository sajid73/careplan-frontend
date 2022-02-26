import React from "react";

type Props = {
  children: React.ReactNode;
};

export const Layout = ({ children }: Props) => {
  return (
    <>
      <header>
        <h2>Header will be here</h2>
      </header>
      <main>{children}</main>
      <footer>
        <h2>Footer will be here</h2>
      </footer>
    </>
  );
};
