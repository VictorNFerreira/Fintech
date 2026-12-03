import React from "react";

const labelStyle: React.CSSProperties =
{
    display: "block",
    padding: "var(--gap-1) 12px",
    marginBottom: "var(--gap-1)",
    fontSize: "1rem",
    fontWeight: "bold",
    color: "var(--cor-2)",
    background: "var(--cor-4)",
    borderRadius: "var(--gap-2)",

}

const inputStyle: React.CSSProperties =
{
    padding: "var(--gap-1) 12px",
    border: "none",
    fontFamily: "monospace",
    fontSize: "1rem",
    color: "var(--cor-2)",
    background: "var(--cor-4)",
    borderRadius: "var(--gap-2)",

}

type DateInputProps = React.ComponentProps<"input"> &
{
    id: string,
    label: string

}

function DateInput({id, label, ...props}: DateInputProps)
{
    return <div>
        <label style={labelStyle} htmlFor={id}>{label}</label>
        <input style={inputStyle} id={id} type="date" name={id} {...props}/>
    </div>

}

export default DateInput;
