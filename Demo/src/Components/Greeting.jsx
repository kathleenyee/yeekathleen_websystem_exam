import React from 'react';
import { useState, useEffect } from 'react';


const Greetings = ({ pageTitle, name, cemail, bio, aboutme}) => {
        // console.log(pageTitle)
        const [Fname, setName] = useState("Author");
        const [Comemail, setComemail] = useState("author@example.com");
        const [Combio, setCombio] = useState("Try");

        const [about, setAbout] = useState(aboutme);

        const [contact, setContact] = useState("Number");





        return (
        <>
            {/* {pageTitle == "Home" && ( */}
                <div>
                    

                    {pageTitle === "Home" && (
                    <>

                        {/* <h1>Welcome to {pageTitle} Page1</h1>
                        <h3>Greetings from: {name}</h3>
                        <h3>Company: {cemail}</h3>
                        <h3>Bio: {bio}</h3>
                      
                        <input type="text" value={Fname} onChange={(e) => setName(e.target.value)} />
                        <input type="text" value={Comemail} onChange={(e) => setComemail(e.target.value)} />
                        <input type="text" value={Combio} onChange={(e) => setCombio(e.target.value)} />
                        <h1>{Fname}</h1>
                        <h1>{Comemail}</h1>
                        <h1>{Combio}</h1> */}
                    </>


                     )}

                     {pageTitle === "Coffee" && (
                    <>

                        {/* <h1>Welcome to {pageTitle} Page1</h1>
                        <h3>Greetings from: {name}</h3>
                        <input type="text" value={about} onChange={(e) => setAbout(e.target.value)} />
                        <h1>{about}</h1> */}

                    </>

                     )}

                     {pageTitle === "BaconMockup" && (
                    <>
                        {/* <input type="text" value={contact} onChange={(e) => setContact(e.target.value)} />
                        <h3>Contact: {name}</h3>
                        <h1>{contact}</h1> */}
                    </>

                     )}

                     
                     

                    
                    {/* // ):(
                    //     <>
                    //     <h1>Other Page</h1>
                    //     </> */}
                </div>
            
            
        </>
    )
}



export default Greetings;