import React from "react";
import useFetch from "./Hooks/useFetch";

type Venda =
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

export function DataProvider({children}: React.PropsWithChildren)
{
    const [inicio, setInicio] = React.useState("");
    const [final, setFinal] = React.useState("");

    const {data, loading, error} = useFetch<Venda[]>(`https://data.origamid.dev/vendas/?inicio=${inicio}&final=${final}`);

    return <DataContext.Provider value={{data, loading, error, inicio, setInicio, final, setFinal}}>
        {children}
    </DataContext.Provider>

}
