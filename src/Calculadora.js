import { useState } from "react";
import "./styles.css"; // Importar estilos

const Contador = () => {
  const [pantalla, setPantalla] = useState(""); // lo que el usuario escribe
  const [numGuardado, setNumGuardado] = useState(null); // el numero anterior
  const [operador, setOperador] = useState(null); // operador  (+, -, *, /)

  // numero en pantalla
  const inputNumber = (num) => {
    setPantalla(pantalla + num);
  };

  // guardar el numero en la pantalla
  const elegirOperador = (op) => {
    setNumGuardado(Number(pantalla)); // tomo el numero en pantalla
    setOperador(op); // guardar operador
    setPantalla(""); // limpiar pantalla
  };

  //  "="
  const calcular = () => {
    if (numGuardado === null || operador === null) return;

    let resultado;
    const numeroActual = Number(pantalla);

    switch (operador) {
      case "+":
        resultado = numGuardado + numeroActual;
        break;
      case "-":
        resultado = numGuardado - numeroActual;
        break;
      case "*":
        resultado = numGuardado * numeroActual;
        break;
      case "/":
        resultado = numGuardado / numeroActual;
        break;
      default:
        resultado = numeroActual;
    }

    setPantalla(resultado.toString()); // muestro el resultado
    setNumGuardado(null); // limpio
    setOperador(null);
  };

  // Eliminar pantalla
  const limpiar = () => {
    setPantalla("");
    setNumGuardado(null);
    setOperador(null);
  };

  return (
    <div className="calculadora">
      {/* Pantalla de la calculadora */}
      <div className="pantalla">{pantalla || "0"}</div>

      <div className="botones">
        <button onClick={() => inputNumber("7")}>7</button>
        <button onClick={() => inputNumber("8")}>8</button>
        <button onClick={() => inputNumber("9")}>9</button>
        <button onClick={() => elegirOperador("/")}>/</button>

        <button onClick={() => inputNumber("4")}>4</button>
        <button onClick={() => inputNumber("5")}>5</button>
        <button onClick={() => inputNumber("6")}>6</button>
        <button onClick={() => elegirOperador("*")}>*</button>

        <button onClick={() => inputNumber("1")}>1</button>
        <button onClick={() => inputNumber("2")}>2</button>
        <button onClick={() => inputNumber("3")}>3</button>
        <button onClick={() => elegirOperador("-")}>-</button>

        <button onClick={() => inputNumber("0")}>0</button>
        <button onClick={limpiar}>C</button>
        <button onClick={calcular}>=</button>
        <button onClick={() => elegirOperador("+")}>+</button>
      </div>
    </div>
  );
};

export default Contador;
