import type { FicheData, Bloc3 as Bloc3Data, LotRow } from '../../api';
import { C, FONT_UI, FONT_NUM, BlockHead, Dot, TH, TD, TOK, fmt, type T } from './shared';
import Donut from './Donut';
import SideList from './SideList';

interface LotHealthBarProps { l: LotRow; keys: Bloc3Data; }
function LotHealthBar({ l, keys }: LotHealthBarProps) {
  const t = l.total;
  const seg: Array<{ v: number; c: string; alpha?: number; hatch?: boolean }> = [
    { v:(l as unknown as Record<string, number>)[keys.s1] ?? 0, c:TOK.VSO.bar },
    { v:(l as unknown as Record<string, number>)[keys.s2] ?? 0, c:TOK.VAO.bar },
    { v:(l as unknown as Record<string, number>)[keys.s3] ?? 0, c:TOK.REF.bar },
    { v:l.HM,       c:TOK.HM.bar, alpha:.7 },
    { v:l.open_ok,  c:TOK.OPEN.bar, alpha:.6 },
    { v:l.open_late,c:TOK.REF.bar, hatch:true }
  ];
  return (
    <div style={{
      display:"flex", height: 8, width:"100%",
      background: C.surf3, borderRadius: 99, overflow:"hidden"
    }}>
      {seg.map((s,i) => s.v > 0 ? (
        <div key={i} title={`${s.v}`} style={{
          width:`${(s.v/t)*100}%`,
          background: s.hatch
            ? `repeating-linear-gradient(45deg, ${s.c} 0 3px, rgba(255,69,58,.25) 3px 6px)`
            : s.c,
          opacity: s.alpha ?? 1
        }}/>
      ) : null)}
    </div>
  );
}

interface Bloc3Props { data: FicheData; t: T; }

