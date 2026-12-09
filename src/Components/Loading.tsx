import React from "react";

const loadingStyle: React.CSSProperties =
{
    width: "var(--gap-2)",
    height: "var(--gap-2)",
    border: "var(--gap-1) solid var(--cor-3)",
    borderRightColor: "var(--cor-4)",
    borderRadius: "50%",
    animation: "spin 1s infinite",

}

function Loading()
{
    return <div style={loadingStyle}></div>

}

export default Loading;
