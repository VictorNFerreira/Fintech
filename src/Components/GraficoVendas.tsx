import React from "react";
import type {Venda} from "../DataContext";
import { CartesianGrid, Legend, Line, LineChart, ResponsiveContainer, Tooltip, XAxis, YAxis } from "recharts";

type VendaDiaria =
{
    data: string,
    pago: number,
    processando: number,
    falha: number,

}

function transformData(data: Venda[]): VendaDiaria[]
{
    const dias = data.reduce((acc: {[key: string]: VendaDiaria}, venda) =>
    {
        const dia = venda.data.split(" ")[0];

        if(!acc[dia])
            acc[dia] = {data: dia, pago: 0, processando: 0, falha: 0};
        acc[dia][venda.status] += venda.preco;

        return acc;

    }, {});

    return Object.values(dias);

}

function GraficoVendas({data}: {data: Venda[]})
{
    const transofrmedData = transformData(data);

    return <ResponsiveContainer width="100%" height={400}>
        <LineChart width={400} height={400} data={transofrmedData}>
            <XAxis dataKey="data"/>
            <YAxis/>
            <Tooltip/>
            <CartesianGrid stroke="#f5f5f5"/>
            <Line type="monotone" dataKey="pago" stroke="#aa66ff" strokeWidth={3}/>
            <Line type="monotone" dataKey="processando" stroke="#ffcc22" strokeWidth={3}/>
            <Line type="monotone" dataKey="falha" stroke="#330000" strokeWidth={3}/>
            <Legend/>
        </LineChart>
    </ResponsiveContainer>

}

export default GraficoVendas;