export default function Bloc3({ data, t }: Bloc3Props) {
  const b3 = data.bloc3;
  const lotRec = (l: LotRow) => l as unknown as Record<string, number>;
  const totalRec = b3.total_row as unknown as Record<string, number>;
  return (
    <section style={{ marginTop: 64 }}>
      <BlockHead num="03" title={t.b3}/>

      <div style={{
        display:"flex", gap:18, flexWrap:"wrap", marginBottom: 14,
        fontFamily: FONT_UI, fontSize: 11, color: C.text2
      }}>
        <span style={{display:"inline-flex",gap:6,alignItems:"center"}}><Dot c={TOK.VSO.bar}/> {b3.s1}</span>
        <span style={{display:"inline-flex",gap:6,alignItems:"center"}}><Dot c={TOK.VAO.bar}/> {b3.s2}</span>
        <span style={{display:"inline-flex",gap:6,alignItems:"center"}}><Dot c={TOK.REF.bar}/> {b3.s3}</span>
        <span style={{display:"inline-flex",gap:6,alignItems:"center"}}><Dot c={TOK.HM.bar}/> HM</span>
        <span style={{display:"inline-flex",gap:6,alignItems:"center"}}><Dot c={TOK.OPEN.bar}/> {t.onTime}</span>
        <span style={{display:"inline-flex",gap:6,alignItems:"center"}}>
          <span style={{
            display:"inline-block", width:10, height:10, borderRadius:2,
            background:`repeating-linear-gradient(45deg, #FF453A 0 2px, rgba(255,69,58,.35) 2px 4px)`
          }}/> {t.late}
        </span>
      </div>

      <div style={{ display:"grid", gridTemplateColumns:"1.7fr 1fr", gap:28 }}>
        <div style={{
          background: C.surf, border: `1px solid ${C.line}`,
          borderRadius: 16, overflow: "hidden"
        }}>
          <table style={{ width:"100%", borderCollapse:"collapse" }}>
            <thead>
              <tr>
                <th style={{...TH, textAlign:"left", paddingLeft:20}}>{t.lot}</th>
                <th style={TH}>{t.tot}</th>
                <th style={{...TH, color:TOK.VSO.ink}}>{b3.s1}</th>
                <th style={{...TH, color:TOK.VAO.ink}}>{b3.s2}</th>
                <th style={{...TH, color:TOK.REF.ink}}>{b3.s3}</th>
                <th style={TH}>HM</th>
                <th style={{...TH, textAlign:"left", paddingLeft:18, width:"32%"}}>
                  {t.onTime} · {t.late}
                </th>
              </tr>
            </thead>
            <tbody>
              {b3.lots.map((l, i) => (
                <tr key={i}>
                  <td style={{
                    ...TD, textAlign:"left", paddingLeft:20,
                    fontFamily: FONT_UI, fontSize: 13.5, fontWeight: 500,
                    lineHeight: 1.3
                  }}>
                    <div style={{ color: C.text }}>{l.contractor || l.name}</div>
                    <div style={{ fontFamily: FONT_NUM, fontSize: 10.5, color: C.text3, marginTop: 2, letterSpacing: ".02em" }}>{l.name}</div>
                  </td>
                  <td style={TD}>{fmt(l.total)}</td>
                  <td style={{...TD, color:TOK.VSO.ink, fontWeight:500}}>{lotRec(l)[b3.s1]}</td>
                  <td style={{...TD, color:TOK.VAO.ink, fontWeight:500}}>{lotRec(l)[b3.s2]}</td>
                  <td style={{...TD, color:TOK.REF.ink, fontWeight:500}}>{lotRec(l)[b3.s3]}</td>
                  <td style={{...TD, color:TOK.HM.ink}}>{l.HM}</td>
                  <td style={{...TD, padding:"10px 0 10px 18px"}}>
                    <LotHealthBar l={l} keys={b3}/>
                  </td>
                </tr>
              ))}
              <tr>
                <td style={{
                  ...TD, textAlign:"left", paddingLeft:20,
                  fontFamily: FONT_UI, fontSize: 14, fontWeight: 600,
                  borderTop: `1px solid ${C.line2}`
                }}>{t.tot}</td>
                <td style={{...TD, fontWeight:600, borderTop:`1px solid ${C.line2}`}}>{fmt(b3.total_row.total)}</td>
                <td style={{...TD, color:TOK.VSO.ink, fontWeight:600, borderTop:`1px solid ${C.line2}`}}>{totalRec[b3.s1]}</td>
                <td style={{...TD, color:TOK.VAO.ink, fontWeight:600, borderTop:`1px solid ${C.line2}`}}>{totalRec[b3.s2]}</td>
                <td style={{...TD, color:TOK.REF.ink, fontWeight:600, borderTop:`1px solid ${C.line2}`}}>{totalRec[b3.s3]}</td>
                <td style={{...TD, color:TOK.HM.ink, fontWeight:600, borderTop:`1px solid ${C.line2}`}}>{b3.total_row.HM}</td>
                <td style={{
                  ...TD, padding:"10px 0 10px 18px",
                  borderTop: `1px solid ${C.line2}`
                }}>
                  <span style={{
                    display:"inline-flex", gap:10, fontFamily:FONT_NUM, fontSize:11.5
                  }}>
                    <span style={{color:TOK.OPEN.ink}}>{b3.total_row.open_ok} {t.ok}</span>
                    <span style={{color:C.text3}}>·</span>
                    <span style={{color:TOK.REF.ink}}>{b3.total_row.open_late} {t.lateShort}</span>
                  </span>
                </td>
              </tr>
            </tbody>
          </table>
        </div>

        <div style={{ display:"flex", flexDirection:"column", gap:18 }}>
          <Donut b3={b3} t={t}/>
          <SideList
            title={t.critical}
            items={b3.critical_lots.map(c => ({
              name:c.name, value:c.open_late,
              max:Math.max(...b3.critical_lots.map(x=>x.open_late))
            }))}
            tone={TOK.REF}
          />
          <SideList
            title={t.refRate}
            items={b3.refus_lots.map(([c,p]) => ({
              name:c.name, value:p,
              max:Math.max(...b3.refus_lots.map(([_n,q])=>q)),
              suffix:"%"
            }))}
            tone={TOK.REF}
          />
        </div>
      </div>
    </section>
  );
}
