import React from "react";
import MesButton from "./MesButton";

function Meses()
{
    return <div className="flex">
        <MesButton mes={-2}/>
        <MesButton mes={-1}/>
        <MesButton mes={0}/>
    </div>

}

export default Meses;
