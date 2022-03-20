import React, { createContext, useEffect, useState } from "react";
import { refreshUser } from "../api";

export const AppContext = createContext<any>({});
export const AppContextProvider = ({ children }: any) => {
  const [user, setUser] = useState<any>({});
  const [primary, setPrimary] = useState<any>({});
  const [loading, setLoading] = useState(true);
  const context = {
    user,
    setUser,
    loading,
    primary,
    setPrimary,
  };

  const getUser = async (refresh: string) => {
    const { user, primary } = await refreshUser(refresh);
    // console.log(userRes);
    setUser({ ...user, primary });
    setLoading(false);
  };

  useEffect(() => {
    console.log(primary);
    console.log(context);
  }, [primary]);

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
