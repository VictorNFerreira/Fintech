import React from "react";
import type {Venda} from "../DataContext";
import {NavLink} from "react-router-dom";

function VendaItem({venda}: {venda: Venda})
{
    return <div className="venda box">
        <NavLink to={`/vendas/${venda.id}`} style={{fontFamily: "monospace"}}>{venda.id}</NavLink>
        <p>{venda.nome}</p>
        <span>{venda.preco.toLocaleString("pt-BR", { style: "currency", currency: "BRL" })}</span>
    </div>

}

export default VendaItem;
