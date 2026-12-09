import React from "react";
import {DataContext} from "../DataContext";
import VendaItem from "../Components/VendaItem";
import Loading from "../Components/Loading";

function Vendas()
{
    const context = React.useContext(DataContext);

    if(context?.loading == true)
        return <section>
            <Loading/>
        </section>
    
    if(!context?.data)
        return null;

    return <section>
        <ul>
            {context?.data.map(venda => <li key={venda.id}><VendaItem venda={venda}/></li>)}
        </ul>
    </section>

}

export default Vendas;
