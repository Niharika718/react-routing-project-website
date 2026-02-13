import data from "../../data";
import {useNavigate} from 'react-router-dom'
function Recipes() {
    const nav=useNavigate()
    return (
        <div
            style={{
                display:'flex',
                justifyContent: 'center',
                alignItems: 'center',
                flexWrap:'wrap',
                gap:'20px',
                padding: "20px",
                backgroundColor: "#f3f4f6",
                minHeight: "100vh",
            }}
        >
            {data.recipes.map((v, i) => {
                return (
                    <div 
                    
                        key={i}
                        style={{
                            width: "220px",
                            display: "inline-block",
                            margin: "15px",
                            backgroundColor: "white",
                            padding: "15px",
                            borderRadius: "14px",
                            boxShadow: "0px 4px 12px rgba(0,0,0,0.1)",
                            textAlign: "center",
                            verticalAlign: "top",
                        }}
                        onClick={()=>{nav(`${v.id}`)}}
                    >
                        <h1
                            style={{
                                fontSize: "16px",
                                color: "#222",
                                marginBottom: "10px",
                            }}
                        >
                            {v.name}{" "}
                            <span style={{ fontSize: "12px", color: "gray" }}>({i})</span>
                        </h1>

                        <img
                            src={v.image}
                            alt={v.name}
                            style={{
                                width: "150px",
                                height: "150px",
                                objectFit: "cover",
                                borderRadius: "12px",
                            }}
                        />
                    </div>
                );
            })}
        </div>
    );
}

export default Recipes;