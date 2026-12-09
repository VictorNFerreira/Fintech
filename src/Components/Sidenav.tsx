import React from "react";
import FintechSVG from "../../assets/FintechSVG";
import resumo from "../../assets/icons/resumo.svg";
import vendas from "../../assets/icons/vendas.svg";
import webhooks from "../../assets/icons/webhooks.svg";
import configuracoes from "../../assets/icons/configuracoes.svg";
import contato from "../../assets/icons/contato.svg";
import sair from "../../assets/icons/sair.svg";
import {NavLink} from "react-router-dom";

function Sidenav()
{
    return <nav className="sidenav box bg-3">
        <FintechSVG title="Fintech"/>

        <ul>
            <li><span><img src={resumo}/></span><NavLink to="/">Resumo</NavLink></li>
            <li><span><img src={vendas}/></span><NavLink to="/vendas">Vendas</NavLink></li>
            <li><span><img src={webhooks}/></span><a href="">WebHooks</a></li>
            <li><span><img src={configuracoes}/></span><a href="">Configurações</a></li>
            <li><span><img src={contato}/></span><a href="">Contato</a></li>
            <li><span><img src={sair}/></span><a href="">Sair</a></li>
        </ul>
    </nav>

}

export default Sidenav;
