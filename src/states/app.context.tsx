import React, { createContext, useEffect, useState } from "react";

export const AppContext = createContext<any>({});
export const AppContextProvider = ({ children }: any) => {
  const [user, setUser] = useState({});
  const context = {
    user,
    setUser,
  };
  useEffect(() => {
    const user = localStorage.getItem("user");
    if (user) setUser(JSON.parse(user));
  }, []);
  return <AppContext.Provider value={context}>{children}</AppContext.Provider>;
};
