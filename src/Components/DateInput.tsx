import React from "react";

type DateInputProps = React.ComponentProps<"input"> &
{
    id: string,
    label: string

}

function DateInput({id, label, ...props}: DateInputProps)
{
    return <div>
        <label htmlFor={id}>{label}:</label>
        <input id={id} type="date" name={id} {...props}/>
    </div>

}

export default DateInput;
