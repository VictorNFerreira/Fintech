import React from "react";
import DateRange from "./DateRange";
import Meses from "./Meses";
import { useLocation } from "react-router-dom";

function Header()
{
    const [titulo, setTitulo] = React.useState("Resumo");
    const local = useLocation();
    React.useEffect(() =>
    {
        if(local.pathname == "/")
        {
            setTitulo("Resumo");
            document.title = "Fintech | Resumo"
            
        }
        else if(local.pathname == "/vendas")
        {
            setTitulo("Vendas");
            document.title = "Fintech | Vendas"

        }

    }, [local]);

    return <header className="mb">
        <div className="daterange mb">
            <DateRange/>
            <h1 className="box bg-3">{titulo}</h1>
        </div>
        
        <Meses/>
    </header>

}

export default Header;
