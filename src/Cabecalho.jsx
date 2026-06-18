import { useState } from "react"
export default function Cabecalho() {
    const [valor, setNumero] = useState(0);
    return (
        <div>
            <h1>
                {valor}
            </h1>
            <button onClick={() => setNumero(valor + 1)}>
                Click
            </button>
        </div>
    )
}