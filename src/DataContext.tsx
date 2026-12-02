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
    data: string

}

interface InterDataContext
{
    data: Venda[] | null,
    loading: boolean,
    error: string | null

}

export const DataContext = React.createContext<InterDataContext | null>(null);

export function DataProvider({children}: React.PropsWithChildren)
{
    const {data, loading, error} = useFetch<Venda[]>("https://data.origamid.dev/vendas/");

    return <DataContext.Provider value={{data, loading, error}}>
        {children}
    </DataContext.Provider>

}
