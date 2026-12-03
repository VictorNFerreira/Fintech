import React from "react";
import DateInput from "./DateInput";
import {DataContext} from "../DataContext";

function DateRange()
{
    const context = React.useContext(DataContext);

    return <form className="box flex" onSubmit={(event) => event.preventDefault()}>
        <DateInput id="inicio" label="Início" value={context?.inicio} onChange={({target}) => context?.setInicio(target.value)}/>
        <DateInput id="final" label="Final" value={context?.final} onChange={({target}) => context?.setFinal(target.value)}/>
    </form>

}

export default DateRange;
