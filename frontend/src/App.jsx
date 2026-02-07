import { useState,useEffect } from "react"
import axios from "axios"
import Table from "./conponments/Table";
function App() {
  const [users,setusers] = useState([]);

  useEffect(()=>{
    const getusers = async()=>{
      try {
      const res = await axios.get('/api/users');
      setusers(res.data);
      } catch (error) {
        console.error(error);
      }
    }
    getusers();
  },[])

  return (
    <>
    <Table users={users}/>
    </>
  )
}

export default App
