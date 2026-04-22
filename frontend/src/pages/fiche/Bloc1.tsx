import type { FicheData } from '../../api';
import { C, FONT_UI, FONT_NUM, BlockHead, Dot, TH, TD, TOK, type T } from './shared';

interface BalanceGlyphProps { delta: number; active: number | boolean; }
function BalanceGlyph({ delta, active }: BalanceGlyphProps) {
  if (!active) return <span style={{color:C.text3, fontFamily:FONT_NUM, fontSize:12}}>○</span>;
  if (delta > 0) return (
    <span style={{
      display:"inline-flex", alignItems:"center", gap:4,
      padding:"3px 9px", borderRadius:99,
      background: TOK.VSO.tint, color: TOK.VSO.ink,
      fontFamily: FONT_NUM, fontSize: 11.5, fontWeight:500
    }}>↑ +{delta}</span>
  );
  if (delta < 0) return (
    <span style={{
      display:"inline-flex", alignItems:"center", gap:4,
      padding:"3px 9px", borderRadius:99,
      background: TOK.REF.tint, color: TOK.REF.ink,
      fontFamily: FONT_NUM, fontSize: 11.5, fontWeight:500
    }}>↓ {delta}</span>
  );
  return <span style={{color:C.text3, fontFamily:FONT_NUM, fontSize:12}}>=</span>;
}

interface Bloc1Props { data: FicheData; t: T; }

export default function Bloc1({ data, t }: Bloc1Props) {
  const rows = data.bloc1;
  const s1 = TOK.VSO, s2 = TOK.VAO, s3 = TOK.REF, hm = TOK.HM;

  return (
    <section style={{ marginTop: 64 }}>
      <BlockHead num="01" title={t.b1}/>

      <div style={{
        background: C.surf, border: `1px solid ${C.line}`,
        borderRadius: 16, overflow: "hidden"
      }}>
        <table style={{ width:"100%", borderCollapse:"collapse", tableLayout:"fixed" }}>
          <colgroup>
            <col style={{width:"11%"}}/>
            <col style={{width:"8%"}}/><col style={{width:"8%"}}/>
            <col style={{width:"8%"}}/><col style={{width:"6%"}}/>
            <col style={{width:"8%"}}/><col style={{width:"6%"}}/>
            <col style={{width:"8%"}}/><col style={{width:"6%"}}/>
            <col style={{width:"8%"}}/><col style={{width:"6%"}}/>
            <col style={{width:"17%"}}/>
          </colgroup>
          <thead>
            <tr>
              <th style={{...TH, textAlign:"left", paddingLeft:20}}>{t.month}</th>
              <th style={TH}>{t.opened}</th>
              <th style={TH}>{t.closed}</th>
              <th style={{...TH, color:s1.ink}} colSpan={2}>{data.header.s1}</th>
              <th style={{...TH, color:s2.ink}} colSpan={2}>{data.header.s2}</th>
              <th style={{...TH, color:s3.ink}} colSpan={2}>{data.header.s3}</th>
              <th style={TH} colSpan={2}>HM</th>
              <th style={{...TH, textAlign:"left", paddingLeft:16}}>Δ backlog</th>
            </tr>
          </thead>
          <tbody>
            {rows.map((r, i) => {
              const bal = r.doc_ferme - r.nvx;
              const hiBg = r.is_current ? "rgba(10,132,255,0.06)" : "transparent";
              return (
                <tr key={i} style={{ background: hiBg }}>
                  <td style={{
                    ...TD, textAlign:"left", paddingLeft: 20,
                    fontFamily: FONT_UI, fontSize: 13.5,
                    fontWeight: r.is_current ? 600 : 400,
                    color: r.is_current ? C.accent : C.text
                  }}>
                    {r.label}
                  </td>
                  <td style={{...TD, color: TOK.OPEN.ink}}>{r.nvx || <span style={{color:C.text3}}>·</span>}</td>
                  <td style={{...TD, color: TOK.VSO.ink}}>{r.doc_ferme || <span style={{color:C.text3}}>·</span>}</td>

                  <td style={{...TD, color:s1.ink, fontWeight:500}}>{r.s1 || <span style={{color:C.text3}}>·</span>}</td>
                  <td style={{...TD, color:C.text3, fontSize:11}}>{r.s1_pct != null ? `${r.s1_pct}%` : "—"}</td>

                  <td style={{...TD, color:s2.ink, fontWeight:500}}>{r.s2 || <span style={{color:C.text3}}>·</span>}</td>
                  <td style={{...TD, color:C.text3, fontSize:11}}>{r.s2_pct != null ? `${r.s2_pct}%` : "—"}</td>

                  <td style={{...TD, color:s3.ink, fontWeight:500}}>{r.s3 || <span style={{color:C.text3}}>·</span>}</td>
                  <td style={{...TD, color:C.text3, fontSize:11}}>{r.s3_pct != null ? `${r.s3_pct}%` : "—"}</td>

                  <td style={{...TD, color:hm.ink}}>{r.hm || <span style={{color:C.text3}}>·</span>}</td>
                  <td style={{...TD, color:C.text3, fontSize:11}}>{r.hm_pct != null ? `${r.hm_pct}%` : "—"}</td>

                  <td style={{...TD, textAlign:"left", paddingLeft: 16}}>
                    <BalanceGlyph delta={bal} active={r.nvx || r.doc_ferme}/>
                  </td>
                </tr>
              );
            })}
          </tbody>
        </table>
      </div>

      <div style={{
        display:"flex", gap:24, marginTop:16, flexWrap:"wrap",
        fontFamily: FONT_UI, fontSize:11, color: C.text2
      }}>
        <span style={{display:"inline-flex",gap:6,alignItems:"center"}}>
          <Dot c={TOK.VSO.bar}/> backlog en réduction
        </span>
        <span style={{display:"inline-flex",gap:6,alignItems:"center"}}>
          <Dot c={TOK.REF.bar}/> backlog en accumulation
        </span>
        <span style={{display:"inline-flex",gap:6,alignItems:"center"}}>
          <Dot c={TOK.HM.bar}/> {t.noActivity}
        </span>
      </div>
    </section>
  );
}
