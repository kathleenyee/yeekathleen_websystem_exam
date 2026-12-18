import React, { useState } from "react";

const StatusPizzaGreetings = ({ pageTitle, name, cemail, bio, aboutme }) => {
  const [fname, setFname] = useState("Author");
  const [comemail, setComemail] = useState(cemail || "author@example.com");
  const [combio, setCombio] = useState(bio || "Try");
  const [about, setAbout] = useState(aboutme || "");
  const [contact, setContact] = useState("Number");

  return (
    <>
      {pageTitle === "StatusPizza" && (
        <div>
          <h3>Greetings from: {name}</h3>
          <p>Author: {fname}</p>
          <p>Email: {comemail}</p>
          <p>Bio: {combio}</p>
          <input
            type="text"
            placeholder="Update about..."
            value={about}
            onChange={(e) => setAbout(e.target.value)}
          />
          {about && <p>{about}</p>}
        </div>
      )}

      {pageTitle === "Bible" && (
        <>
          <h3>Contact: {name}</h3>
          <input
            type="text"
            value={contact}
            onChange={(e) => setContact(e.target.value)}
          />
          <h1>{contact}</h1>
        </>
      )}
    </>
  );
};

export default StatusPizzaGreetings;