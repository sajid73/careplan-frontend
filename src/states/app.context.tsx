import React, { createContext, useEffect, useState } from "react";
import { refreshUser } from "../api";
import { users } from "./demoDb";

export const AppContext = createContext<any>({});
export const AppContextProvider = ({ children }: any) => {
  const [user, setUser] = useState<any>({});
  const [loading, setLoading] = useState(true);
  const context = {
    user,
    setUser,
    loading,
  };

  const getUser = async (refresh: string) => {
    const userRes = await refreshUser(refresh);
    console.log(userRes);
    setUser(userRes);
    setLoading(false);
  };

  useEffect(() => {
    const refresh = localStorage.getItem("refresh");
    if (!refresh) {
      setLoading(false);
      return;
    }
    getUser(refresh);
    // const user = users.find((usr) => {
    //   return email?.includes(usr.email);
    // });
    // console.log(user, typeof email);
    // setUser(user);
    // setLoading(false);
  }, []);
  return <AppContext.Provider value={context}>{children}</AppContext.Provider>;
};
