"use client";
import { useState } from "react";
import rows from "./changes.json";

const emergency = [
  {
    "name": "Epinephrine (Adrenaline)",
    "alias": "อะดรีนาลีน แอดรีนาลีน",
    "strength": "1 mg/1 ml (1 ml)",
    "unit": "1 แอมพูล",
    "price": 6.21,
    "page": 74,
    "review": false
  },
  {
    "name": "Adenosine",
    "alias": "อะดีโนซีน",
    "strength": "3 mg/1 ml",
    "unit": "1 ไวแอล",
    "price": 192.78,
    "page": 66,
    "review": false
  },
  {
    "name": "Adenosine",
    "alias": "อะดีโนซีน",
    "strength": "6 mg/2 ml",
    "unit": "1 ไวแอล",
    "price": 385.56,
    "page": 66,
    "review": false
  },
  {
    "name": "Atropine sulfate",
    "alias": "อะโทรปีน",
    "strength": "0.5 mg/1 ml (1 ml)",
    "unit": "1 แอมพูล",
    "price": 6.51,
    "page": 74,
    "review": false
  },
  {
    "name": "Atropine sulfate",
    "alias": "อะโทรปีน",
    "strength": "0.5 mg/ml (2 ml)",
    "unit": "1 แอมพูล",
    "price": 6.51,
    "page": 74,
    "review": false
  },
  {
    "name": "Atropine sulfate",
    "alias": "อะโทรปีน",
    "strength": "0.6 mg/ml (1 ml)",
    "unit": "1 แอมพูล",
    "price": 6.51,
    "page": 74,
    "review": false
  },
  {
    "name": "Atropine sulfate",
    "alias": "อะโทรปีน",
    "strength": "1 mg/ml (1 ml)",
    "unit": "1 แอมพูล",
    "price": 6.51,
    "page": 74,
    "review": false
  },
  {
    "name": "Norepinephrine bitartrate",
    "alias": "นอร์เอพิเนฟริน",
    "strength": "1 mg/ml (4 ml)",
    "unit": "1 แอมพูล/ไวแอล",
    "price": 56,
    "page": 74,
    "review": false
  },
  {
    "name": "Norepinephrine bitartrate",
    "alias": "นอร์เอพิเนฟริน",
    "strength": "1 mg/ml (8 ml)",
    "unit": "1 แอมพูล/ไวแอล",
    "price": 100,
    "page": 74,
    "review": false
  },
  {
    "name": "Sodium bicarbonate",
    "alias": "โซเดียมไบคาร์บอเนต",
    "strength": "7.5% (10 ml)",
    "unit": "1 แอมพูล",
    "price": 14.4,
    "page": 54,
    "review": false
  },
  {
    "name": "Sodium bicarbonate",
    "alias": "โซเดียมไบคาร์บอเนต",
    "strength": "7.5% (50 ml)",
    "unit": "1 แอมพูล",
    "price": 33,
    "page": 54,
    "review": false
  },
  {
    "name": "Magnesium sulfate",
    "alias": "แมกนีเซียมซัลเฟต",
    "strength": "500 mg/ml (2 ml)",
    "unit": "1 แอมพูล",
    "price": 10,
    "page": 54,
    "review": false
  },
  {
    "name": "Phenylephrine hydrochloride",
    "alias": "ฟีนิลเอฟรีน",
    "strength": "500 mcg/10 ml pre-filled syringe",
    "unit": "1 ไซรินจ์",
    "price": 500,
    "page": 74,
    "review": false
  },
  {
    "name": "Dexamethasone",
    "alias": "เดกซาเมทาโซน",
    "strength": "4 mg/ml (1 ml)",
    "unit": "1 แอมพูล",
    "price": 5.35,
    "page": 92,
    "review": false
  },
  {
    "name": "Amiodarone hydrochloride",
    "alias": "อะมิโอดาโรน",
    "strength": "50 mg/ml (3 ml)",
    "unit": "6 หน่วยตามประกาศ",
    "price": 556.4,
    "page": 92,
    "review": true
  },
  {
    "name": "Dobutamine hydrochloride",
    "alias": "โดบูทามีน",
    "strength": "12.5 mg/ml (20 ml)",
    "unit": "1 หน่วยตามประกาศ",
    "price": 214,
    "page": 92,
    "review": true
  }
];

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
  const emergencyVisible=emergency.filter(r=>[r.name,r.alias,r.strength,r.unit].join(" ").toLowerCase().includes(q.trim().toLowerCase()));
  function download(){
    const quote=(x:unknown)=>'"'+String(x??"").replace(/"/g,'""')+'"';
    const values=[["generic_name","form","strength","pack","unit","old_thb_vat_incl","new_thb_vat_incl","effective_date","change_type","status","vat_pct","source","note"],...visible.map(r=>[r.name,r.form,r.strength,r.pack,r.unit,r.old,r.next,r.effective,r.type,getStatus(r),7,r.source,r.note])];
    const csv="\uFEFF"+values.map(r=>r.map(quote).join(",")).join("\r\n");
    const url=URL.createObjectURL(new Blob([csv],{type:"text/csv;charset=utf-8"}));
    const a=document.createElement("a");a.href=url;a.download="pharmru-price-changes-2569.csv";a.click();setTimeout(()=>URL.revokeObjectURL(url),1000);
  }
  function downloadEmergency(){
    const quote=(x:unknown)=>'"'+String(x??"").replace(/"/g,'""')+'"';
    const values=[["generic_name","dosage_form","strength","unit","price_thb_vat_incl","effective_date","status","vat_pct","source"],...emergencyVisible.map(r=>[r.name,"sterile sol",r.strength,r.unit,r.price,"2026-12-10",r.review?"historical_reference_under_review":"effective",7,`https://ratchakitcha.soc.go.th/documents/139596.pdf#page=${r.page}`])];
    const url=URL.createObjectURL(new Blob(["\uFEFF"+values.map(r=>r.map(quote).join(",")).join("\r\n")],{type:"text/csv;charset=utf-8"})); const a=document.createElement("a");a.href=url;a.download="pharmru-emergency-price-reference-2569.csv";a.click();setTimeout(()=>URL.revokeObjectURL(url),1000);
  }
  return <main style={{maxWidth:1200,margin:"auto",padding:24,color:"#17283b",background:"#fff",minHeight:"100vh"}}>
    <a href="/login">Pharmru · เข้าสู่ระบบ</a>
    <h1 style={{fontSize:30,margin:"20px 0 8px"}}>รายการเปลี่ยนแปลงราคากลางยา 2569</h1>
    <p>ฉบับลงวันที่ 16 พฤศจิกายน 2569 เผยแพร่ 9 ธันวาคม 2569 · รวม VAT 7%</p>
    <p style={{padding:16,background:"#fff5df",borderRadius:12}}>ชุดข้อมูล 71 รายการเปลี่ยนแปลง และรายการยาฉุกเฉินที่คัดเลือก 16 รายการ ยังไม่ใช่ฐานข้อมูลราคากลางยาทั้งหมด ราคาประกาศใหม่ตรวจเทียบกับบัญชีสรุปแล้ว ส่วนราคาเดิมและการจับคู่ข้อมูลย้อนหลังยังรอตรวจทานรายรายการ โปรดตรวจสอบต้นฉบับก่อนอ้างอิงจัดซื้อ ไม่ใช่ราคาขายปลีกหรือคำแนะนำการใช้ยา</p>
    <p><a href="https://ratchakitcha.soc.go.th/documents/139596.pdf" target="_blank" rel="noreferrer">ประกาศราชกิจจานุเบกษาฉบับเต็ม</a> · <a href="https://ndi.fda.moph.go.th/drug_value/index/public/" target="_blank" rel="noreferrer">ฐานค้นหา อย.</a></p>
    <div style={{display:"flex",flexWrap:"wrap",gap:12,margin:"24px 0"}}>
      <label>ค้นหา <input value={q} onChange={e=>setQ(e.target.value)} placeholder="ชื่อสามัญ / ความแรง" style={{border:"1px solid #b7c4d0",padding:10,borderRadius:8}}/></label>
      <label>ประเภท <select value={filter} onChange={e=>setFilter(e.target.value)} style={{padding:10}}><option value="all">ทั้งหมด</option>{Object.entries(labels).map(([k,v])=><option key={k} value={k}>{v}</option>)}</select></label>
      <label>สถานะ <select value={status} onChange={e=>setStatus(e.target.value)} style={{padding:10}}><option value="all">ทั้งหมด</option>{Object.entries(statusLabels).map(([k,v])=><option key={k} value={k}>{v}</option>)}</select></label>
      <button onClick={download} style={{background:"#0e7490",color:"white",padding:"10px 18px",borderRadius:8}}>ดาวน์โหลด CSV</button>
    </div>
    <p aria-live="polite">พบ {visible.length} จาก {rows.length} รายการเปลี่ยนแปลง</p>
    <div style={{overflowX:"auto"}}><table style={{width:"100%",borderCollapse:"collapse",minWidth:780}}><thead><tr>{["ชื่อสามัญ / รูปแบบ","หน่วย","ราคาเดิม (บาท; รอตรวจทาน)","ราคาใหม่ตามประกาศ (บาท)","วันมีผล / สถานะ","แหล่งข้อมูล"].map(s=><th key={s} style={{textAlign:"left",padding:12,background:"#e9f4f6"}}>{s}</th>)}</tr></thead>
    <tbody>{visible.map(r=><tr key={[r.name,r.form,r.strength,r.pack,r.unit].join("|")} style={{borderBottom:"1px solid #dde4eb"}}>
      <td style={{padding:12}}><strong>{r.name}</strong><div>{r.form} {r.strength} {r.pack}</div>{r.note&&<small>{r.note}</small>}</td><td>{r.unit}</td><td>{money(r.old)}</td><td>{money(r.next)}<div><small>{labels[r.type]}</small></div></td><td>{r.effective}<div>{statusLabels[getStatus(r)]}</div></td><td><a href={r.source} target="_blank" rel="noreferrer">ต้นฉบับ</a></td>
    </tr>)}</tbody></table></div>{visible.length===0&&<p>ไม่พบในชุดข้อมูลการเปลี่ยนแปลงนี้ ไม่ได้หมายความว่ายาไม่มีราคากลาง</p>}
    <section aria-labelledby="emergency-heading" style={{marginTop:32}}>
      <h2 id="emergency-heading" style={{fontSize:24}}>ราคากลางอ้างอิงยาฉุกเฉินที่คัดเลือก</h2>
      <p>ตรวจจากบัญชีท้ายประกาศฉบับเดียวกัน 16 รายการ (ไม่รวมใน 71 รายการเปลี่ยนแปลง) ราคาต่อหน่วยตามประกาศรวม VAT 7% คำค้นด้านบนใช้กับตารางนี้ด้วย แต่ตัวกรองประเภทและสถานะด้านบนใช้กับรายการเปลี่ยนแปลงเท่านั้น</p>
      <p>รายการ Others เป็นราคาอ้างอิงที่ประกาศไว้เดิมตั้งแต่ปี 2553 และอยู่ระหว่างปรับปรุง ไม่ใช่ราคาที่เพิ่งกำหนดใหม่</p>
      <button onClick={downloadEmergency} style={{background:"#0e7490",color:"white",padding:"10px 18px",borderRadius:8}}>ดาวน์โหลด CSV ยาฉุกเฉิน</button>
      <p aria-live="polite">พบ {emergencyVisible.length} จาก {emergency.length} รายการ</p>
      <div style={{overflowX:"auto"}}><table style={{width:"100%",borderCollapse:"collapse",minWidth:700}}><thead><tr>{["ชื่อสามัญ / รูปแบบยาฉีด","หน่วย","ราคาอ้างอิง (บาท)","สถานะ","แหล่งข้อมูล"].map(s=><th key={s} style={{textAlign:"left",padding:12,background:"#e9f4f6"}}>{s}</th>)}</tr></thead>
      <tbody>{emergencyVisible.map(r=><tr key={r.name+"|"+r.strength} style={{borderBottom:"1px solid #dde4eb"}}><td style={{padding:12}}><strong>{r.name}</strong><div>{r.strength}</div></td><td>{r.unit}</td><td>{money(r.price)}</td><td>{r.review?"Others · ราคาเดิมระหว่างปรับปรุง":"มีผล 10 ธ.ค. 2569"}</td><td><a href={"https://ratchakitcha.soc.go.th/documents/139596.pdf#page="+r.page} target="_blank" rel="noreferrer">ต้นฉบับ หน้า PDF {r.page}</a></td></tr>)}</tbody></table></div>
      {emergencyVisible.length===0&&<p>ไม่พบในชุดยาฉุกเฉินที่คัดเลือก</p>}
    </section>
  </main>;
}
