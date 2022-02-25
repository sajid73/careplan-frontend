import axios from "axios";

export const getUsers = async () => {
  try {
    const res = await axios.get("https://jsonplaceholder.typicode.com/users");
    console.log(res);
    return res.data;
  } catch (error) {
    console.log(error);
  }
};
