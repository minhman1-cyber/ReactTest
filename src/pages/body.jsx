import { useEffect } from "react";
import { useState } from "react"

export default function Body(){
    const [object, setObject] = useState([]); 
    const [subject, setSubject] = useState([]); 

    const getSubjects = async () => {
        const url = "/subjecs.json";
        const rs = await fetch(url);
        const data = await rs.json();
        setSubject(data);
    };

    const getObject = async () =>{
        const url = "/objects.json";
        const rs = await fetch(url);
        const data = await rs.json();
        setObject(data);
    }

    useEffect(()=>{
        getObject();
        getSubjects();
    }, [])
    return(
        <>
                <section class="banner">
                    <img src="https://caodang.fpt.edu.vn/wp-content/uploads/caodangfptpolytechnic-lienhe-1.jpg" alt="FPT Aptech Banner"/>
                </section>

                <section class="learn-section">
                    <h2>SHOULD WHO LEARN PROGRAMING IN FPT APTECH?</h2>
                    <div className="cards">
                    {object.map((item) => (
                        <div key={item.id} className="card">
                        <img src={item.image} alt={item.title} />
                        <h3>{item.title}</h3>
                        <p>{item.description}</p>
                        </div>
                    ))}
                    </div>
                </section>

                <section class="course-section">
                    <h2>WHAT IS THE COURSE PROGRAM?</h2>
                    <div class="icons">
                        {subject.map((item) => (
                            <img src={item.image}/>
                        ))}
                    </div>
                    <p>{subject[0]?.description}</p>
                </section>
        </>
    )
}