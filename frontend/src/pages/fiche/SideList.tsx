import { C, FONT_UI, FONT_NUM, Eyebrow, type ToneSet } from './shared';

export interface SideListItem {
  name: string;
  value: number;
  max: number;
  suffix?: string;
}

interface SideListProps {
  title: string;
  items: SideListItem[];
  tone: ToneSet;
}

export default function SideList({ title, items, tone }: SideListProps) {
  if (!items || !items.length) return null;
  return (
    <div style={{
      padding: 20, background: C.surf,
      border: `1px solid ${C.line}`, borderRadius: 16
    }}>
      <Eyebrow style={{ marginBottom: 14 }}>{title}</Eyebrow>
      <div style={{ display:"flex", flexDirection:"column", gap: 10 }}>
        {items.map((it, i) => (
          <div key={i} style={{
            display:"grid", gridTemplateColumns:"38% 1fr auto",
            alignItems:"center", gap:12
          }}>
            <span style={{
              fontFamily: FONT_UI, fontSize: 12.5, color: C.text,
              whiteSpace:"nowrap", overflow:"hidden", textOverflow:"ellipsis"
            }}>{it.name}</span>
            <div style={{
              height: 4, background: C.surf3, borderRadius: 99, overflow:"hidden"
            }}>
              <div style={{
                width: `${(it.value/it.max)*100}%`, height:"100%",
                background: tone.bar, borderRadius: 99
              }}/>
            </div>
            <span style={{
              fontFamily: FONT_NUM, fontSize: 11.5, color: tone.ink,
              fontWeight:500, minWidth: 38, textAlign:"right"
            }}>
              {it.value}{it.suffix || ""}
            </span>
          </div>
        ))}
      </div>
    </div>
  );
}
