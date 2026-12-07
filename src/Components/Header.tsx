import React from "react";
import DateRange from "./DateRange";
import Meses from "./Meses";

function Header()
{
    const [titulo, setTitulo] = React.useState("Resumo");

    return <header className="mb">
        <div className="daterange mb">
            <DateRange/>
            <h1 className="box bg-3">{titulo}</h1>
        </div>
        
        <Meses/>
    </header>

}

export default Header;
