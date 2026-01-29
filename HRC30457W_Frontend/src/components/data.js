import axios from "axios";
 export const getData = async () => {
  let response = await axios.get(" http://localhost:8020/adarsh_project/Showdata");
  
  return response.data.data;
}