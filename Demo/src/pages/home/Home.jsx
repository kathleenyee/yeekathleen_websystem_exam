import Greeting from "../../Components/Greeting";
import Cards from "../../Components/Cards";
import { useState, useEffect } from "react";
import axois from "axios";

const Home = () => {
    const [data, setData] = useState(null)
    const baseUrl = "https://dragonball-api.com/api"

    const fetchData = async () => {
      try{
          const apiResdata = await axois.get(`${baseUrl}/characters`)
          console.log("Fetched data:", apiResdata)
          setData(apiResdata.data.items)
          console.log("Data state updated:", data)
      }
       catch(error){
        console.error("Error fecthing data:", error)
       }
    }

    useEffect(() => {
        fetchData();
    }, []);

  return (
    <>
        <h1>Home Page</h1>
        {/* <Greeting pageTitle="Home" name = "Raymark"/> */}

        <Cards dragonballData ={data}/>
        
        
    </>
  )

}
export default Home;


  // const [name, setName] = useState("Author");
  // const [cemail, setCemail] = useState("author@example.com");
  // const [bio, setBio] = useState("Try ");

  // useEffect(() => {
  //     setName("Raymark")
  //     alert('Change content values')
  // }, [name] )


// {/* <input type="text" value={name} onChange={(e) => setName(e.target.value)} />
        // <input type="text" value={cemail} onChange={(e) => setCemail(e.target.value)} />
        // <input type="text" value={bio} onChange={(e) => setBio(e.target.value)} />
        // <h1>{name}</h1>
        // <h1>{cemail}</h1>
        // <h1>{bio}</h1> */}