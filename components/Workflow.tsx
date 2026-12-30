'use client';
import { useState } from 'react';
import { ArrowRight, Terminal, RotateCcw, Check, X } from 'lucide-react';

const stages = ['SDD', 'MCP', 'Agente', 'Pruebas'];
const steps = [
  ['Definir el criterio', 'Consultar datos'],
  ['Leer una muestra', 'Generar código'],
  ['Revisar la propuesta', 'Ejecutar pruebas'],
  ['Falló el caso límite', 'Corregir y probar'],
  ['Pasaron las tres pruebas', 'Repetir demo'],
];

export default function Workflow() {
  const [step, setStep] = useState(0);
  const [limit, setLimit] = useState(80);
  const fixed = step === 4;
  // The displayed comparison and the local checks share the same threshold.
  const samples = [limit - 1, limit, limit + 1];
  const results = samples.map((score, i) => {
    const accepted = fixed ? score >= limit : score > limit;
    return { score, accepted, passed: accepted === (i !== 0) };
  });
  return (
    <section className="workflow" aria-label="Demo interactiva de desarrollo asistido por IA">
      <div className="console-title">
        <Terminal /> AstroLens <span>Simulación local</span>
      </div>
      <ol className="steps">
        {stages.map((label, i) => (
          <li
            key={label}
            aria-current={Math.min(step, 3) === i ? 'step' : undefined}
            className={step > i ? 'done' : ''}
          >
            {label}
          </li>
        ))}
      </ol>
      <div aria-live="polite" className="console-output">
        <div key={step}>
          <h4>{steps[step][0]}</h4>
          {step === 0 && (
            <>
              <p>
                ¿Qué candidatos a lente gravitacional pasan a revisión? Incluye los que igualen o superen
                el umbral.
              </p>
              <label>
                Umbral de probabilidad <output>{limit} %</output>
                <input
                  aria-label="Umbral de probabilidad"
                  type="range"
                  value={limit}
                  min={50}
                  max={95}
                  step={5}
                  onChange={(e) => setLimit(Number(e.target.value))}
                />
              </label>
            </>
          )}
          {step === 1 && (
            <>
              <p>
                El agente consulta tres candidatos de ejemplo mediante MCP. Uno de ellos está justo en el
                límite.
              </p>
              <code>getCandidates() → [{samples.join(', ')}]</code>
            </>
          )}
          {step === 2 && (
            <>
              <p>
                El agente propone este filtro. ¿Qué pasará con el candidato que tiene un {limit} % de
                probabilidad?
              </p>
              <code>candidates.filter(p =&gt; p &gt; {limit})</code>
            </>
          )}
          {step >= 3 && (
            <>
              <code>
                candidates.filter(p =&gt; p <mark>{fixed ? '>=' : '>'}</mark> {limit})
              </code>
              {results.map(({ score, accepted, passed }) => (
                <div className="result" key={score} data-pass={passed}>
                  {passed ? <Check /> : <X />}
                  {score} % <span>{accepted ? 'Pasa' : 'Se excluye'}</span>
                  <b>{passed ? 'OK' : 'Debe pasar'}</b>
                </div>
              ))}
            </>
          )}
        </div>
      </div>
      <button className="btn solid" onClick={() => setStep((step + 1) % steps.length)}>
        {steps[step][1]}
        {fixed ? <RotateCcw /> : <ArrowRight />}
      </button>
    </section>
  );
}
