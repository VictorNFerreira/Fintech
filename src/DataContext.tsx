import React from "react";
import useFetch from "./Hooks/useFetch";

export type Venda =
{
    id: string,
    nome: string,
    preco: number,
    status: "pago" | "processando" | "falha",
    pagamento: "boleto" | "cartao" | "pix",
    parcelas: number | null,
    data: string,

}

interface InterDataContext
{
    data: Venda[] | null,
    loading: boolean,
    error: string | null,
    inicio: string,
    setInicio: React.Dispatch<React.SetStateAction<string>>,
    final: string,
    setFinal: React.Dispatch<React.SetStateAction<string>>,

}

export const DataContext = React.createContext<InterDataContext | null>(null);

function getDate(dias: number): string
{
    const date = new Date();
    date.setDate(date.getDate() - dias);
    const dia = String(date.getDate()).padStart(2, "0");
    const mes = String(date.getMonth() + 1).padStart(2, "0");
    const ano = date.getFullYear();
    return `${ano}-${mes}-${dia}`;

}

export function DataProvider({children}: React.PropsWithChildren)
{
    const [inicio, setInicio] = React.useState(getDate(30));
    const [final, setFinal] = React.useState(getDate(0));

    const {data, loading, error} = useFetch<Venda[]>(`https://data.origamid.dev/vendas/?inicio=${inicio}&final=${final}`);

    return <DataContext.Provider value={{data, loading, error, inicio, setInicio, final, setFinal}}>
        {children}
    </DataContext.Provider>

}
