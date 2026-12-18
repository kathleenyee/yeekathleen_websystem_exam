import React, { useState } from 'react';

const CoffeeGreetings = ({ pageTitle, name, cemail, bio, aboutme }) => {
    const [Fname, setName] = useState(name);
    const [Comemail, setComemail] = useState(cemail);
    const [Cambio, setCambio] = useState(bio);
    const [about, setAbout] = useState(aboutme);

    return (
        <>
            <div>
                {pageTitle === "Coffee" && (
                    <>
                    
                    </>
                )}
            </div>
        </>
    )
}

export default CoffeeGreetings;