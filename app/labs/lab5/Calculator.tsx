"use client";

import { useState } from "react";

type CalculatorResponse = {
  a?: number;
  b?: number;
  operation?: string;
  result?: number;
  error?: string;
};

const symbols: Record<string, string> = {
  add: "+",
  subtract: "-",
  multiply: "×",
  divide: "÷",
};

export default function CalculatorNextWebApiClient() {
  const [a, setA] = useState("");
  const [b, setB] = useState("");
  const [operation, setOperation] = useState("add");
  const [result, setResult] = useState("");
  const [error, setError] = useState("");

  const calculate = async (selectedOperation = operation) => {
    const params = new URLSearchParams({
      a,
      b,
      operation: selectedOperation,
    });
    const response = await fetch(`/api/lab5/calculator?${params}`);
    const data: CalculatorResponse = await response.json();

    if (!response.ok) {
      setResult("");
      setError(data.error ?? `HTTP ${response.status}`);
      return;
    }

    setError("");
    setResult(
      `${data.a} ${symbols[data.operation ?? selectedOperation]} ${data.b} = ${data.result}`,
    );
  };

  return (
    <div id="wd-calculator-next-web-api-client">
      <h3>Calculator (Next.js Web API)</h3>
      <label htmlFor="wd-calculator-a">A:</label>
      <input
        id="wd-calculator-a"
        value={a}
        onChange={(event) => setA(event.target.value)}
        className="mx-2 rounded border px-2 py-1"
        placeholder="A"
      />
      <label htmlFor="wd-calculator-b">B:</label>
      <input
        id="wd-calculator-b"
        value={b}
        onChange={(event) => setB(event.target.value)}
        className="mx-2 rounded border px-2 py-1"
        placeholder="B"
      />
      <label htmlFor="wd-calculator-operation">Operation:</label>
      <select
        id="wd-calculator-operation"
        value={operation}
        onChange={(event) => {
          const nextOperation = event.target.value;
          setOperation(nextOperation);
          calculate(nextOperation);
        }}
        className="mx-2 rounded border px-2 py-1"
      >
        <option value="add">+</option>
        <option value="subtract">-</option>
        <option value="multiply">×</option>
        <option value="divide">÷</option>
      </select>
      <button
        type="button"
        onClick={() => calculate()}
        className="rounded bg-blue-600 px-3 py-1 text-white"
      >
        Calculate
      </button>
      <input
        id="wd-calculator-result"
        value={result}
        readOnly
        className="mx-2 rounded border px-2 py-1"
      />
      {error && <p id="wd-calculator-error">{error}</p>}
    </div>
  );
}
