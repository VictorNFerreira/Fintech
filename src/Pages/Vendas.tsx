import React from "react";
import {DataContext} from "../DataContext";
import VendaItem from "../Components/VendaItem";

function Vendas()
{
    const context = React.useContext(DataContext);
    
    if(!context?.data)
        return null;

    return <section>
        <ul>
            {context?.data.map(venda => <li key={venda.id}><VendaItem venda={venda}/></li>)}
        </ul>
    </section>

}

export default Vendas;
