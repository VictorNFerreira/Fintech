import React from "react";
import {DataContext} from "../DataContext";

const buttonStyle: React.CSSProperties =
{
    padding: "var(--gap-2) var(--gap-1)",
    border: "none",
    fontWeight: "bold",
    textTransform: "capitalize",
    color: "var(--cor-2)",
    background: "var(--cor-3)",
    borderRadius: "var(--gap-2)",

}

function getNomeMes(mes: number)
{
    const date = new Date();
    date.setMonth(date.getMonth() + mes);
    return new Intl.DateTimeFormat("pt-BR", {month: "long"}).format(date);

}

function formatDate(date: Date)
{
    const dia = String(date.getDate()).padStart(2, "0");
    const mes = String(date.getMonth() + 1).padStart(2, "0");
    const ano = date.getFullYear();
    return `${ano}-${mes}-${dia}`;

}

function MesButton({mes}: {mes: number})
{
    const context = React.useContext(DataContext);

    function setMes(mes: number)
    {
        const date = new Date();
        date.setMonth(date.getMonth() + mes);
        const primeiroDia = new Date(date.getFullYear(), date.getMonth(), 1);
        const ultimoDia = new Date(date.getFullYear(), date.getMonth() + 1, 0);
        
        context?.setInicio(formatDate(primeiroDia));
        context?.setFinal(formatDate(ultimoDia));
    }

    return <button style={buttonStyle} onClick={() => setMes(mes)}>
        {getNomeMes(mes)}
    </button>

}

export default MesButton;
