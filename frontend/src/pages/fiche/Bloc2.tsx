import { useState } from 'react';
import type { FicheData, Bloc2 as Bloc2Data } from '../../api';
import { C, FONT_UI, FONT_NUM, BlockHead, Dot, TOK, fmt, type T } from './shared';

interface Bloc2Props { data: FicheData; t: T; }

type StackRow = { s1: number; s2: number; s3: number; hm: number; total: number };

export default function Bloc2({ data, t }: Bloc2Props) {
  const b2: Bloc2Data = data.bloc2;
  const [hover, setHover] = useState<number | null>(null);

  const W = 960, H = 320, pad = { l:56, r:24, t:24, b:36 };
  const n = b2.labels.length;
  const maxY = Math.max(...b2.totals);
  const xOf = (i: number) => pad.l + (i * (W - pad.l - pad.r)) / (n - 1);
  const yOf = (v: number) => pad.t + (H - pad.t - pad.b) * (1 - v / maxY);

  const stack: StackRow[] = b2.labels.map((_, i) => {
    const s1 = b2.s1_series[i], s2 = b2.s2_series[i], s3 = b2.s3_series[i];
    const hm = b2.hm_series[i], op = b2.open_series[i];
    return { s1, s2:s1+s2, s3:s1+s2+s3, hm:s1+s2+s3+hm, total:s1+s2+s3+hm+op };
  });

  const area = (keyLo: keyof StackRow | null, keyHi: keyof StackRow, color: string) => {
    const top = b2.labels.map((_, i) => `${xOf(i)},${yOf(stack[i][keyHi])}`).join(" L");
    const bot = b2.labels.slice().reverse().map((_, i) => {
      const idx = n - 1 - i;
      return `${xOf(idx)},${keyLo ? yOf(stack[idx][keyLo]) : yOf(0)}`;
    }).join(" L");
    return <path d={`M${top} L${bot} Z`} fill={color} opacity=".85"/>;
  };

  const yTicks = [0,.25,.5,.75,1].map(k => Math.round(maxY * k));

  return (
    <section style={{ marginTop: 64 }}>
      <BlockHead num="02" title={t.b2}/>

      <div style={{
        background: C.surf,
        border: `1px solid ${C.line}`,
        borderRadius: 16,
        padding: "24px 16px 12px"
      }}>
        <svg viewBox={`0 0 ${W} ${H}`} style={{ width:"100%", display:"block" }}>
          {yTicks.map((v, i) => (
            <g key={i}>
              <line x1={pad.l} x2={W-pad.r} y1={yOf(v)} y2={yOf(v)}
                    stroke={C.line} strokeWidth="1"/>
              <text x={pad.l-10} y={yOf(v)+3} textAnchor="end"
                    fontFamily={FONT_NUM} fontSize="10" fill={C.text3}>
                {fmt(v)}
              </text>
            </g>
          ))}

          {area(null,    "s1", TOK.VSO.bar)}
          {area("s1",    "s2", TOK.VAO.bar)}
          {area("s2",    "s3", TOK.REF.bar)}
          {area("s3",    "hm", TOK.HM.bar)}
          {area("hm", "total", TOK.OPEN.bar)}

          <path
            d={b2.totals.map((v,i) => `${i?"L":"M"}${xOf(i)},${yOf(v)}`).join(" ")}
            fill="none" stroke={C.text} strokeWidth="1.5" opacity=".9"
          />

          {b2.totals.map((v, i) => (
            <g key={i}
               onMouseEnter={() => setHover(i)}
               onMouseLeave={() => setHover(null)}
               style={{cursor:"pointer"}}>
              <circle cx={xOf(i)} cy={yOf(v)} r="4" fill={C.bg} stroke={C.text} strokeWidth="1.5"/>
              <circle cx={xOf(i)} cy={yOf(v)} r="14" fill="transparent"/>
            </g>
          ))}

          {b2.labels.map((l, i) => (
            <text key={i} x={xOf(i)} y={H-pad.b+18} textAnchor="middle"
                  fontFamily={FONT_NUM} fontSize="10" fill={C.text3}>
              {l}
            </text>
          ))}

          {hover != null && (
            <g>
              <line x1={xOf(hover)} x2={xOf(hover)} y1={pad.t} y2={H-pad.b}
                    stroke={C.text2} strokeDasharray="2 4" strokeWidth="1"/>
              <g transform={`translate(${Math.min(xOf(hover)+12, W-190)}, ${pad.t+8})`}>
                <rect width="178" height="108" rx="10" fill={C.surf2} stroke={C.line2} strokeWidth="1"/>
                <text x="12" y="22" fontFamily={FONT_UI} fontWeight="600" fontSize="13" fill={C.text}>
                  {b2.labels[hover]} · {fmt(b2.totals[hover])}
                </text>
                {([
                  {k:"s1_series" as const, c:TOK.VSO, lbl:data.header.s1},
                  {k:"s2_series" as const, c:TOK.VAO, lbl:data.header.s2},
                  {k:"s3_series" as const, c:TOK.REF, lbl:data.header.s3},
                  {k:"hm_series" as const, c:TOK.HM,  lbl:"HM"},
                  {k:"open_series" as const, c:TOK.OPEN, lbl:t.pending}
                ]).map((row,i) => (
                  <g key={i} transform={`translate(12, ${42+i*14})`}>
                    <circle cx="4" cy="-4" r="3" fill={row.c.bar}/>
                    <text x="14" y="0" fontFamily={FONT_NUM} fontSize="10.5" fill={C.text2}>
                      {row.lbl}
                    </text>
                    <text x="168" y="0" textAnchor="end" fontFamily={FONT_NUM} fontSize="10.5" fill={C.text}>
                      {fmt(b2[row.k][hover])}
                    </text>
                  </g>
                ))}
              </g>
            </g>
          )}
        </svg>

        <div style={{
          display:"flex", gap:18, marginTop:4, padding:"14px 8px 6px",
          borderTop: `1px solid ${C.line}`,
          fontFamily: FONT_UI, fontSize:11, color: C.text2, flexWrap:"wrap"
        }}>
          {[
            {c:TOK.VSO, l:data.header.s1},
            {c:TOK.VAO, l:data.header.s2},
            {c:TOK.REF, l:data.header.s3},
            {c:TOK.HM,  l:"HM"},
            {c:TOK.OPEN,l:t.pending}
          ].map((x,i)=>(
            <span key={i} style={{display:"inline-flex", gap:6, alignItems:"center"}}>
              <Dot c={x.c.bar}/> {x.l}
            </span>
          ))}
        </div>
      </div>
    </section>
  );
}
