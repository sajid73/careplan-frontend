import React, { createContext, useEffect, useState } from "react";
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
  useEffect(() => {
    const email = localStorage.getItem("email");
    if (!email) setLoading(false);
    const user = users.find((usr) => {
      console.log(usr.email, email);
      return email?.includes(usr.email);
    });
    console.log(user, typeof email);
    setUser(user);
    setLoading(false);
  }, []);
  return <AppContext.Provider value={context}>{children}</AppContext.Provider>;
};
