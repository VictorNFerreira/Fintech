import React from "react";
import {useParams} from "react-router-dom";
import useFetch from "../Hooks/useFetch";
import type {Venda as TVenda} from "../DataContext";
import Loading from "../Components/Loading";

type VendaSemData = Omit<TVenda, "data">;

function Venda()
{
    const {id} = useParams();
    const {data, loading, error} = useFetch<VendaSemData>(`https://data.origamid.dev/vendas/${id}`);

    if(loading == true)
        return <section>
            <Loading/>
        </section>

    if(data == null)
        return null;

    return <section>
        <div className="id box mb">ID: {data.id}</div>
        <div className="box mb">Nome: {data.nome}</div>
        <div className="box mb">Preço: {data.preco.toLocaleString("pt-BR", {style: "currency", currency: "BRL"})}</div>
        <div className="box mb" style={{textTransform: "capitalize"}}>Status: {data.status}</div>
        <div className="box mb" style={{textTransform: "capitalize"}}>Pagamento: {data.pagamento}</div>
    </section>

}

export default Venda;
