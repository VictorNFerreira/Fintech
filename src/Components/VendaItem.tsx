import React from "react";
import type {Venda} from "../DataContext";

function VendaItem({venda}: {venda: Venda})
{
    return <div className="venda box mb">
        <a href="" style={{fontFamily: "monospace"}}>{venda.id}</a>
        <p>{venda.nome}</p>
        <span>{venda.preco.toLocaleString("pt-BR", { style: "currency", currency: "BRL" })}</span>
    </div>

}

export default VendaItem;
