"use client";

import { useState } from "react";

const HTTP_SERVER = process.env.NEXT_PUBLIC_HTTP_SERVER;

export default function PathParameters() {
  const [a, setA] = useState("34");
  const [b, setB] = useState("23");
  const inputClassName = "rounded border border-neutral-300 px-3 py-1.5";
  const linkClassName = "rounded bg-blue-600 px-3 py-1.5 text-white";
  return (
    <div>
      <h3>Path Parameters</h3>
      <div className="mb-3 flex gap-2">
        <input
          className={inputClassName}
          value={a}
          onChange={(e) => setA(e.target.value)}
        />
        <input
          className={inputClassName}
          value={b}
          onChange={(e) => setB(e.target.value)}
        />
      </div>
      <div className="flex flex-wrap gap-2">
        <a
          id="wd-path-parameter-add"
          className={linkClassName}
          href={`${HTTP_SERVER}/lab5/add/${a}/${b}`}
        >
          Add {a} + {b}
        </a>
        <a
          id="wd-path-parameter-subtract"
          className={linkClassName}
          href={`${HTTP_SERVER}/lab5/subtract/${a}/${b}`}
        >
          Subtract {a} - {b}
        </a>
        <a
          id="wd-path-parameter-multiply"
          className={linkClassName}
          href={`${HTTP_SERVER}/lab5/multiply/${a}/${b}`}
        >
          Multiply {a} × {b}
        </a>
        <a
          id="wd-path-parameter-divide"
          className={linkClassName}
          href={`${HTTP_SERVER}/lab5/divide/${a}/${b}`}
        >
          Divide {a} ÷ {b}
        </a>
      </div>
    </div>
  );
}
