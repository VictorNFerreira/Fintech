import React from "react";
import {DataContext} from "../DataContext";
import GraficoVendas from "../Components/GraficoVendas";
import Loading from "../Components/Loading";

function Resumo()
{
    const context = React.useContext(DataContext);

    if(context?.loading == true)
        return <section>
            <Loading/>
        </section>

    if(!context?.data)
        return null;

    return <section>
        <div className="resumo flex mb">
            <div className="box">
                <h2>Vendas</h2>
                <span>{context?.data.filter(venda => venda.status != "falha").reduce((acc, venda) => acc + venda.preco, 0).toLocaleString("pt-BR", {style: "currency", currency: "BRL"})}</span>
            </div>

            <div className="box">
                <h2>Recebido</h2>
                <span>{context?.data.filter(venda => venda.status == "pago").reduce((acc, venda) => acc + venda.preco, 0).toLocaleString("pt-BR", {style: "currency", currency: "BRL"})}</span>
            </div>

            <div className="box">
                <h2>Processando</h2>
                <span>{context?.data.filter(venda => venda.status == "processando").reduce((acc, venda) => acc + venda.preco, 0).toLocaleString("pt-BR", {style: "currency", currency: "BRL"})}</span>
            </div>
        </div>

        <div className="box mb">
            <GraficoVendas data={context?.data}/>
        </div>
    </section>

}

export default Resumo;
