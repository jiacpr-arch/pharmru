"use client";
import { useState } from "react";
import rows from "./changes.json";

const labels: Record<string,string> = {increase:"เพิ่มราคา",decrease:"ลดราคา",new:"รายการใหม่",removed:"ยกเลิก"};
const aliases: Record<string,string> = { epinephrine:"อะดรีนาลีน แอดรีนาลีน",adenosine:"อะดีโนซีน",atropine:"อะโทรปีน",amiodarone:"อะมิโอดาโรน",norepinephrine:"นอร์เอพิเนฟริน",chlorpheniramine:"คลอร์เฟนิรามีน",colchicine:"โคลชิซีน",nifedipine:"ไนเฟดิพีน",dasatinib:"ดาซาทินิบ"};
const money=(n:number|null)=>n===null?"—":n.toLocaleString("th-TH",{minimumFractionDigits:2,maximumFractionDigits:5});
export default function DrugPrices() {
  const [q,setQ]=useState("");
  const [filter,setFilter]=useState("all");
  const [status,setStatus]=useState("all");
  const today=new Intl.DateTimeFormat("en-CA",{timeZone:"Asia/Bangkok",year:"numeric",month:"2-digit",day:"2-digit"}).format(new Date());
  const getStatus=(r:typeof rows[number])=>r.note.includes("verify salt")?"review":r.effective>today?"scheduled":r.type==="removed"?"removed":"effective";
  const statusLabels:Record<string,string>={review:"รอตรวจสอบการจับคู่",scheduled:"ยังไม่มีผล",removed:"ยกเลิกแล้ว",effective:"มีผลแล้ว"};
  const visible=rows.filter(r=>{
    const names=Object.entries(aliases).filter(([k])=>r.name.toLowerCase().includes(k)).map(([,v])=>v).join(" ");
    return [r.name,r.form,r.strength,r.pack,r.unit,names].join(" ").toLowerCase().includes(q.trim().toLowerCase())&&(filter==="all"||r.type===filter)&&(status==="all"||getStatus(r)===status);
  });
  function download(){
    const quote=(x:unknown)=>'"'+String(x??"").replace(/"/g,'""')+'"';
    const values=[["generic_name","form","strength","pack","unit","old_thb_vat_incl","new_thb_vat_incl","effective_date","change_type","status","vat_pct","source","note"],...visible.map(r=>[r.name,r.form,r.strength,r.pack,r.unit,r.old,r.next,r.effective,r.type,getStatus(r),7,r.source,r.note])];
    const csv="\uFEFF"+values.map(r=>r.map(quote).join(",")).join("\r\n");
    const url=URL.createObjectURL(new Blob([csv],{type:"text/csv;charset=utf-8"}));
    const a=document.createElement("a");a.href=url;a.download="pharmru-price-changes-2569.csv";a.click();setTimeout(()=>URL.revokeObjectURL(url),1000);
  }
  return <main style={{maxWidth:1200,margin:"auto",padding:24,color:"#17283b",background:"#fff",minHeight:"100vh"}}>
    <a href="/login">Pharmru · เข้าสู่ระบบ</a>
    <h1 style={{fontSize:30,margin:"20px 0 8px"}}>รายการเปลี่ยนแปลงราคากลางยา 2569</h1>
    <p>ฉบับลงวันที่ 16 พฤศจิกายน 2569 เผยแพร่ 9 ธันวาคม 2569 · รวม VAT 7%</p>
    <p style={{padding:16,background:"#fff5df",borderRadius:12}}>ชุดข้อมูลเบื้องต้น 71 รายการเปลี่ยนแปลง ยังไม่ใช่ฐานข้อมูลราคากลางยาทั้งหมด โปรดตรวจสอบประกาศต้นฉบับก่อนอ้างอิงจัดซื้อ ไม่ใช่ราคาขายปลีกหรือคำแนะนำการใช้ยา</p>
    <p><a href="https://ratchakitcha.soc.go.th/documents/139596.pdf" target="_blank" rel="noreferrer">ประกาศราชกิจจานุเบกษาฉบับเต็ม</a> · <a href="https://ndi.fda.moph.go.th/drug_value/index/public/" target="_blank" rel="noreferrer">ฐานค้นหา อย.</a></p>
    <div style={{display:"flex",flexWrap:"wrap",gap:12,margin:"24px 0"}}>
      <label>ค้นหา <input value={q} onChange={e=>setQ(e.target.value)} placeholder="ชื่อสามัญ / ความแรง" style={{border:"1px solid #b7c4d0",padding:10,borderRadius:8}}/></label>
      <label>ประเภท <select value={filter} onChange={e=>setFilter(e.target.value)} style={{padding:10}}><option value="all">ทั้งหมด</option>{Object.entries(labels).map(([k,v])=><option key={k} value={k}>{v}</option>)}</select></label>
      <label>สถานะ <select value={status} onChange={e=>setStatus(e.target.value)} style={{padding:10}}><option value="all">ทั้งหมด</option>{Object.entries(statusLabels).map(([k,v])=><option key={k} value={k}>{v}</option>)}</select></label>
      <button onClick={download} style={{background:"#0e7490",color:"white",padding:"10px 18px",borderRadius:8}}>ดาวน์โหลด CSV</button>
    </div>
    <p aria-live="polite">พบ {visible.length} จาก {rows.length} รายการเปลี่ยนแปลง</p>
    <div style={{overflowX:"auto"}}><table style={{width:"100%",borderCollapse:"collapse",minWidth:780}}><thead><tr>{["ชื่อสามัญ / รูปแบบ","หน่วย","ราคาเดิม (บาท)","ราคาใหม่ตามประกาศ (บาท)","วันมีผล / สถานะ","แหล่งข้อมูล"].map(s=><th key={s} style={{textAlign:"left",padding:12,background:"#e9f4f6"}}>{s}</th>)}</tr></thead>
    <tbody>{visible.map(r=><tr key={[r.name,r.form,r.strength,r.pack,r.unit].join("|")} style={{borderBottom:"1px solid #dde4eb"}}>
      <td style={{padding:12}}><strong>{r.name}</strong><div>{r.form} {r.strength} {r.pack}</div>{r.note&&<small>{r.note}</small>}</td><td>{r.unit}</td><td>{money(r.old)}</td><td>{money(r.next)}<div><small>{labels[r.type]}</small></div></td><td>{r.effective}<div>{statusLabels[getStatus(r)]}</div></td><td><a href={r.source} target="_blank" rel="noreferrer">ต้นฉบับ</a></td>
    </tr>)}</tbody></table></div>{visible.length===0&&<p>ไม่พบในชุดข้อมูลการเปลี่ยนแปลงนี้ ไม่ได้หมายความว่ายาไม่มีราคากลาง</p>}
  </main>;
}
