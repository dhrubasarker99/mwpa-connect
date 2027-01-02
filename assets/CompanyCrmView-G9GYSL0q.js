import{r as u,j as e}from"./react-vendor-BqH9RPIO.js";import{r as L,t as G,h as sa,m as ia,i as la,f as ie,V as oa,C as da,b as kt,a as Je}from"./index-BktpF_8f.js";import{s as Le,P as Oe,C as Qe,U as Xe,_ as $t,F as ra,ah as ca,S as qe,t as le,ai as wt,N as Pt,aj as Ke,T as De,b as pa,f as ma,M as ha,a as Se,z as At,ak as ua,al as xa,k as Tt,B as ga,Q as fa,X as fe}from"./lucide-icons-BNN-vvrA.js";import"./supabase-vendor-B06Vc3z3.js";const Ze=[{id:"signature_blue",name:"Signature Blue",desc:"Clean white, black & cobalt blue",primary:"#0f172a",accent:"#1d4ed8",softBg:"#eff6ff",softBorder:"#bfdbfe"},{id:"midnight_sapphire",name:"Midnight Sapphire",desc:"Deep navy with champagne gold",primary:"#0b1d3a",accent:"#b4831b",softBg:"#fefce8",softBorder:"#fde68a"},{id:"ivory_heritage",name:"Ivory Heritage",desc:"Warm ivory & antique gold",primary:"#3f2e18",accent:"#9a6b24",softBg:"#fdf8ee",softBorder:"#e8d5b0"},{id:"velvet_rose",name:"Velvet Rose",desc:"Soft blush & muted crimson",primary:"#5b132b",accent:"#be185d",softBg:"#fdf2f8",softBorder:"#fbcfe8"},{id:"emerald_garden",name:"Emerald Garden",desc:"Deep forest green & soft sage",primary:"#0f3d26",accent:"#15803d",softBg:"#f0fdf4",softBorder:"#bbf7d0"},{id:"amber_sunset",name:"Amber Sunset",desc:"Warm terracotta & amber",primary:"#5c2410",accent:"#c2410c",softBg:"#fff7ed",softBorder:"#fed7aa"},{id:"pure_monochrome",name:"Pure Monochrome",desc:"Black, charcoal & crisp white",primary:"#111827",accent:"#374151",softBg:"#f3f4f6",softBorder:"#d1d5db"},{id:"slate_graphite",name:"Slate Graphite",desc:"Cool slate grey & charcoal",primary:"#1e293b",accent:"#475569",softBg:"#f8fafc",softBorder:"#cbd5e1"},{id:"ocean_teal",name:"Ocean Teal",desc:"Deep teal & crisp white",primary:"#0d3b3e",accent:"#0f766e",softBg:"#f0fdfa",softBorder:"#99f6e4"},{id:"bordeaux_wine",name:"Bordeaux Wine",desc:"Deep burgundy & warm ivory",primary:"#4c1122",accent:"#9f1239",softBg:"#fff1f2",softBorder:"#fecdd3"},{id:"nordic_ice",name:"Nordic Ice",desc:"Silver-blue & modern steel",primary:"#0c2d48",accent:"#0284c7",softBg:"#f0f9ff",softBorder:"#bae6fd"}];function ba(n){return Ze.find(b=>b.id===n)||Ze[0]}function c(n){return`৳${Number(n||0).toLocaleString("en-IN")}`}function I(n){const b=Number(n.basePrice)||0,l=(n.addons||[]).reduce((k,_)=>k+(Number(_.price)||0),0),h=Number(n.travelFee)||0,y=Number(n.discount)||0,x=b+l+h,d=Math.max(0,x-y),D=Number(n.taxPercent)||0,B=Math.round(d*D/100),Y=d+B,U=(Array.isArray(n.payments)?n.payments:[]).reduce((k,_)=>k+(Number(_.amount)||0),0),re=Math.max(0,Y-U);return{base:b,addonsTotal:l,travel:h,discount:y,subtotal:x,taxPct:D,taxAmount:B,total:Y,totalPaid:U,balanceDue:re}}function ve(n){if(n.status==="void")return"void";const{total:b,totalPaid:l,balanceDue:h}=I(n);if(b>0&&h<=0)return"paid";const y=new Date().toISOString().slice(0,10);return n.dueDate&&n.dueDate<y&&h>0?"overdue":l>0?"partial":"unpaid"}function r(n){return String(n||"").replace(/&/g,"&amp;").replace(/</g,"&lt;").replace(/>/g,"&gt;").replace(/"/g,"&quot;")}function Ge(n){return String(n||"").replace(/[\\/:*?"<>|]/g,"").replace(/\s+/g," ").trim()}function va({doc:n={},type:b="quotation",companyUser:l={}}){const y=b==="invoice"?"Invoice":"Quotation",x=Ge(n.clientName||n.brideName||n.groomName||"Client"),d=Ge((l==null?void 0:l.companyName)||(l==null?void 0:l.name)||"MWPA Company"),D=Ge(n.code||""),B=[y,x,d].filter(Boolean);return D?`${B.join(" - ")} (${D})`:B.join(" - ")}function Dt(n){if(!n)return"";if(/am|pm/i.test(n))return n;const[b,l]=String(n).split(":"),h=Number(b);if(Number.isNaN(h))return n;const y=h>=12?"PM":"AM",x=h%12||12;return`${String(x).padStart(2,"0")}:${l||"00"} ${y}`}function ya(n){return String(n).trim().split(/\s+/).slice(0,2).map(b=>b[0]||"").join("").toUpperCase()||"MW"}function ja({doc:n,type:b="quotation",companyUser:l,crmSettings:h={}}){var ee;const y=b==="invoice",x=ba(h==null?void 0:h.themeId),d=I(n),D=y?ve(n):n.status||"sent",B=(l==null?void 0:l.companyName)||(l==null?void 0:l.name)||"MWPA Company",Y=l!=null&&l.name&&(l!=null&&l.companyName)&&l.name!==l.companyName?l.name:"",Q=(l==null?void 0:l.phone)||"",U=(l==null?void 0:l.email)||"",re=(l==null?void 0:l.nidAddress)||(l==null?void 0:l.area)||"Mymensingh",k=(l==null?void 0:l.paymentMethods)||{},_=n.clientName||n.brideName||n.groomName||"Valued Client",ye=n.clientPhone||n.bridePhone||n.groomPhone||"",X=n.code||(y?"INV-REF":"QT-REF"),ce=va({doc:n,type:b,companyUser:l}),$=d.total>0&&Number(n.requiredAdvance)>0?Math.round(Number(n.requiredAdvance)/d.total*100):40,H=y?(h==null?void 0:h.invoiceFooterNotes)||"":(h==null?void 0:h.quotationNotesPolicy)||"",je=String(n.notesPolicy||H||"").replace(/\{advance\}/gi,String($)).replace(/\{balance\}/gi,String(100-$)),Ne=(n.events||[]).map((g,te)=>{const ae=[];Number(g.photographers)>0&&ae.push(`${g.photographers} Photo`),Number(g.cinematographers)>0&&ae.push(`${g.cinematographers} Video`),g.drone&&ae.push("Drone");const J=g.startTime||g.endTime?`${Dt(g.startTime)} – ${Dt(g.endTime)}`:g.coverageHours?`${g.coverageHours}h Coverage`:"";return`
        <tr>
          <td class="col-idx">${String(te+1).padStart(2,"0")}</td>
          <td>
            <div class="ev-title">${r(g.eventType||"Event")}</div>
            ${g.eventNote?`<div class="ev-note">${r(g.eventNote)}</div>`:""}
          </td>
          <td>
            <div class="date-main">${r(L(g.date))}</div>
            ${J?`<div class="muted">${r(J)}</div>`:""}
          </td>
          <td>${r(g.venue||g.city||"Mymensingh")}</td>
          <td><span class="team-chip">${r(ae.join(" · ")||"Standard Team")}</span></td>
        </tr>
      `}).join(""),w=(n.addons||[]).length>0?`<div class="info-card" style="margin-top:12px;">
          <div class="card-kicker">ADD-ONS &amp; EXTRAS</div>
          <div class="addon-list">
            ${n.addons.map(g=>`<div class="row-between addon-row"><span>${r(g.title)}</span><strong>${Number(g.price)>0?c(g.price):"Included"}</strong></div>`).join("")}
          </div>
        </div>`:"",S=y&&(n.payments||[]).length>0?n.payments.map(g=>`
          <div class="row-between pay-row">
            <div>
              <div style="font-weight:600;color:#0f172a;">${r(g.method||"Cash")}${g.note?` · ${r(g.note)}`:""}</div>
              <div class="muted">${r(L(g.date))}</div>
            </div>
            <strong style="color:#047857;">+${c(g.amount)}</strong>
          </div>`).join(""):`<div class="muted">${y?"No payments recorded yet.":Number(n.requiredAdvance)>0?`Required Booking Advance: ${c(n.requiredAdvance)} (${$}%)`:"Advance as agreed upon confirmation."}</div>`,R=[];Array.isArray(h==null?void 0:h.payToMethods)&&h.payToMethods.length>0?h.payToMethods.forEach(g=>{(g.label||g.details)&&R.push(`<div class="payto-item"><span class="payto-label">${r(g.label||"Pay")}</span><span>${r(g.details||"")}</span></div>`)}):(k.bankName&&k.bankAccountNumber&&R.push(`<div class="payto-item"><span class="payto-label">${r(k.bankName)}</span><span>${k.bankAccountName?`A/C Name: ${r(k.bankAccountName)} · `:""}A/C No: ${r(k.bankAccountNumber)}${k.bankBranch?` · Branch: ${r(k.bankBranch)}`:""}</span></div>`),k.bkash&&R.push(`<div class="payto-item"><span class="payto-label">bKash</span><span>${r(k.bkash)}</span></div>`),k.nagad&&R.push(`<div class="payto-item"><span class="payto-label">Nagad</span><span>${r(k.nagad)}</span></div>`)),R.length===0&&Q&&R.push(`<div class="payto-item"><span class="payto-label">Contact</span><span>${r(Q)}</span></div>`);const Ce=D==="paid"||D==="converted"?"#047857":D==="overdue"?"#dc2626":x.accent;return`<!doctype html>
<html>
<head>
  <meta charset="utf-8" />
  <title>${r(ce)}</title>
  <style>
    @page {
      size: A4;
      margin: 12mm 13mm;
    }
    * { box-sizing: border-box; }
    body {
      font-family: "Inter", -apple-system, BlinkMacSystemFont, "Segoe UI", Roboto, sans-serif;
      color: #0f172a;
      margin: 0;
      padding: 20px;
      background: #e2e8f0;
      font-size: 12px;
      line-height: 1.5;
      -webkit-print-color-adjust: exact;
      print-color-adjust: exact;
    }
    .print-bar {
      max-width: 820px;
      margin: 0 auto 14px;
      display: flex;
      justify-content: space-between;
      align-items: center;
      gap: 12px;
      background: #0f172a;
      color: #f8fafc;
      padding: 10px 16px;
      border-radius: 10px;
      font-size: 12px;
    }
    .print-bar-file {
      font-weight: 600;
      color: #cbd5e1;
      overflow: hidden;
      text-overflow: ellipsis;
      white-space: nowrap;
    }
    .print-btn {
      background: #2563eb;
      color: #fff;
      border: none;
      padding: 8px 16px;
      border-radius: 7px;
      font-weight: 700;
      font-size: 12px;
      cursor: pointer;
      white-space: nowrap;
    }
    .page-sheet {
      max-width: 820px;
      margin: 0 auto;
      background: #ffffff;
      padding: 26px 30px;
      border-radius: 8px;
      box-shadow: 0 12px 32px rgba(15, 23, 42, 0.12);
    }

    /* Repeating Print Table Shell — guarantees Reference Number on Page 2, 3, etc. */
    .print-shell {
      width: 100%;
      border-collapse: collapse;
    }
    .print-shell > thead > tr > td,
    .print-shell > tfoot > tr > td,
    .print-shell > tbody > tr > td {
      padding: 0;
      border: none;
    }
    .running-ref-bar {
      display: flex;
      justify-content: space-between;
      align-items: center;
      padding: 0 0 8px 0;
      margin-bottom: 12px;
      border-bottom: 1px solid #e2e8f0;
      font-size: 10.5px;
      color: #475569;
    }
    .running-ref-pill {
      font-weight: 800;
      color: ${x.primary};
      letter-spacing: 0.04em;
    }
    .running-footer {
      display: flex;
      justify-content: space-between;
      align-items: center;
      padding-top: 10px;
      margin-top: 16px;
      border-top: 1px solid #e2e8f0;
      font-size: 10px;
      color: #64748b;
    }

    @media print {
      body { background: #ffffff; padding: 0; }
      .print-bar { display: none; }
      .page-sheet {
        box-shadow: none;
        border-radius: 0;
        padding: 0;
        max-width: none;
      }
      .print-shell > thead { display: table-header-group; }
      .print-shell > tfoot { display: table-footer-group; }
      .page-break { page-break-before: always; break-before: page; }
      .avoid-break { page-break-inside: avoid; break-inside: avoid; }
    }

    /* Executive Split Header */
    .hero-banner {
      display: grid;
      grid-template-columns: 1.35fr 1fr;
      gap: 18px;
      background: ${x.primary};
      color: #ffffff;
      padding: 20px 22px;
      border-radius: 10px;
      margin-bottom: 16px;
    }
    .brand-row {
      display: flex;
      align-items: flex-start;
      gap: 12px;
    }
    .brand-monogram {
      width: 40px;
      height: 40px;
      border-radius: 8px;
      background: ${x.accent};
      color: #ffffff;
      display: flex;
      align-items: center;
      justify-content: center;
      font-weight: 800;
      font-size: 15px;
      letter-spacing: 0.04em;
      flex-shrink: 0;
    }
    .company-title {
      font-size: 19px;
      font-weight: 800;
      margin: 0;
      letter-spacing: -0.01em;
      color: #ffffff;
    }
    .company-meta {
      font-size: 11px;
      color: #cbd5e1;
      margin-top: 3px;
    }
    .doc-meta-card {
      background: rgba(255, 255, 255, 0.08);
      border: 1px solid rgba(255, 255, 255, 0.16);
      border-radius: 8px;
      padding: 12px 14px;
      text-align: right;
    }
    .doc-kicker {
      font-size: 10px;
      font-weight: 800;
      letter-spacing: 0.14em;
      text-transform: uppercase;
      color: #93c5fd;
    }
    .doc-ref-big {
      font-size: 17px;
      font-weight: 800;
      color: #ffffff;
      margin: 2px 0 4px;
      letter-spacing: 0.02em;
    }
    .doc-dates {
      font-size: 10.5px;
      color: #e2e8f0;
    }

    /* Client & Summary Cards */
    .split-cards {
      display: grid;
      grid-template-columns: 1.35fr 1fr;
      gap: 14px;
      margin-bottom: 16px;
    }
    .info-card {
      border: 1px solid #e2e8f0;
      border-radius: 9px;
      padding: 13px 15px;
      background: #ffffff;
    }
    .info-card-tinted {
      border: 1px solid ${x.softBorder};
      border-radius: 9px;
      padding: 13px 15px;
      background: ${x.softBg};
    }
    .card-kicker {
      font-size: 9.5px;
      font-weight: 800;
      letter-spacing: 0.1em;
      text-transform: uppercase;
      color: ${x.accent};
      margin-bottom: 6px;
    }
    .client-name {
      font-size: 15px;
      font-weight: 800;
      color: #0f172a;
      margin-bottom: 2px;
    }
    .status-pill {
      display: inline-block;
      padding: 2px 9px;
      border-radius: 999px;
      font-size: 10px;
      font-weight: 800;
      color: #ffffff;
      background: ${Ce};
      text-transform: uppercase;
      letter-spacing: 0.06em;
    }
    .amount-hero {
      font-size: 20px;
      font-weight: 800;
      color: ${x.primary};
      margin: 4px 0 2px;
    }
    .pkg-bar {
      display: flex;
      justify-content: space-between;
      align-items: center;
      padding: 8px 13px;
      border-left: 3px solid ${x.accent};
      background: #f8fafc;
      border-radius: 0 6px 6px 0;
      margin-bottom: 14px;
      font-size: 11.5px;
      font-weight: 700;
      color: #0f172a;
    }

    /* Schedule Table */
    .sec-head {
      display: flex;
      justify-content: space-between;
      align-items: center;
      margin: 14px 0 8px;
    }
    .sec-title {
      font-size: 10.5px;
      font-weight: 800;
      letter-spacing: 0.1em;
      text-transform: uppercase;
      color: ${x.primary};
    }
    table.sched-table {
      width: 100%;
      border-collapse: collapse;
      border: 1px solid #e2e8f0;
      border-radius: 8px;
      overflow: hidden;
      margin-bottom: 12px;
    }
    table.sched-table thead th {
      background: #f1f5f9;
      color: #334155;
      text-align: left;
      padding: 8px 10px;
      font-size: 10px;
      font-weight: 800;
      text-transform: uppercase;
      letter-spacing: 0.06em;
      border-bottom: 1.5px solid #cbd5e1;
    }
    table.sched-table tbody td {
      padding: 9px 10px;
      border-bottom: 1px solid #e2e8f0;
      vertical-align: top;
    }
    table.sched-table tbody tr:nth-child(even) {
      background: #f8fafc;
    }
    .col-idx {
      font-weight: 800;
      color: ${x.accent};
      width: 34px;
    }
    .ev-title { font-weight: 700; color: #0f172a; }
    .ev-note { font-size: 11px; color: #475569; margin-top: 2px; }
    .date-main { font-weight: 700; color: #0f172a; }
    .team-chip {
      display: inline-block;
      padding: 2px 8px;
      border-radius: 5px;
      background: ${x.softBg};
      border: 1px solid ${x.softBorder};
      color: ${x.primary};
      font-size: 10.5px;
      font-weight: 700;
    }
    .muted { color: #64748b; font-size: 11px; }
    .row-between { display: flex; justify-content: space-between; align-items: center; gap: 10px; }
    .addon-row { padding: 4px 0; border-bottom: 1px dashed #e2e8f0; }
    .addon-row:last-child { border-bottom: none; }
    .pay-row { padding: 5px 0; border-bottom: 1px solid #f1f5f9; }
    .pay-row:last-child { border-bottom: none; }

    /* Financial Ledger */
    .ledger-grid {
      display: grid;
      grid-template-columns: 1.15fr 1fr;
      gap: 14px;
      margin-top: 14px;
    }
    .totals-card {
      border: 1px solid #cbd5e1;
      border-radius: 9px;
      overflow: hidden;
    }
    .totals-rows {
      padding: 12px 14px;
      display: flex;
      flex-direction: column;
      gap: 6px;
      background: #ffffff;
    }
    .totals-grand {
      background: ${x.primary};
      color: #ffffff;
      padding: 10px 14px;
      font-size: 14px;
      font-weight: 800;
    }
    .totals-due-strip {
      background: #fef2f2;
      color: #b91c1c;
      padding: 8px 14px;
      font-size: 13px;
      font-weight: 800;
      border-top: 1px solid #fecaca;
    }
    .totals-paid-strip {
      background: #ecfdf5;
      color: #047857;
      padding: 7px 14px;
      font-size: 12px;
      font-weight: 700;
      border-top: 1px solid #a7f3d0;
    }

    /* Pay To & Notes */
    .payto-item {
      display: flex;
      gap: 8px;
      font-size: 11px;
      color: #334155;
      margin-bottom: 4px;
    }
    .payto-label {
      font-weight: 800;
      color: ${x.primary};
      min-width: 58px;
    }
    .sig-grid {
      display: grid;
      grid-template-columns: 1fr 1fr;
      gap: 44px;
      margin-top: 30px;
    }
    .sig-box {
      border-top: 1.5px solid #334155;
      padding-top: 7px;
      display: flex;
      justify-content: space-between;
      font-size: 11px;
    }
    .terms-page-header {
      display: flex;
      justify-content: space-between;
      align-items: center;
      padding-bottom: 10px;
      margin-bottom: 14px;
      border-bottom: 2px solid ${x.primary};
    }
  </style>
</head>
<body>
  <div class="print-bar">
    <div class="print-bar-file">File: ${r(ce)}.pdf</div>
    <button class="print-btn" onclick="window.print()">Print / Save A4 PDF</button>
  </div>

  <div class="page-sheet">
    <table class="print-shell">
      <thead>
        <tr>
          <td>
            <div class="running-ref-bar">
              <span class="running-ref-pill">REF: ${r(X)}</span>
              <span>${r(y?"INVOICE":"QUOTATION")} · ${r(_)}</span>
              <span>${r(B)}</span>
            </div>
          </td>
        </tr>
      </thead>
      <tfoot>
        <tr>
          <td>
            <div class="running-footer">
              <span>${r(B)}${Q?` · ${r(Q)}`:""}</span>
              <span>Ref: ${r(X)}</span>
            </div>
          </td>
        </tr>
      </tfoot>
      <tbody>
        <tr>
          <td>
            <div class="hero-banner avoid-break">
              <div class="brand-row">
                <div class="brand-monogram">${r(ya(B))}</div>
                <div>
                  <h1 class="company-title">${r(B)}</h1>
                  ${Y?`<div class="company-meta">${r(Y)}</div>`:""}
                  <div class="company-meta">${r(re)}</div>
                  <div class="company-meta">${[Q,U].filter(Boolean).map(r).join(" · ")}</div>
                </div>
              </div>
              <div class="doc-meta-card">
                <div class="doc-kicker">${y?"OFFICIAL INVOICE":"EVENT QUOTATION"}</div>
                <div class="doc-ref-big">${r(X)}</div>
                <div class="doc-dates">Issued: ${r(L(n.issueDate||((ee=n.createdAt)==null?void 0:ee.slice(0,10))))}</div>
                ${y&&n.dueDate?`<div class="doc-dates" style="font-weight:700;color:${D==="overdue"?"#fca5a5":"#ffffff"};">Due: ${r(L(n.dueDate))}</div>`:n.validUntil?`<div class="doc-dates">Valid Until: ${r(L(n.validUntil))}</div>`:""}
              </div>
            </div>

            <div class="split-cards avoid-break">
              <div class="info-card">
                <div class="row-between" style="margin-bottom:4px;">
                  <div class="card-kicker" style="margin-bottom:0;">${y?"BILLED TO":"PREPARED FOR"}</div>
                  <span class="status-pill">${r(D)}</span>
                </div>
                <div class="client-name">${r(_)}</div>
                ${ye?`<div class="muted" style="font-weight:600;color:#334155;">${r(ye)}</div>`:""}
                ${n.groomName||n.brideName?`<div class="muted" style="margin-top:3px;">${[n.groomName?`Groom: ${n.groomName}${n.groomPhone?` (${n.groomPhone})`:""}`:"",n.brideName?`Bride: ${n.brideName}${n.bridePhone?` (${n.bridePhone})`:""}`:""].filter(Boolean).map(r).join(" · ")}</div>`:""}
                ${n.altContactPhone?`<div class="muted">Alt Contact (${r(n.altContactRelation||"Family")}): ${r(n.altContactPhone)}</div>`:""}
              </div>

              <div class="info-card-tinted">
                <div class="card-kicker">${y?"INVOICE SUMMARY":"QUOTATION SUMMARY"}</div>
                <div style="font-weight:700;color:#0f172a;font-size:12.5px;">${r(n.title||"Event Coverage")}</div>
                <div class="amount-hero">${c(d.total)}</div>
                ${y?`<div class="muted">Paid: <strong style="color:#047857;">${c(d.totalPaid)}</strong> · Due: <strong style="color:${d.balanceDue>0?"#dc2626":"#047857"};">${c(d.balanceDue)}</strong></div>`:Number(n.requiredAdvance)>0?`<div class="muted">Booking Advance (${$}%): <strong style="color:${x.accent};">${c(n.requiredAdvance)}</strong></div>`:`<div class="muted">Events Included: ${(n.events||[]).length}</div>`}
              </div>
            </div>

            ${n.packageRefs?`<div class="pkg-bar"><span>PACKAGE REFERENCE: ${r(n.packageRefs)}</span><span class="muted">Ref: ${r(X)}</span></div>`:""}

            <div class="sec-head">
              <div class="sec-title">Event Schedule &amp; Coverage Breakdown</div>
              <div class="muted">${(n.events||[]).length} event(s)</div>
            </div>
            <table class="sched-table">
              <thead>
                <tr>
                  <th>#</th>
                  <th style="width:32%;">Event</th>
                  <th style="width:22%;">Date &amp; Time</th>
                  <th style="width:26%;">Venue</th>
                  <th style="width:18%;">Team</th>
                </tr>
              </thead>
              <tbody>${Ne}</tbody>
            </table>

            ${n.showExtraHourNote&&n.extraHourNote?`<div class="muted" style="font-style:italic;margin-bottom:10px;">* ${r(n.extraHourNote)}</div>`:""}

            ${n.deliverables?`<div class="info-card avoid-break"><div class="card-kicker">PACKAGE DELIVERABLES</div><div style="white-space:pre-wrap;font-size:11.5px;color:#1e293b;">${r(n.deliverables)}</div></div>`:""}

            ${w}

            <div class="ledger-grid avoid-break">
              <div class="info-card">
                <div class="card-kicker">${y?"PAYMENT HISTORY":"ADVANCE &amp; SCHEDULE"}</div>
                ${S}
              </div>

              <div class="totals-card">
                <div class="totals-rows">
                  <div class="row-between"><span>Base Package</span><strong>${c(d.base)}</strong></div>
                  ${d.addonsTotal>0?`<div class="row-between"><span>Add-ons</span><strong>${c(d.addonsTotal)}</strong></div>`:""}
                  ${d.travel>0?`<div class="row-between"><span>Travel / Outstation</span><strong>${c(d.travel)}</strong></div>`:""}
                  ${d.discount>0?`<div class="row-between" style="color:#047857;"><span>Discount</span><strong>-${c(d.discount)}</strong></div>`:""}
                  ${d.taxAmount>0?`<div class="row-between"><span>Tax / VAT (${d.taxPct}%)</span><strong>${c(d.taxAmount)}</strong></div>`:""}
                </div>
                <div class="row-between totals-grand">
                  <span>${y?"Invoice Total":"Quotation Total"}</span>
                  <span>${c(d.total)}</span>
                </div>
                ${y?`<div class="row-between totals-paid-strip"><span>Total Paid</span><span>${c(d.totalPaid)}</span></div>
                       <div class="row-between totals-due-strip"><span>Balance Due</span><span>${c(d.balanceDue)}</span></div>`:Number(n.requiredAdvance)>0?`<div class="row-between totals-paid-strip"><span>Required Advance (${$}%)</span><span>${c(n.requiredAdvance)}</span></div>`:""}
              </div>
            </div>

            <div class="split-cards avoid-break" style="margin-top:14px;">
              <div class="info-card">
                <div class="card-kicker">PAYMENT METHODS</div>
                ${R.join("")}
              </div>
              <div class="info-card">
                <div class="card-kicker">TERMS &amp; NOTES</div>
                <div style="font-size:11px;color:#334155;white-space:pre-wrap;">${r(je||"Full final payment must be completed on the last event date.")}</div>
              </div>
            </div>

            <div class="sig-grid avoid-break">
              <div class="sig-box">
                <span><strong>Client Signature</strong><br/><span class="muted">${r(_)}</span></span>
                <span class="muted">Date: __________</span>
              </div>
              <div class="sig-box">
                <span><strong>Authorised Signature</strong><br/><span class="muted">For ${r(B)}</span></span>
                <span class="muted">Date: __________</span>
              </div>
            </div>

            ${n.includeTermsPage&&n.termsAgreement?`<div class="page-break" style="padding-top:8px;">
                    <div class="terms-page-header">
                      <div>
                        <div class="card-kicker" style="margin-bottom:2px;">PAGE 2 · AGREEMENT</div>
                        <div style="font-size:15px;font-weight:800;color:${x.primary};">Terms &amp; Conditions Agreement</div>
                      </div>
                      <div style="text-align:right;">
                        <div style="font-weight:800;color:${x.primary};font-size:12.5px;">Ref: ${r(X)}</div>
                        <div class="muted">${r(_)}</div>
                      </div>
                    </div>
                    <div style="white-space:pre-wrap;font-size:11.5px;color:#1e293b;line-height:1.65;">${r(n.termsAgreement)}</div>
                  </div>`:""}
          </td>
        </tr>
      </tbody>
    </table>
  </div>
</body>
</html>`}function Ye({doc:n,type:b="quotation",companyUser:l,crmSettings:h={}}){const y=ja({doc:n,type:b,companyUser:l,crmSettings:h}),x=window.open("","_blank","width=920,height=980");x&&(x.document.open(),x.document.write(y),x.document.close())}function oe(n,b){let l=String(n||"").replace(/[^0-9]/g,"");l.startsWith("0")&&l.length===11&&(l=`88${l}`);const h=encodeURIComponent(b||"");return l?`https://wa.me/${l}?text=${h}`:`https://wa.me/?text=${h}`}const Na=["Wedding Client","Corporate Client","Individual Client","Blank Template"],Ca=["Mehedi","Gaye Holud","Ashirbad","Pre-Wedding","Post-Wedding","Wedding","Reception","Corporate Event","Birthday","Portrait Session"],ka=["Father","Mother","Brother","Sister","Uncle","Friend","Event Manager","Other"],$a=[2,4,6,8,10],wa=`Photo Editing: All selected photographs will be professionally edited. Portrait photographs will receive special attention with enhanced, detailed retouching.
All edited photos delivered via Google Drive (2 months backup).
Promo / Trailer Video: Approximately 1–5 minutes (if cinematography included).
Full Wedding Documentary: Approximately 10–60 minutes (if cinematography included).`,St="Minimum {advance}% advance required to lock dates. Fixed package pricing. Full final payment must be completed on the last event date. Delivery timeline starts after final payment is cleared.";function Ee(n=7){return{id:`ev-${Date.now()}-${Math.random().toString(36).slice(2,6)}`,eventType:"Wedding",date:G(Je(new Date,n)),coverageHours:6,startTime:"17:00",endTime:"23:00",photographers:2,cinematographers:1,drone:!1,venue:"",venueId:"",city:"Mymensingh",eventNote:""}}function be(n=""){return{template:"Wedding Client",title:"",issueDate:G(new Date),validUntil:G(Je(new Date,7)),dueDate:G(Je(new Date,7)),packageRefs:"",clientName:"",clientPhone:"",groomName:"",groomPhone:"",groomEmail:"",brideName:"",bridePhone:"",brideEmail:"",altContactRelation:"",altContactPhone:"",events:[Ee(7)],showExtraHourNote:!0,extraHourNote:"Extra coverage: first extra hour ৳3,000; each additional hour ৳4,000.",basePrice:5e4,deliverables:wa,addons:[],travelFee:0,discount:0,taxPercent:0,requiredAdvance:2e4,includeTermsPage:!1,termsAgreement:`Photography & Cinematography Agreement:

These Terms and Conditions establish the agreement between ${n||"Company"} and the Client. By confirming this booking, the Client agrees to the schedule, payment milestones, and delivery timeline outlined above.`,notesPolicy:St}}function de(n){if(!n)return"";if(/am|pm/i.test(n))return n;const b=String(n).split(":").map(Number);if(b.length<2||Number.isNaN(b[0]))return String(n);const l=b[0]>=12?"PM":"AM";return`${b[0]%12||12}:${String(b[1]||0).padStart(2,"0")} ${l}`}function Pa(n){var b;return(b=navigator==null?void 0:navigator.clipboard)!=null&&b.writeText?navigator.clipboard.writeText(n).catch(()=>{const l=document.createElement("textarea");l.value=n,l.style.position="fixed",l.style.opacity="0",document.body.appendChild(l),l.select(),document.execCommand("copy"),document.body.removeChild(l)}):new Promise(l=>{const h=document.createElement("textarea");h.value=n,h.style.position="fixed",h.style.opacity="0",document.body.appendChild(h),h.select(),document.execCommand("copy"),document.body.removeChild(h),l()})}function Ea({currentUser:n,users:b=[],venues:l=[],quotations:h=[],invoices:y=[],bookingLogs:x=[],crmSettings:d={},onSaveCrmSettings:D,onSaveQuotation:B,onDeleteQuotation:Y,onConvertQuotationToInvoice:Q,onSaveInvoice:U,onRecordInvoicePayment:re,onVoidInvoice:k,onBookMember:_,onAddCustomVenue:ye,onOpenSeekingAlertFromCrmEvent:X,onShowToast:ce}){const[$,H]=u.useState("bookings"),[je,Ne]=u.useState(""),[w,S]=u.useState(()=>{var t,a,s,i;return{themeId:(d==null?void 0:d.themeId)||"signature_blue",invoicePrefix:(d==null?void 0:d.invoicePrefix)||"MWPA-INV-",defaultTaxPercent:(d==null?void 0:d.defaultTaxPercent)||0,showAdvanceOnInvoice:!!(d!=null&&d.showAdvanceOnInvoice),payToMethods:Array.isArray(d==null?void 0:d.payToMethods)&&d.payToMethods.length>0?d.payToMethods:[...(t=n.paymentMethods)!=null&&t.bankName&&((a=n.paymentMethods)!=null&&a.bankAccountNumber)?[{id:"pt-bank",label:n.paymentMethods.bankName,details:`${n.paymentMethods.bankAccountName?`A/C Name: ${n.paymentMethods.bankAccountName}; `:""}A/C No: ${n.paymentMethods.bankAccountNumber}${n.paymentMethods.bankBranch?`; Branch: ${n.paymentMethods.bankBranch}`:""}`}]:[],...(s=n.paymentMethods)!=null&&s.bkash?[{id:"pt-bkash",label:"bKash",details:n.paymentMethods.bkash}]:[],...(i=n.paymentMethods)!=null&&i.nagad?[{id:"pt-nagad",label:"Nagad",details:n.paymentMethods.nagad}]:[]],invoiceFooterNotes:(d==null?void 0:d.invoiceFooterNotes)||"Full final payment must be completed on the last event date. Delivery timeline starts after final payment is cleared. A physical signature on this form is not required for online bookings.",quotationNotesPolicy:(d==null?void 0:d.quotationNotesPolicy)||St,termsEnglish:(d==null?void 0:d.termsEnglish)||`Photography & Cinematography Agreement

These Terms and Conditions establish the agreement between ${n.companyName||n.name} and the Client. By signing this agreement or confirming a booking, the Client agrees to the schedule, advance policy, and deliverables.`,termsBangla:(d==null?void 0:d.termsBangla)||`১. Booking confirm করতে নির্ধারিত advance payment সম্পন্ন করতে হবে।
২. চূড়ান্ত পেমেন্ট শেষ ইভেন্টের দিন পরিশোধ করতে হবে এবং পেমেন্ট ক্লিয়ার হওয়ার পর ডেলিভারি টাইমলাইন শুরু হবে।`}}),[R,Ce]=u.useState(""),[ee,g]=u.useState(""),[te,ae]=u.useState("all"),[J,Et]=u.useState(""),[pe,zt]=u.useState("all"),[ke,It]=u.useState(""),[me,Bt]=u.useState("all"),[$e,Mt]=u.useState(""),[we,Wt]=u.useState("all"),[Rt,Ft]=u.useState(null),[P,q]=u.useState(null),[p,v]=u.useState(()=>be(n.companyName)),[ze,Ue]=u.useState(""),[et,tt]=u.useState(""),[ne,he]=u.useState(null),[at,Ie]=u.useState(""),[nt,Vt]=u.useState("bKash"),[se,ue]=u.useState(null),[Be,Me]=u.useState(""),[st,it]=u.useState(G(new Date)),[lt,ot]=u.useState("bKash"),[dt,We]=u.useState(""),[A,Pe]=u.useState(null),[K,Re]=u.useState("all"),[rt,ct]=u.useState("6000"),[Fe,pt]=u.useState("confirmed"),[Ve,mt]=u.useState("company"),xe=G(new Date),F=u.useMemo(()=>h.filter(t=>t.ownerUserId===n.id).sort((t,a)=>(a.createdAt||"").localeCompare(t.createdAt||"")),[h,n.id]),M=u.useMemo(()=>y.filter(t=>t.ownerUserId===n.id).sort((t,a)=>(a.createdAt||"").localeCompare(t.createdAt||"")),[y,n.id]),Ae=u.useMemo(()=>{let t=0,a=0,s=0;return M.filter(i=>i.status!=="void").forEach(i=>{const m=I(i),o=ve(i);t+=m.totalPaid,a+=m.balanceDue,o==="overdue"&&(s+=m.balanceDue)}),{collected:t,outstanding:a,overdue:s}},[M]),ht=u.useMemo(()=>F.filter(t=>te==="all"?!0:(t.status||"sent")===te).filter(t=>{if(!J.trim())return!0;const a=J.toLowerCase();return(t.code||"").toLowerCase().includes(a)||(t.title||"").toLowerCase().includes(a)||(t.clientName||"").toLowerCase().includes(a)||(t.groomName||"").toLowerCase().includes(a)||(t.brideName||"").toLowerCase().includes(a)}),[F,te,J]),ut=u.useMemo(()=>M.filter(t=>{const a=ve(t);return pe==="all"?!0:pe==="outstanding"?a==="partial"||a==="unpaid"||a==="overdue":a===pe}).filter(t=>{if(!ke.trim())return!0;const a=ke.toLowerCase();return(t.code||"").toLowerCase().includes(a)||(t.title||"").toLowerCase().includes(a)||(t.clientName||"").toLowerCase().includes(a)||(t.groomName||"").toLowerCase().includes(a)||(t.brideName||"").toLowerCase().includes(a)}),[M,pe,ke]),Te=u.useMemo(()=>M.filter(t=>t.status!=="void").map(t=>{const a=(t.events||[]).map(o=>o.date).filter(Boolean).sort(),s=a[0]||t.issueDate||xe,i=a[a.length-1]||s,m=i<xe;return{...t,firstDate:s,lastDate:i,isCompleted:m}}).filter(t=>we==="upcoming"?!t.isCompleted:we==="completed"?t.isCompleted:!0),[M,we,xe]),O=u.useMemo(()=>{const t=new Map,a=i=>String(i||"").replace(/[^0-9]/g,"").slice(-11),s=i=>{const m=(i.clientName||i.brideName||i.groomName||"Unnamed Client").trim(),o=(i.clientPhone||i.bridePhone||i.groomPhone||"").trim(),N=a(o),j=N.length>=6?`p:${N}`:`n:${m.toLowerCase()}`;t.has(j)||t.set(j,{key:j,name:m,phone:o,email:i.groomEmail||i.brideEmail||"",groomName:i.groomName||"",groomPhone:i.groomPhone||"",brideName:i.brideName||"",bridePhone:i.bridePhone||"",altContactRelation:i.altContactRelation||"",altContactPhone:i.altContactPhone||"",quotationsCount:0,invoicesCount:0,eventsCount:0,totalEventValue:0,totalPaid:0,balanceDue:0,quotedValue:0,latestEventDate:"",latestTitle:i.title||""});const f=t.get(j);!f.phone&&o&&(f.phone=o),!f.email&&(i.groomEmail||i.brideEmail)&&(f.email=i.groomEmail||i.brideEmail),!f.groomName&&i.groomName&&(f.groomName=i.groomName),!f.brideName&&i.brideName&&(f.brideName=i.brideName),!f.altContactPhone&&i.altContactPhone&&(f.altContactPhone=i.altContactPhone,f.altContactRelation=i.altContactRelation||"");const E=(i.events||[]).map(T=>T.date).filter(Boolean).sort(),W=E[E.length-1]||i.issueDate||"";return W&&(!f.latestEventDate||W>f.latestEventDate)&&(f.latestEventDate=W,i.title&&(f.latestTitle=i.title)),f};return M.filter(i=>i.status!=="void").forEach(i=>{const m=s(i),o=I(i);m.invoicesCount+=1,m.eventsCount+=(i.events||[]).length||1,m.totalEventValue+=o.total,m.totalPaid+=o.totalPaid,m.balanceDue+=o.balanceDue}),F.forEach(i=>{const m=s(i),o=I(i);m.quotationsCount+=1,i.status!=="converted"&&i.status!=="lost"&&(m.quotedValue+=o.total)}),Array.from(t.values()).sort((i,m)=>m.totalEventValue-i.totalEventValue||(m.latestEventDate||"").localeCompare(i.latestEventDate||""))},[M,F]),xt=u.useMemo(()=>O.filter(t=>me==="confirmed"?t.invoicesCount>0:me==="due"?t.balanceDue>0:me==="quotation_only"?t.invoicesCount===0&&t.quotationsCount>0:!0).filter(t=>{if(!$e.trim())return!0;const a=$e.toLowerCase();return t.name.toLowerCase().includes(a)||(t.phone||"").toLowerCase().includes(a)||(t.groomName||"").toLowerCase().includes(a)||(t.brideName||"").toLowerCase().includes(a)||(t.latestTitle||"").toLowerCase().includes(a)}),[O,me,$e]),C=u.useMemo(()=>{let t=0,a=0,s=0,i=0,m=0,o=0,N=0;const j=new Map,f=M.filter(T=>T.status!=="void");f.forEach(T=>{const z=I(T),ta=ve(T),jt=T.events||[],Nt=jt.length||1;t+=z.total,a+=Nt,s+=z.totalPaid,i+=z.balanceDue,ta==="overdue"&&(m+=z.balanceDue);const aa=jt.map(He=>He.date).filter(Boolean).sort()[0]||T.issueDate||xe,Z=String(aa).slice(0,7)||"Unknown";let Ct=Z;if(/^\d{4}-\d{2}$/.test(Z)){const[He,na]=Z.split("-").map(Number);Ct=new Date(He,na-1,1).toLocaleDateString("en-US",{month:"short",year:"numeric"})}j.has(Z)||j.set(Z,{monthKey:Z,monthLabel:Ct,invoicesCount:0,eventsCount:0,totalValue:0,collected:0,due:0});const ge=j.get(Z);ge.invoicesCount+=1,ge.eventsCount+=Nt,ge.totalValue+=z.total,ge.collected+=z.totalPaid,ge.due+=z.balanceDue}),F.filter(T=>(T.status||"sent")==="sent").forEach(T=>{o+=I(T).total,N+=1});const E=Array.from(j.values()).sort((T,z)=>z.monthKey.localeCompare(T.monthKey)),W=t>0?Math.round(s/t*100):0;return{confirmedInvoicesCount:f.length,confirmedEventValue:t,confirmedEventsCount:a,totalCollected:s,totalDue:i,overdueAmount:m,quotedPipelineValue:o,quotedCount:N,collectionRate:W,monthlyBreakdown:E}},[M,F,xe]),_t=u.useMemo(()=>I(p),[p]);function gt(t=null){const a=be(n.companyName||n.name);v({...a,...t?{clientName:t.name||"",clientPhone:t.phone||"",groomName:t.groomName||"",groomPhone:t.groomPhone||"",brideName:t.brideName||"",bridePhone:t.bridePhone||"",altContactRelation:t.altContactRelation||"",altContactPhone:t.altContactPhone||""}:{},taxPercent:Number(w.defaultTaxPercent)||0,notesPolicy:w.quotationNotesPolicy||a.notesPolicy,termsAgreement:w.termsEnglish||a.termsAgreement}),q({mode:"quotation",editingId:null})}function Ht(t){v({...be(n.companyName||n.name),...t,events:Array.isArray(t.events)&&t.events.length>0?t.events:[Ee(7)],addons:Array.isArray(t.addons)?t.addons:[]}),q({mode:"quotation",editingId:t.id})}function ft(t=null){const a=be(n.companyName||n.name);v({...a,...t?{clientName:t.name||"",clientPhone:t.phone||"",groomName:t.groomName||"",groomPhone:t.groomPhone||"",brideName:t.brideName||"",bridePhone:t.bridePhone||"",altContactRelation:t.altContactRelation||"",altContactPhone:t.altContactPhone||""}:{}}),q({mode:"invoice",editingId:null})}function Lt(t){v({...be(n.companyName||n.name),...t,events:Array.isArray(t.events)&&t.events.length>0?t.events:[Ee(7)],addons:Array.isArray(t.addons)?t.addons:[]}),q({mode:"invoice",editingId:t.id})}function V(t,a){v(s=>({...s,events:s.events.map(i=>i.id===t?{...i,...a}:i)}))}function Ot(){v(t=>{const a=t.events[t.events.length-1],s=Ee(8);if(a!=null&&a.date){const[i,m,o]=a.date.split("-").map(Number),N=new Date(i,m-1,o+1);s.date=G(N)}return{...t,events:[...t.events,s]}})}function Qt(t){v(a=>({...a,events:a.events.length>1?a.events.filter(s=>s.id!==t):a.events}))}function Xt(){ze.trim()&&(v(t=>({...t,addons:[...t.addons||[],{id:`ad-${Date.now()}`,title:ze.trim(),price:Number(et)||0}]})),Ue(""),tt(""))}function qt(t){t.preventDefault();const a=p.clientName.trim()||p.brideName.trim()||p.groomName.trim()||p.title.trim(),s=p.clientPhone.trim()||p.bridePhone.trim()||p.groomPhone.trim()||p.altContactPhone.trim(),i=(p.events||[]).map(o=>o.date).filter(Boolean).sort().slice(-1)[0]||p.dueDate,m={...p,clientName:a,clientPhone:s,dueDate:p.dueDate||i};(P==null?void 0:P.mode)==="invoice"?U(m,P.editingId):B(m,(P==null?void 0:P.editingId)||null),q(null)}function Kt(t){t.preventDefault(),ne&&(Q(ne,{advanceAmount:Number(at)||0,paymentMethod:nt}),he(null),Ie(""),H("invoices"))}function Gt(t){t.preventDefault(),!(!se||!Number(Be))&&(re(se.id,{amount:Number(Be),date:st,method:lt,note:dt.trim()}),ue(null),Me(""),We(""))}function bt(t,a,s="Booking details"){Pa(a).then(()=>{Ne(t),ce&&ce(`${s} copied! Ready to paste in WhatsApp.`),window.setTimeout(()=>{Ne(i=>i===t?"":i)},2200)})}function Yt(t){if(t.counterpartyPhone)return t.counterpartyPhone;const a=b.find(s=>t.counterpartyUserId&&s.id===t.counterpartyUserId||s.name===t.counterpartyName);return(a==null?void 0:a.phone)||""}function Jt(t){const a=I(t),s=n.companyName||n.name,i=n.paymentMethods||{},m=i.bkash?`
bKash: ${i.bkash}`:"";return`Hello ${t.clientName||"Client"},
Here is your invoice update from *${s}*:

Invoice: ${t.code}
Event: ${t.title}
Total: ${c(a.total)}
Paid: ${c(a.totalPaid)}
Balance Due: ${c(a.balanceDue)}${t.dueDate?`
Due Date: ${L(t.dueDate)}`:""}${m}

Thank you!`}function _e(t,a,s=[]){const i=n.companyName||n.name,m=a.venue||a.city||"Mymensingh",o=de(a.startTime),N=de(a.endTime),j=o?`${o}${N?` – ${N}`:""}`:"TBD",f=s.length>0?s.map(E=>`${E.counterpartyName} (${E.role})`).join(", "):"Not assigned yet";return`*MWPA Event Assignment — ${i}*
Client: ${t.clientName||"Client"}
Event: ${t.title} (${a.eventType})
Date: ${ie(a.date)}
Time: ${j}
Venue: ${m}
Assigned Crew: ${f}${a.eventNote?`
Note: ${a.eventNote}`:""}
Company Contact: ${n.phone||""}`}function Zt(t){const s=[`*${n.companyName||n.name} — Confirmed Event Schedule*`,`Client: ${t.clientName||"Client"}`,`Event: ${t.title} (${t.code})`];return(t.events||[]).forEach((i,m)=>{const o=vt(i.date),N=de(i.startTime),j=de(i.endTime),f=N?`${N}${j?` – ${j}`:""}`:"TBD",E=o.length>0?o.map(W=>`${W.counterpartyName} (${W.role})`).join(", "):"Not assigned yet";s.push(`
${m+1}. ${i.eventType} — ${ie(i.date)}`,`   Venue: ${i.venue||i.city||"Mymensingh"}`,`   Time: ${f}`,`   Assigned Crew: ${E}`),i.eventNote&&s.push(`   Note: ${i.eventNote}`)}),n.phone&&s.push(`
Company Contact: ${n.phone}`),s.join(`
`)}function Ut(t,a,s,i=[]){const m=n.companyName||n.name,o=a.venue||a.city||"Mymensingh",N=de(a.startTime),j=de(a.endTime),f=ie(a.date),E=i.filter(z=>z.id!==s.id),W=E.length>0?`With you: ${E.map(z=>`${z.counterpartyName} (${z.role})`).join(", ")}`:"Assigned team: Solo coverage for this event.",T=N?`Please be at ${o} by ${N}${j?` (event ends ~${j})`:""} on ${f}.`:`Please coordinate reporting time at ${o} for ${f}.`;return`Hello ${s.counterpartyName}, you are assigned as ${s.role} for ${t.clientName||t.title}'s ${a.eventType||"event"} (${t.title}) by ${m}.
Venue: ${o}
Date: ${f}${N?`
Time: ${N}${j?` – ${j}`:""}`:""}
${W}${a.eventNote?`
Note: ${a.eventNote}`:""}
${T}
Company Contact: ${n.phone||""}`}function vt(t){return x.filter(a=>a.ownerUserId===n.id&&a.direction==="hired"&&a.date===t&&a.approvalStatus!=="declined"&&a.bookingStatus!=="cancelled")}const yt=u.useMemo(()=>{var a;if(!((a=A==null?void 0:A.event)!=null&&a.date))return[];const t=A.event.date;return b.filter(s=>s.verified==="verified"&&s.id!==n.id&&sa(s.roles)).filter(s=>K==="all"?!0:ia(s.roles,K)).filter(s=>la(s,t,"Full Day"))},[A,b,n.id,K]);function ea(t){if(!A)return;const{invoice:a,event:s}=A,i=kt(t.roles),m=K!=="all"&&i.includes(K)?K:i[0]||"Photographer";_({targetUser:t,date:s.date,shift:"Full Day",slots:[{id:`crm-s-${Date.now()}`,date:s.date,shift:"Full Day",label:s.eventType||"Event",specificTime:s.startTime||s.endTime?`${s.startTime||""} – ${s.endTime||""}`:""}],bookingStatus:Fe,eventTitle:`${a.title} — ${s.eventType}`,location:s.venue||s.city||"Mymensingh",venueId:s.venueId||"",clientName:a.clientName||"",contactType:Ve,clientPhone:Ve==="client"?a.clientPhone||"":n.phone||"",schedule:s.startTime||s.endTime?`${s.startTime||""} – ${s.endTime||""}`:`${s.coverageHours||6}h Coverage`,termsAndConditions:"",role:m,amount:Number(rt)||0,advanceAmount:0,paymentStatus:"due",notes:s.eventNote?`CRM Event Note: ${s.eventNote}`:`Assigned from CRM (${a.code})`})}return e.jsxs("div",{children:[e.jsxs("div",{className:"page-header",children:[e.jsxs("div",{children:[e.jsx("h1",{className:"page-title",children:"Client Events & Company CRM"}),e.jsxs("p",{className:"page-subtitle",children:["Create client ",e.jsx("strong",{children:"Quotations"}),", convert to ",e.jsx("strong",{children:"A4 Invoices"}),", record partial/final payments, and directly assign free MWPA crew or send Seeking Alerts for each event."]})]}),e.jsxs("div",{style:{display:"flex",gap:8,flexWrap:"wrap"},children:[e.jsxs("button",{className:"btn btn-outline",onClick:()=>ft(),children:[e.jsx(Le,{size:15})," + Direct Invoice"]}),e.jsxs("button",{className:"btn btn-primary",onClick:()=>gt(),children:[e.jsx(Oe,{size:15})," New Quotation"]})]})]}),e.jsxs("div",{style:{display:"flex",gap:8,marginBottom:18,flexWrap:"wrap"},children:[e.jsxs("button",{className:`btn btn-sm ${$==="bookings"?"btn-dark":"btn-outline"}`,onClick:()=>H("bookings"),children:[e.jsx(Qe,{size:14}),"Confirmed Event Bookings (",Te.length,")"]}),e.jsxs("button",{className:`btn btn-sm ${$==="clients"?"btn-dark":"btn-outline"}`,onClick:()=>H("clients"),children:[e.jsx(Xe,{size:14}),"Clients (",O.length,")"]}),e.jsxs("button",{className:`btn btn-sm ${$==="revenue"?"btn-dark":"btn-outline"}`,onClick:()=>H("revenue"),children:[e.jsx($t,{size:14}),"Event Totals (",c(C.confirmedEventValue),")"]}),e.jsxs("button",{className:`btn btn-sm ${$==="quotations"?"btn-dark":"btn-outline"}`,onClick:()=>H("quotations"),children:[e.jsx(ra,{size:14}),"Quotations (",F.length,")"]}),e.jsxs("button",{className:`btn btn-sm ${$==="invoices"?"btn-dark":"btn-outline"}`,onClick:()=>H("invoices"),children:[e.jsx(Le,{size:14}),"Invoices (",M.length,")"]}),e.jsxs("button",{className:`btn btn-sm ${$==="theme_tc"?"btn-dark":"btn-outline"}`,onClick:()=>H("theme_tc"),children:[e.jsx(ca,{size:14}),"Invoice, Theme & T&C (11 Themes)"]})]}),$==="clients"&&e.jsxs("div",{children:[e.jsxs("div",{className:"filter-bar",style:{justifyContent:"space-between"},children:[e.jsx("div",{style:{display:"flex",gap:6,flexWrap:"wrap",alignItems:"center"},children:[{key:"all",label:`All Clients (${O.length})`},{key:"confirmed",label:`Confirmed (${O.filter(t=>t.invoicesCount>0).length})`},{key:"due",label:`Has Due (${O.filter(t=>t.balanceDue>0).length})`},{key:"quotation_only",label:`Quotation Only (${O.filter(t=>t.invoicesCount===0&&t.quotationsCount>0).length})`}].map(t=>e.jsx("button",{type:"button",className:`btn btn-sm ${me===t.key?"btn-primary":"btn-outline"}`,onClick:()=>Bt(t.key),children:t.label},t.key))}),e.jsxs("div",{style:{position:"relative",minWidth:240,flex:"0 1 300px"},children:[e.jsx(qe,{size:14,color:"#64748b",style:{position:"absolute",left:10,top:"50%",transform:"translateY(-50%)"}}),e.jsx("input",{className:"input",style:{paddingLeft:30},placeholder:"Search clients by name, phone or event...",value:$e,onChange:t=>Mt(t.target.value)})]})]}),e.jsx("div",{className:"card",children:e.jsx("div",{className:"table-wrap",children:e.jsxs("table",{className:"data-table",children:[e.jsx("thead",{children:e.jsxs("tr",{children:[e.jsx("th",{children:"Client"}),e.jsx("th",{children:"Contact"}),e.jsx("th",{children:"Docs & Events"}),e.jsx("th",{children:"Total Event Value"}),e.jsx("th",{children:"Paid / Due"}),e.jsx("th",{children:"Actions"})]})}),e.jsx("tbody",{children:xt.length===0?e.jsx("tr",{children:e.jsx("td",{colSpan:6,style:{textAlign:"center",padding:28,color:"#64748b"},children:"No clients found yet. Create a Quotation or Invoice and clients will automatically appear here."})}):xt.map(t=>e.jsxs("tr",{children:[e.jsxs("td",{children:[e.jsx("div",{style:{fontWeight:700,color:"#0f172a"},children:t.name}),(t.groomName||t.brideName)&&e.jsx("div",{style:{fontSize:11.5,color:"#64748b"},children:[t.groomName?`Groom: ${t.groomName}`:"",t.brideName?`Bride: ${t.brideName}`:""].filter(Boolean).join(" · ")}),t.latestTitle&&e.jsxs("div",{style:{fontSize:11.5,color:"#1d4ed8",marginTop:2},children:[t.latestTitle,t.latestEventDate?` · ${L(t.latestEventDate)}`:""]})]}),e.jsxs("td",{children:[t.phone?e.jsx("div",{style:{fontWeight:600,fontSize:12.5},children:t.phone}):e.jsx("span",{style:{color:"#94a3b8",fontSize:12},children:"No phone"}),t.altContactPhone&&e.jsxs("div",{style:{fontSize:11.5,color:"#64748b"},children:["Alt (",t.altContactRelation||"Family","): ",t.altContactPhone]})]}),e.jsxs("td",{children:[e.jsxs("div",{style:{display:"flex",gap:6,flexWrap:"wrap"},children:[e.jsxs("span",{className:"badge badge-blue",children:[t.invoicesCount," Invoice",t.invoicesCount===1?"":"s"]}),e.jsxs("span",{className:"badge badge-slate",children:[t.quotationsCount," Quote",t.quotationsCount===1?"":"s"]})]}),t.eventsCount>0&&e.jsxs("div",{style:{fontSize:11.5,color:"#64748b",marginTop:3},children:[t.eventsCount," confirmed event",t.eventsCount===1?"":"s"]})]}),e.jsxs("td",{children:[e.jsx("div",{style:{fontWeight:800,color:"#0f172a"},children:c(t.totalEventValue)}),t.quotedValue>0&&e.jsxs("div",{style:{fontSize:11.5,color:"#64748b"},children:["Quoted: ",c(t.quotedValue)]})]}),e.jsxs("td",{children:[e.jsxs("div",{style:{fontSize:12,fontWeight:700,color:"#047857"},children:["Paid: ",c(t.totalPaid)]}),e.jsxs("div",{style:{fontSize:12,fontWeight:700,color:t.balanceDue>0?"#dc2626":"#64748b"},children:["Due: ",c(t.balanceDue)]})]}),e.jsx("td",{children:e.jsxs("div",{style:{display:"flex",gap:6,flexWrap:"wrap"},children:[t.phone&&e.jsxs("a",{href:oe(t.phone,`Hello ${t.name}, greetings from ${n.companyName||n.name}.`),target:"_blank",rel:"noreferrer",className:"btn btn-sm btn-outline",style:{textDecoration:"none"},children:[e.jsx(le,{size:13})," WhatsApp"]}),e.jsx("button",{type:"button",className:"btn btn-sm btn-outline",onClick:()=>gt(t),children:"+ Quote"}),e.jsx("button",{type:"button",className:"btn btn-sm btn-primary",onClick:()=>ft(t),children:"+ Invoice"})]})})]},t.key))})]})})})]}),$==="revenue"&&e.jsxs("div",{style:{display:"flex",flexDirection:"column",gap:18},children:[e.jsxs("div",{style:{display:"grid",gridTemplateColumns:"repeat(auto-fit, minmax(210px, 1fr))",gap:12},children:[e.jsxs("div",{className:"kpi-card",children:[e.jsx("div",{className:"kpi-label",children:"Total Confirmed Event Value"}),e.jsx("div",{className:"kpi-value",style:{color:"#0f172a"},children:c(C.confirmedEventValue)}),e.jsxs("div",{className:"kpi-sub",children:[C.confirmedInvoicesCount," invoice",C.confirmedInvoicesCount===1?"":"s"," ·"," ",C.confirmedEventsCount," event",C.confirmedEventsCount===1?"":"s"]})]}),e.jsxs("div",{className:"kpi-card",children:[e.jsx("div",{className:"kpi-label",children:"Total Collected (Paid)"}),e.jsx("div",{className:"kpi-value",style:{color:"#047857"},children:c(C.totalCollected)}),e.jsxs("div",{className:"kpi-sub",children:[C.collectionRate,"% of confirmed value"]})]}),e.jsxs("div",{className:"kpi-card",children:[e.jsx("div",{className:"kpi-label",children:"Balance Due / Receivable"}),e.jsx("div",{className:"kpi-value",style:{color:C.totalDue>0?"#dc2626":"#0f172a"},children:c(C.totalDue)}),e.jsx("div",{className:"kpi-sub",children:C.overdueAmount>0?`Overdue: ${c(C.overdueAmount)}`:"No overdue balance"})]}),e.jsxs("div",{className:"kpi-card",children:[e.jsx("div",{className:"kpi-label",children:"Active Quoted Pipeline"}),e.jsx("div",{className:"kpi-value",style:{color:"#1d4ed8"},children:c(C.quotedPipelineValue)}),e.jsxs("div",{className:"kpi-sub",children:[C.quotedCount," open quotation",C.quotedCount===1?"":"s"]})]})]}),e.jsxs("div",{className:"card",children:[e.jsxs("div",{className:"card-header",children:[e.jsxs("h2",{className:"card-title",children:[e.jsx(Qe,{size:16,color:"#1d4ed8"}),"Month-by-Month Event Value Breakdown"]}),e.jsxs("span",{className:"badge badge-blue",children:[C.monthlyBreakdown.length," Month",C.monthlyBreakdown.length===1?"":"s"]})]}),e.jsx("div",{className:"table-wrap",children:e.jsxs("table",{className:"data-table",children:[e.jsx("thead",{children:e.jsxs("tr",{children:[e.jsx("th",{children:"Month"}),e.jsx("th",{children:"Confirmed Invoices"}),e.jsx("th",{children:"Events"}),e.jsx("th",{children:"Total Event Value"}),e.jsx("th",{children:"Collected"}),e.jsx("th",{children:"Due"})]})}),e.jsx("tbody",{children:C.monthlyBreakdown.length===0?e.jsx("tr",{children:e.jsx("td",{colSpan:6,style:{textAlign:"center",padding:24,color:"#64748b"},children:"No confirmed event invoices yet. Convert a Quotation or create a Direct Invoice to track event revenue."})}):C.monthlyBreakdown.map(t=>e.jsxs("tr",{children:[e.jsx("td",{style:{fontWeight:700},children:t.monthLabel}),e.jsx("td",{children:t.invoicesCount}),e.jsx("td",{children:t.eventsCount}),e.jsx("td",{style:{fontWeight:800,color:"#0f172a"},children:c(t.totalValue)}),e.jsx("td",{style:{fontWeight:700,color:"#047857"},children:c(t.collected)}),e.jsx("td",{style:{fontWeight:700,color:t.due>0?"#dc2626":"#64748b"},children:c(t.due)})]},t.monthKey))})]})})]}),e.jsxs("div",{className:"card",children:[e.jsxs("div",{className:"card-header",children:[e.jsxs("h2",{className:"card-title",children:[e.jsx(Xe,{size:16,color:"#1d4ed8"}),"Client-wise Confirmed Event Value"]}),e.jsx("button",{type:"button",className:"btn btn-sm btn-outline",onClick:()=>H("clients"),children:"Open Full Client List"})]}),e.jsx("div",{className:"table-wrap",children:e.jsxs("table",{className:"data-table",children:[e.jsx("thead",{children:e.jsxs("tr",{children:[e.jsx("th",{children:"Client"}),e.jsx("th",{children:"Invoices / Events"}),e.jsx("th",{children:"Total Event Value"}),e.jsx("th",{children:"Collected"}),e.jsx("th",{children:"Due"})]})}),e.jsx("tbody",{children:O.filter(t=>t.invoicesCount>0).length===0?e.jsx("tr",{children:e.jsx("td",{colSpan:5,style:{textAlign:"center",padding:24,color:"#64748b"},children:"No confirmed client invoices yet."})}):O.filter(t=>t.invoicesCount>0).map(t=>e.jsxs("tr",{children:[e.jsxs("td",{children:[e.jsx("div",{style:{fontWeight:700},children:t.name}),t.phone&&e.jsx("div",{style:{fontSize:11.5,color:"#64748b"},children:t.phone})]}),e.jsxs("td",{children:[t.invoicesCount," invoice",t.invoicesCount===1?"":"s"," ·"," ",t.eventsCount," event",t.eventsCount===1?"":"s"]}),e.jsx("td",{style:{fontWeight:800,color:"#0f172a"},children:c(t.totalEventValue)}),e.jsx("td",{style:{fontWeight:700,color:"#047857"},children:c(t.totalPaid)}),e.jsx("td",{style:{fontWeight:700,color:t.balanceDue>0?"#dc2626":"#64748b"},children:c(t.balanceDue)})]},t.key))})]})})]})]}),$==="quotations"&&e.jsxs("div",{children:[e.jsxs("div",{className:"filter-bar",style:{justifyContent:"space-between"},children:[e.jsx("div",{style:{display:"flex",gap:6,flexWrap:"wrap",alignItems:"center"},children:[{key:"all",label:`All (${F.length})`},{key:"sent",label:`Sent (${F.filter(t=>(t.status||"sent")==="sent").length})`},{key:"converted",label:`Converted (${F.filter(t=>t.status==="converted").length})`},{key:"lost",label:`Lost (${F.filter(t=>t.status==="lost").length})`}].map(t=>e.jsx("button",{type:"button",className:`btn btn-sm ${te===t.key?"btn-primary":"btn-outline"}`,onClick:()=>ae(t.key),children:t.label},t.key))}),e.jsxs("div",{style:{position:"relative",minWidth:240,flex:"0 1 300px"},children:[e.jsx(qe,{size:14,color:"#64748b",style:{position:"absolute",left:10,top:"50%",transform:"translateY(-50%)"}}),e.jsx("input",{className:"input",style:{paddingLeft:30},placeholder:"Search quotes, clients or events...",value:J,onChange:t=>Et(t.target.value)})]})]}),e.jsx("div",{className:"card",children:e.jsx("div",{className:"table-wrap",children:e.jsxs("table",{className:"data-table",children:[e.jsx("thead",{children:e.jsxs("tr",{children:[e.jsx("th",{children:"Quote"}),e.jsx("th",{children:"Client & Events"}),e.jsx("th",{children:"Valid Until"}),e.jsx("th",{children:"Total"}),e.jsx("th",{children:"Status"}),e.jsx("th",{style:{textAlign:"right"},children:"Actions"})]})}),e.jsx("tbody",{children:ht.length===0?e.jsx("tr",{children:e.jsxs("td",{colSpan:6,style:{textAlign:"center",color:"#64748b",padding:32},children:["No quotations found. Click ",e.jsx("strong",{children:"New Quotation"})," to create your first client proposal."]})}):ht.map(t=>{const a=I(t),s=a.total>0&&Number(t.requiredAdvance)>0?Math.round(Number(t.requiredAdvance)/a.total*100):0,i=(t.events||[]).map(m=>m.eventType).join(" · ");return e.jsxs("tr",{children:[e.jsxs("td",{style:{whiteSpace:"nowrap"},children:[e.jsx("div",{style:{fontWeight:700,color:"#0f172a"},children:t.code}),e.jsx("div",{style:{fontSize:11.5,color:"#64748b"},children:t.template||"Wedding Client"})]}),e.jsxs("td",{children:[e.jsx("div",{style:{fontWeight:700,color:"#0f172a"},children:t.clientName}),e.jsx("div",{style:{fontSize:12.5,color:"#334155"},children:t.title}),i&&e.jsx("div",{style:{fontSize:11.5,color:"#64748b",marginTop:2},children:i})]}),e.jsx("td",{style:{whiteSpace:"nowrap",fontSize:12.5},children:t.validUntil?L(t.validUntil):"—"}),e.jsxs("td",{style:{whiteSpace:"nowrap"},children:[e.jsx("div",{style:{fontWeight:700,color:"#0f172a"},children:c(a.total)}),Number(t.requiredAdvance)>0&&e.jsxs("div",{style:{fontSize:11.5,color:"#64748b"},children:[s,"% advance · ",c(t.requiredAdvance)]})]}),e.jsx("td",{children:t.status==="converted"?e.jsx("span",{className:"badge badge-green",children:"Converted"}):t.status==="lost"?e.jsx("span",{className:"badge badge-neutral",children:"Lost"}):e.jsx("span",{className:"badge badge-blue",children:"Sent"})}),e.jsx("td",{style:{textAlign:"right",whiteSpace:"nowrap"},children:e.jsxs("div",{style:{display:"inline-flex",gap:6,flexWrap:"wrap"},children:[t.status!=="converted"&&e.jsxs("button",{className:"btn btn-primary btn-sm",onClick:()=>{he(t),Ie(String(t.requiredAdvance||""))},children:[e.jsx(wt,{size:13})," Convert to Invoice"]}),e.jsxs("button",{className:"btn btn-outline btn-sm",onClick:()=>Ht(t),children:[e.jsx(Pt,{size:12})," Edit"]}),e.jsxs("button",{className:"btn btn-outline btn-sm",title:"Download / Print A4 Quotation PDF",onClick:()=>Ye({doc:t,type:"quotation",companyUser:n,crmSettings:w}),children:[e.jsx(Ke,{size:12})," A4 PDF"]}),e.jsxs("a",{href:oe(t.clientPhone,`Hello ${t.clientName}, here is your Quotation (${t.code}) from ${n.companyName||n.name} for ${t.title}. Total: ${c(a.total)}.`),target:"_blank",rel:"noreferrer",className:"btn btn-outline btn-sm",title:"Share on WhatsApp",children:[e.jsx(le,{size:12})," WhatsApp"]}),e.jsx("button",{className:"btn btn-danger-outline btn-sm",title:"Delete quotation",onClick:()=>Y(t.id),children:e.jsx(De,{size:12})})]})})]},t.id)})})]})})})]}),$==="invoices"&&e.jsxs("div",{children:[e.jsxs("div",{className:"kpi-grid",style:{gridTemplateColumns:"repeat(3, minmax(0, 1fr))"},children:[e.jsxs("div",{className:"kpi-card",children:[e.jsxs("div",{className:"kpi-label",children:[e.jsx("span",{children:"Collected"}),e.jsx($t,{size:16,color:"#047857"})]}),e.jsx("div",{className:"kpi-value",style:{color:"#047857"},children:c(Ae.collected)}),e.jsx("div",{className:"kpi-meta",children:"All time client payments received"})]}),e.jsxs("div",{className:"kpi-card",children:[e.jsxs("div",{className:"kpi-label",children:[e.jsx("span",{children:"Outstanding"}),e.jsx(pa,{size:16,color:"#1d4ed8"})]}),e.jsx("div",{className:"kpi-value",children:c(Ae.outstanding)}),e.jsx("div",{className:"kpi-meta",children:"Remaining client balances due"})]}),e.jsxs("div",{className:"kpi-card",children:[e.jsxs("div",{className:"kpi-label",children:[e.jsx("span",{children:"Overdue"}),e.jsx(Le,{size:16,color:"#dc2626"})]}),e.jsx("div",{className:"kpi-value",style:{color:Ae.overdue>0?"#dc2626":"#0f172a"},children:c(Ae.overdue)}),e.jsx("div",{className:"kpi-meta",children:"Past the last event / due date"})]})]}),e.jsxs("div",{className:"filter-bar",style:{justifyContent:"space-between"},children:[e.jsx("div",{style:{display:"flex",gap:6,flexWrap:"wrap"},children:[{key:"all",label:`All (${M.length})`},{key:"outstanding",label:"Outstanding"},{key:"overdue",label:"Overdue"},{key:"paid",label:"Paid"}].map(t=>e.jsx("button",{type:"button",className:`btn btn-sm ${pe===t.key?"btn-primary":"btn-outline"}`,onClick:()=>zt(t.key),children:t.label},t.key))}),e.jsxs("div",{style:{position:"relative",minWidth:240,flex:"0 1 300px"},children:[e.jsx(qe,{size:14,color:"#64748b",style:{position:"absolute",left:10,top:"50%",transform:"translateY(-50%)"}}),e.jsx("input",{className:"input",style:{paddingLeft:30},placeholder:"Search invoice no or client...",value:ke,onChange:t=>It(t.target.value)})]})]}),e.jsx("div",{className:"card",children:e.jsx("div",{className:"table-wrap",children:e.jsxs("table",{className:"data-table",children:[e.jsx("thead",{children:e.jsxs("tr",{children:[e.jsx("th",{children:"Invoice"}),e.jsx("th",{children:"Client"}),e.jsx("th",{children:"Due Date"}),e.jsx("th",{children:"Total"}),e.jsx("th",{children:"Paid"}),e.jsx("th",{children:"Due"}),e.jsx("th",{children:"Status"}),e.jsx("th",{style:{textAlign:"right"},children:"Actions"})]})}),e.jsx("tbody",{children:ut.length===0?e.jsx("tr",{children:e.jsxs("td",{colSpan:8,style:{textAlign:"center",color:"#64748b",padding:32},children:["No invoices match this filter. Convert a Quotation or click"," ",e.jsx("strong",{children:"+ Direct Invoice"}),"."]})}):ut.map(t=>{const a=I(t),s=ve(t);return e.jsxs("tr",{style:s==="void"?{opacity:.55}:void 0,children:[e.jsxs("td",{style:{whiteSpace:"nowrap"},children:[e.jsx("div",{style:{fontWeight:700,color:"#0f172a"},children:t.code}),t.packageRefs&&e.jsx("div",{style:{fontSize:11,color:"#64748b"},children:t.packageRefs})]}),e.jsxs("td",{children:[e.jsx("div",{style:{fontWeight:700,color:"#0f172a"},children:t.clientName}),e.jsx("div",{style:{fontSize:12,color:"#64748b"},children:t.title})]}),e.jsx("td",{style:{whiteSpace:"nowrap",fontWeight:s==="overdue"?700:500,color:s==="overdue"?"#dc2626":"#334155"},children:t.dueDate?L(t.dueDate):"—"}),e.jsx("td",{style:{whiteSpace:"nowrap",fontWeight:700},children:c(a.total)}),e.jsx("td",{style:{whiteSpace:"nowrap",color:"#047857",fontWeight:600},children:c(a.totalPaid)}),e.jsx("td",{style:{whiteSpace:"nowrap",fontWeight:700,color:a.balanceDue>0?"#0f172a":"#047857"},children:c(a.balanceDue)}),e.jsxs("td",{style:{whiteSpace:"nowrap"},children:[s==="paid"&&e.jsx("span",{className:"badge badge-green",children:"Paid"}),s==="partial"&&e.jsx("span",{className:"badge badge-amber",children:"Partial"}),s==="overdue"&&e.jsx("span",{className:"badge badge-red",children:"Overdue"}),s==="unpaid"&&e.jsx("span",{className:"badge badge-neutral",children:"Unpaid"}),s==="void"&&e.jsx("span",{className:"badge badge-neutral",children:"Void"})]}),e.jsx("td",{style:{textAlign:"right",whiteSpace:"nowrap"},children:e.jsxs("div",{style:{display:"inline-flex",gap:6,flexWrap:"wrap"},children:[s!=="paid"&&s!=="void"&&e.jsxs("button",{className:"btn btn-primary btn-sm",onClick:()=>{ue(t),Me(String(a.balanceDue||"")),it(G(new Date)),ot("bKash"),We("")},children:[e.jsx(Oe,{size:12})," Payment"]}),e.jsxs("button",{className:"btn btn-outline btn-sm",onClick:()=>Lt(t),children:[e.jsx(Pt,{size:12})," Edit"]}),e.jsxs("button",{className:"btn btn-outline btn-sm",onClick:()=>Ye({doc:t,type:"invoice",companyUser:n,crmSettings:w}),children:[e.jsx(Ke,{size:12})," A4 PDF"]}),e.jsxs("a",{href:oe(t.clientPhone,Jt(t)),target:"_blank",rel:"noreferrer",className:"btn btn-outline btn-sm",title:"Send invoice / payment reminder on WhatsApp",children:[e.jsx(le,{size:12})," WhatsApp"]}),s!=="void"&&e.jsx("button",{className:"btn btn-danger-outline btn-sm",title:"Void invoice",onClick:()=>k(t.id),children:e.jsx(De,{size:12})})]})})]},t.id)})})]})})})]}),$==="bookings"&&e.jsxs("div",{children:[e.jsx("div",{className:"filter-bar",children:[{key:"all",label:`All Confirmed (${M.filter(t=>t.status!=="void").length})`},{key:"upcoming",label:"Upcoming"},{key:"completed",label:"Event Completed"}].map(t=>e.jsx("button",{type:"button",className:`btn btn-sm ${we===t.key?"btn-primary":"btn-outline"}`,onClick:()=>Wt(t.key),children:t.label},t.key))}),e.jsx("div",{style:{display:"flex",flexDirection:"column",gap:14},children:Te.length===0?e.jsx("div",{className:"card card-pad",style:{textAlign:"center",color:"#64748b",padding:36},children:"No confirmed client event bookings yet. Convert a Quotation to an Invoice to start assigning MWPA crew!"}):Te.map(t=>{const a=Rt===t.id||Te.length===1,s=I(t),i=(t.events||[])[0],m=Math.max(0,(t.events||[]).length-1);return e.jsxs("div",{className:"card card-pad",children:[e.jsxs("div",{style:{display:"flex",justifyContent:"space-between",alignItems:"flex-start",gap:12,flexWrap:"wrap"},children:[e.jsxs("div",{children:[e.jsxs("div",{style:{display:"flex",alignItems:"center",gap:8,flexWrap:"wrap"},children:[e.jsx("strong",{style:{fontSize:16,color:"#0f172a"},children:t.clientName}),e.jsx("span",{style:{color:"#64748b"},children:"·"}),e.jsx("span",{style:{fontSize:14.5,fontWeight:600,color:"#334155"},children:t.title}),e.jsx("span",{className:`badge ${t.isCompleted?"badge-amber":"badge-green"}`,children:t.isCompleted?"Event Completed":"Confirmed Upcoming"}),e.jsx("span",{className:"badge badge-neutral",children:t.code})]}),e.jsxs("div",{style:{display:"flex",gap:14,flexWrap:"wrap",fontSize:12.5,color:"#475569",marginTop:6},children:[t.clientPhone&&e.jsxs("span",{style:{display:"inline-flex",alignItems:"center",gap:4},children:[e.jsx(ma,{size:12})," ",t.clientPhone]}),e.jsxs("span",{style:{display:"inline-flex",alignItems:"center",gap:4},children:[e.jsx(Qe,{size:12})," ",L(t.firstDate),m>0?` (+${m} more)`:""]}),(i==null?void 0:i.venue)&&e.jsxs("span",{style:{display:"inline-flex",alignItems:"center",gap:4},children:[e.jsx(ha,{size:12})," ",i.venue]}),e.jsxs("span",{children:["Paid: ",e.jsx("strong",{style:{color:"#047857"},children:c(s.totalPaid)})," ","/ ",c(s.total)]})]}),(t.groomName||t.brideName||t.altContactPhone)&&e.jsx("div",{style:{fontSize:12,color:"#64748b",marginTop:4},children:[t.groomName&&`Groom: ${t.groomName}${t.groomPhone?` (${t.groomPhone})`:""}`,t.brideName&&`Bride: ${t.brideName}${t.bridePhone?` (${t.bridePhone})`:""}`,t.altContactPhone&&`Alt (${t.altContactRelation||"Family"}): ${t.altContactPhone}`].filter(Boolean).join(" · ")})]}),e.jsxs("div",{style:{display:"flex",gap:6,flexWrap:"wrap"},children:[e.jsx("button",{type:"button",className:"btn btn-outline btn-sm",onClick:()=>bt(`bk-${t.id}`,Zt(t),"Full booking & crew details"),children:je===`bk-${t.id}`?e.jsxs(e.Fragment,{children:[e.jsx(Se,{size:12,color:"#059669"})," Copied!"]}):e.jsxs(e.Fragment,{children:[e.jsx(At,{size:12})," Copy Booking"]})}),e.jsxs("button",{className:"btn btn-outline btn-sm",onClick:()=>Ye({doc:t,type:"invoice",companyUser:n,crmSettings:w}),children:[e.jsx(Ke,{size:12})," Invoice PDF"]}),e.jsxs("button",{className:"btn btn-outline btn-sm",onClick:()=>Ft(a?"__none__":t.id),children:[a?e.jsx(ua,{size:13}):e.jsx(xa,{size:13}),a?"Hide Events":"Manage Crew"]})]})]}),a&&e.jsxs("div",{style:{marginTop:14,paddingTop:14,borderTop:"1px solid #e2e8f0",display:"flex",flexDirection:"column",gap:10},children:[e.jsx("div",{style:{fontSize:12.5,fontWeight:700,color:"#1e3a8a"},children:"Event Schedule — Assign Free MWPA Crew, Post Seeking Alert, or Share on WhatsApp:"}),(t.events||[]).map((o,N)=>{const j=vt(o.date);return e.jsxs("div",{style:{padding:12,borderRadius:10,background:"#f8fafc",border:"1px solid #e2e8f0",display:"flex",justifyContent:"space-between",alignItems:"flex-start",gap:12,flexWrap:"wrap"},children:[e.jsxs("div",{style:{flex:1,minWidth:230},children:[e.jsxs("div",{style:{display:"flex",alignItems:"center",gap:8,flexWrap:"wrap"},children:[e.jsxs("span",{className:"badge badge-blue",children:["Event ",N+1," · ",o.eventType]}),e.jsx("strong",{style:{fontSize:13},children:ie(o.date)}),e.jsxs("span",{style:{fontSize:12,color:"#475569"},children:[o.startTime||"","–",o.endTime||""," (",o.coverageHours||6,"h)"]})]}),e.jsxs("div",{style:{fontSize:12.5,color:"#334155",marginTop:4},children:[e.jsx("strong",{children:"Venue:"})," ",o.venue||o.city||"Mymensingh"," ·"," ",e.jsx("strong",{children:"Team Needed:"})," ",o.photographers||0," Photo ·"," ",o.cinematographers||0," Cine",o.drone?" · Drone":""]}),o.eventNote&&e.jsxs("div",{style:{fontSize:12,color:"#475569",marginTop:3},children:[e.jsx("strong",{children:"Note:"})," ",o.eventNote]}),e.jsx("div",{style:{display:"flex",gap:8,flexWrap:"wrap",marginTop:8},children:j.length===0?e.jsx("span",{className:"badge badge-amber",children:"No MWPA Crew Assigned Yet"}):j.map(f=>{const E=Yt(f),W=oe(E,Ut(t,o,f,j));return e.jsxs("span",{style:{display:"inline-flex",alignItems:"center",borderRadius:999,overflow:"hidden",border:"1px solid #a7f3d0",background:"#ecfdf5"},children:[e.jsxs("span",{style:{display:"inline-flex",alignItems:"center",gap:4,padding:"4px 8px 4px 10px",fontSize:11.5,fontWeight:600,color:"#065f46"},children:[e.jsx(Tt,{size:11})," ",f.counterpartyName," (",f.role,f.approvalStatus==="pending"?" · Pending":"",")"]}),e.jsxs("a",{href:W,target:"_blank",rel:"noreferrer",title:`Send assignment to ${f.counterpartyName} on WhatsApp`,style:{display:"inline-flex",alignItems:"center",gap:3,padding:"4px 9px",fontSize:11,fontWeight:700,color:"#047857",background:"#d1fae5",borderLeft:"1px solid #a7f3d0",textDecoration:"none"},children:[e.jsx(le,{size:11})," WhatsApp"]})]},f.id)})})]}),e.jsxs("div",{style:{display:"flex",gap:6,flexWrap:"wrap"},children:[e.jsxs("button",{type:"button",className:"btn btn-primary btn-sm",onClick:()=>{Pe({invoice:t,event:o}),Re("all"),ct("6000"),pt("confirmed"),mt("company")},children:[e.jsx(Xe,{size:13})," Assign Free Crew"]}),e.jsx("button",{type:"button",className:"btn btn-outline btn-sm",onClick:()=>bt(`ev-${t.id}-${o.id||N}`,_e(t,o,j),"Event & crew details"),children:je===`ev-${t.id}-${o.id||N}`?e.jsxs(e.Fragment,{children:[e.jsx(Se,{size:13,color:"#059669"})," Copied!"]}):e.jsxs(e.Fragment,{children:[e.jsx(At,{size:13})," Copy Details"]})}),e.jsxs("button",{type:"button",className:"btn btn-outline btn-sm",onClick:()=>X&&X({eventType:`${t.title} — ${o.eventType}`,date:o.date,location:o.venue||o.city||"Mymensingh",venueId:o.venueId||"",roleNeeded:Number(o.cinematographers)>0&&Number(o.photographers)===0?"Cinematographer":"Photographer",notes:o.eventNote||""}),children:[e.jsx(ga,{size:13})," Seeking Alert"]}),e.jsxs("a",{href:oe("",_e(t,o,j)),target:"_blank",rel:"noreferrer",className:"btn btn-outline btn-sm",children:[e.jsx(le,{size:13})," WhatsApp Brief"]})]})]},o.id||N)})]})]},t.id)})})]}),$==="theme_tc"&&e.jsxs("form",{onSubmit:t=>{t.preventDefault(),D&&D(w)},style:{display:"flex",flexDirection:"column",gap:18},children:[e.jsxs("div",{className:"card card-pad",children:[e.jsx("h3",{style:{margin:"0 0 4px",fontSize:15,fontWeight:700},children:"Document Theme (11 A4 PDF Themes)"}),e.jsx("p",{style:{margin:"0 0 14px",fontSize:12.5,color:"#64748b"},children:"Applied live to every Quotation and Invoice A4 PDF you print or download."}),e.jsx("div",{style:{display:"grid",gridTemplateColumns:"repeat(auto-fill, minmax(175px, 1fr))",gap:10},children:Ze.map(t=>{const a=w.themeId===t.id;return e.jsxs("button",{type:"button",onClick:()=>S(s=>({...s,themeId:t.id})),style:{textAlign:"left",padding:10,borderRadius:10,border:a?"2px solid #1d4ed8":"1px solid #e2e8f0",background:"#ffffff",boxShadow:a?"0 0 0 3px rgba(29,78,216,0.12)":"none",cursor:"pointer"},children:[e.jsxs("div",{style:{padding:10,borderRadius:7,background:t.softBg,border:`1px solid ${t.softBorder}`,marginBottom:8},children:[e.jsx("div",{style:{height:6,width:"82%",borderRadius:99,background:t.primary,marginBottom:5}}),e.jsx("div",{style:{height:5,width:"56%",borderRadius:99,background:t.accent}})]}),e.jsx("div",{style:{fontSize:12.5,fontWeight:700,color:"#0f172a"},children:t.name}),e.jsx("div",{style:{fontSize:11,color:"#64748b",marginTop:2},children:t.desc})]},t.id)})})]}),e.jsxs("div",{className:"two-col",children:[e.jsxs("div",{className:"card card-pad",style:{display:"flex",flexDirection:"column",gap:12},children:[e.jsx("h3",{style:{margin:0,fontSize:15,fontWeight:700},children:"Invoice Defaults"}),e.jsxs("div",{style:{display:"grid",gridTemplateColumns:"1fr 1fr",gap:10},children:[e.jsxs("div",{className:"field-group",children:[e.jsx("label",{className:"field-label",children:"Invoice Prefix"}),e.jsx("input",{className:"input",value:w.invoicePrefix,onChange:t=>S(a=>({...a,invoicePrefix:t.target.value}))})]}),e.jsxs("div",{className:"field-group",children:[e.jsx("label",{className:"field-label",children:"Default Tax / VAT (%)"}),e.jsx("input",{type:"number",min:"0",className:"input",value:w.defaultTaxPercent,onChange:t=>S(a=>({...a,defaultTaxPercent:Number(t.target.value)||0}))})]})]}),e.jsxs("label",{style:{display:"flex",alignItems:"center",gap:8,fontSize:12.5},children:[e.jsx("input",{type:"checkbox",checked:!!w.showAdvanceOnInvoice,onChange:t=>S(a=>({...a,showAdvanceOnInvoice:t.target.checked}))}),e.jsx("span",{children:"Display required advance / paid advance breakdown on A4 PDF invoices"})]})]}),e.jsxs("div",{className:"card card-pad",style:{display:"flex",flexDirection:"column",gap:10},children:[e.jsx("h3",{style:{margin:0,fontSize:15,fontWeight:700},children:"Pay-To Methods (Printed on Every A4 PDF)"}),(w.payToMethods||[]).map(t=>e.jsxs("div",{style:{display:"grid",gridTemplateColumns:"0.7fr 1.5fr auto",gap:6},children:[e.jsx("input",{className:"input",value:t.label,onChange:a=>S(s=>({...s,payToMethods:s.payToMethods.map(i=>i.id===t.id?{...i,label:a.target.value}:i)}))}),e.jsx("input",{className:"input",value:t.details,onChange:a=>S(s=>({...s,payToMethods:s.payToMethods.map(i=>i.id===t.id?{...i,details:a.target.value}:i)}))}),e.jsx("button",{type:"button",className:"btn btn-danger-outline btn-sm",onClick:()=>S(a=>({...a,payToMethods:a.payToMethods.filter(s=>s.id!==t.id)})),children:e.jsx(De,{size:12})})]},t.id)),e.jsxs("div",{style:{display:"grid",gridTemplateColumns:"0.7fr 1.5fr auto",gap:6},children:[e.jsx("input",{className:"input",placeholder:"Method (e.g. BRAC, bKash)",value:R,onChange:t=>Ce(t.target.value)}),e.jsx("input",{className:"input",placeholder:"Account / Number details",value:ee,onChange:t=>g(t.target.value)}),e.jsx("button",{type:"button",className:"btn btn-outline btn-sm",onClick:()=>{!R.trim()&&!ee.trim()||(S(t=>({...t,payToMethods:[...t.payToMethods||[],{id:`pt-${Date.now()}`,label:R.trim()||"Account",details:ee.trim()}]})),Ce(""),g(""))},children:"+ Add"})]})]})]}),e.jsxs("div",{className:"card card-pad",style:{display:"flex",flexDirection:"column",gap:12},children:[e.jsx("h3",{style:{margin:0,fontSize:15,fontWeight:700},children:"Default Footer Notes, Terms & Conditions (English & বাংলা)"}),e.jsxs("div",{style:{display:"grid",gridTemplateColumns:"1fr 1fr",gap:12},children:[e.jsxs("div",{className:"field-group",children:[e.jsx("label",{className:"field-label",children:"Invoice Footer Notes"}),e.jsx("textarea",{className:"textarea",value:w.invoiceFooterNotes,onChange:t=>S(a=>({...a,invoiceFooterNotes:t.target.value}))})]}),e.jsxs("div",{className:"field-group",children:[e.jsx("label",{className:"field-label",children:"Quotation Notes & Policy"}),e.jsx("textarea",{className:"textarea",value:w.quotationNotesPolicy,onChange:t=>S(a=>({...a,quotationNotesPolicy:t.target.value}))})]}),e.jsxs("div",{className:"field-group",children:[e.jsx("label",{className:"field-label",children:"Terms & Conditions (English)"}),e.jsx("textarea",{className:"textarea",style:{minHeight:90},value:w.termsEnglish,onChange:t=>S(a=>({...a,termsEnglish:t.target.value}))})]}),e.jsxs("div",{className:"field-group",children:[e.jsx("label",{className:"field-label",children:"Terms & Conditions (বাংলা)"}),e.jsx("textarea",{className:"textarea",style:{minHeight:90},value:w.termsBangla,onChange:t=>S(a=>({...a,termsBangla:t.target.value}))})]})]}),e.jsx("div",{style:{display:"flex",justifyContent:"flex-end"},children:e.jsxs("button",{type:"submit",className:"btn btn-primary",children:[e.jsx(fa,{size:14})," Save Invoice, Theme & T&C Defaults"]})})]})]}),P&&e.jsx("div",{className:"modal-backdrop",onClick:()=>q(null),children:e.jsxs("div",{className:"modal-panel",style:{maxWidth:760},onClick:t=>t.stopPropagation(),children:[e.jsxs("div",{className:"modal-head",children:[e.jsxs("div",{children:[e.jsx("h3",{style:{margin:0,fontSize:16},children:P.editingId?P.mode==="invoice"?"Edit Invoice":"Edit Quotation":P.mode==="invoice"?"New Direct Invoice":"New Quotation"}),e.jsx("div",{style:{fontSize:12,color:"#64748b",marginTop:2},children:"Default or custom package, multi-event schedule, add-ons, and A4 PDF generation."})]}),e.jsx("button",{className:"btn btn-ghost btn-sm",onClick:()=>q(null),children:e.jsx(fe,{size:16})})]}),e.jsxs("form",{onSubmit:qt,children:[e.jsxs("div",{className:"modal-body",style:{gap:16},children:[e.jsxs("div",{className:"field-group",children:[e.jsx("label",{className:"field-label",children:"Template"}),e.jsx("div",{style:{display:"flex",gap:6,flexWrap:"wrap"},children:Na.map(t=>e.jsx("button",{type:"button",className:`btn btn-sm ${p.template===t?"btn-primary":"btn-outline"}`,onClick:()=>v(a=>({...a,template:t})),children:t},t))})]}),e.jsxs("div",{className:"crm-grid-title",children:[e.jsxs("div",{className:"field-group",children:[e.jsx("label",{className:"field-label",children:P.mode==="invoice"?"Invoice Title *":"Quotation Title *"}),e.jsx("input",{required:!0,className:"input",placeholder:"e.g. Rafiul & Nusrat Wedding",value:p.title,onChange:t=>v(a=>({...a,title:t.target.value}))})]}),e.jsxs("div",{className:"field-group",children:[e.jsx("label",{className:"field-label",children:"Issue Date"}),e.jsx("input",{type:"date",className:"input",value:p.issueDate,onChange:t=>v(a=>({...a,issueDate:t.target.value}))})]}),e.jsxs("div",{className:"field-group",children:[e.jsx("label",{className:"field-label",children:P.mode==="invoice"?"Payment Due Date":"Valid Until"}),e.jsx("input",{type:"date",className:"input",value:P.mode==="invoice"?p.dueDate:p.validUntil,onChange:t=>v(a=>P.mode==="invoice"?{...a,dueDate:t.target.value}:{...a,validUntil:t.target.value})})]})]}),e.jsxs("div",{style:{padding:12,borderRadius:10,background:"#f8fafc",border:"1px solid #e2e8f0",display:"flex",flexDirection:"column",gap:10},children:[e.jsx("div",{style:{fontSize:12,fontWeight:700,color:"#0f172a"},children:"Client & Contact Details (Shown on A4 PDF)"}),e.jsxs("div",{className:"crm-grid-2",children:[e.jsxs("div",{className:"field-group",children:[e.jsx("label",{className:"field-label",children:"Primary Client Name *"}),e.jsx("input",{required:!0,className:"input",placeholder:"e.g. Tanjida Toma",value:p.clientName,onChange:t=>v(a=>({...a,clientName:t.target.value}))})]}),e.jsxs("div",{className:"field-group",children:[e.jsx("label",{className:"field-label",children:"Primary Client Phone (WhatsApp)"}),e.jsx("input",{className:"input",placeholder:"01XXXXXXXXX",value:p.clientPhone,onChange:t=>v(a=>({...a,clientPhone:t.target.value}))})]}),e.jsxs("div",{className:"field-group",children:[e.jsx("label",{className:"field-label",children:"Groom's Name"}),e.jsx("input",{className:"input",placeholder:"Groom's full name",value:p.groomName,onChange:t=>v(a=>({...a,groomName:t.target.value}))})]}),e.jsxs("div",{className:"field-group",children:[e.jsx("label",{className:"field-label",children:"Groom's Phone"}),e.jsx("input",{className:"input",placeholder:"01XXXXXXXXX",value:p.groomPhone,onChange:t=>v(a=>({...a,groomPhone:t.target.value}))})]}),e.jsxs("div",{className:"field-group",children:[e.jsx("label",{className:"field-label",children:"Bride's Name"}),e.jsx("input",{className:"input",placeholder:"Bride's full name",value:p.brideName,onChange:t=>v(a=>({...a,brideName:t.target.value}))})]}),e.jsxs("div",{className:"field-group",children:[e.jsx("label",{className:"field-label",children:"Bride's Phone"}),e.jsx("input",{className:"input",placeholder:"01XXXXXXXXX",value:p.bridePhone,onChange:t=>v(a=>({...a,bridePhone:t.target.value}))})]}),e.jsxs("div",{className:"field-group",children:[e.jsx("label",{className:"field-label",children:"Alternative Contact Relation"}),e.jsxs("select",{className:"select",value:p.altContactRelation,onChange:t=>v(a=>({...a,altContactRelation:t.target.value})),children:[e.jsx("option",{value:"",children:"Select relation..."}),ka.map(t=>e.jsx("option",{value:t,children:t},t))]})]}),e.jsxs("div",{className:"field-group",children:[e.jsx("label",{className:"field-label",children:"Alternative Contact Number"}),e.jsx("input",{className:"input",placeholder:"01XXXXXXXXX",value:p.altContactPhone,onChange:t=>v(a=>({...a,altContactPhone:t.target.value}))})]})]})]}),e.jsxs("div",{className:"field-group",children:[e.jsx("label",{className:"field-label",children:"Package Reference (Optional)"}),e.jsx("input",{className:"input",placeholder:"e.g. SL-PKG-06 · SL-PKG-07",value:p.packageRefs,onChange:t=>v(a=>({...a,packageRefs:t.target.value}))})]}),e.jsxs("div",{style:{display:"flex",flexDirection:"column",gap:10},children:[e.jsxs("div",{style:{display:"flex",justifyContent:"space-between",alignItems:"center"},children:[e.jsxs("label",{className:"field-label",children:["Events & Coverage Team (",p.events.length,")"]}),e.jsxs("button",{type:"button",className:"btn btn-outline btn-sm",onClick:Ot,children:[e.jsx(Oe,{size:13})," Add Another Event"]})]}),p.events.map((t,a)=>e.jsxs("div",{style:{padding:12,borderRadius:10,border:"1px solid #cbd5e1",background:"#ffffff",display:"flex",flexDirection:"column",gap:10},children:[e.jsxs("div",{style:{display:"flex",justifyContent:"space-between",alignItems:"center"},children:[e.jsxs("strong",{style:{fontSize:13,color:"#0f172a"},children:["Event ",a+1," · ",t.eventType]}),p.events.length>1&&e.jsx("button",{type:"button",className:"btn btn-ghost btn-sm",onClick:()=>Qt(t.id),children:e.jsx(De,{size:13})})]}),e.jsxs("div",{className:"crm-grid-2",children:[e.jsxs("div",{className:"field-group",children:[e.jsx("label",{className:"field-label",children:"Event Type"}),e.jsx("select",{className:"select",value:t.eventType,onChange:s=>V(t.id,{eventType:s.target.value}),children:Ca.map(s=>e.jsx("option",{value:s,children:s},s))})]}),e.jsxs("div",{className:"field-group",children:[e.jsx("label",{className:"field-label",children:"Date *"}),e.jsx("input",{required:!0,type:"date",className:"input",value:t.date,onChange:s=>V(t.id,{date:s.target.value})})]})]}),e.jsxs("div",{style:{display:"flex",gap:6,alignItems:"center",flexWrap:"wrap"},children:[e.jsx("span",{style:{fontSize:11.5,fontWeight:600,color:"#475569"},children:"Coverage:"}),$a.map(s=>e.jsxs("button",{type:"button",className:`btn btn-sm ${Number(t.coverageHours)===s?"btn-primary":"btn-outline"}`,style:{padding:"3px 9px",fontSize:11.5},onClick:()=>V(t.id,{coverageHours:s}),children:[s,"h"]},s))]}),e.jsxs("div",{className:"crm-grid-event-time",children:[e.jsxs("div",{className:"field-group",children:[e.jsx("label",{className:"field-label",children:"Start Time"}),e.jsx("input",{type:"time",className:"input",value:t.startTime,onChange:s=>V(t.id,{startTime:s.target.value})})]}),e.jsxs("div",{className:"field-group",children:[e.jsx("label",{className:"field-label",children:"End Time"}),e.jsx("input",{type:"time",className:"input",value:t.endTime,onChange:s=>V(t.id,{endTime:s.target.value})})]}),e.jsxs("div",{className:"field-group",children:[e.jsx("label",{className:"field-label",children:"Photo"}),e.jsx("input",{type:"number",min:"0",className:"input",value:t.photographers,onChange:s=>V(t.id,{photographers:Number(s.target.value)||0})})]}),e.jsxs("div",{className:"field-group",children:[e.jsx("label",{className:"field-label",children:"Cine"}),e.jsx("input",{type:"number",min:"0",className:"input",value:t.cinematographers,onChange:s=>V(t.id,{cinematographers:Number(s.target.value)||0})})]}),e.jsxs("label",{style:{display:"inline-flex",alignItems:"center",gap:5,fontSize:12.5,fontWeight:600,paddingBottom:9,cursor:"pointer"},children:[e.jsx("input",{type:"checkbox",checked:!!t.drone,onChange:s=>V(t.id,{drone:s.target.checked})}),"Drone"]})]}),e.jsxs("div",{className:"crm-grid-venue",children:[e.jsxs("div",{className:"field-group",children:[e.jsx("label",{className:"field-label",children:"Venue (Auto-Suggest)"}),e.jsx(oa,{venues:l,value:t.venue,venueId:t.venueId,onChange:({location:s,venueId:i})=>V(t.id,{venue:s,venueId:i}),onAddCustomVenue:ye,placeholder:"Type venue name (e.g. Silver, BAU, Town Hall...)"})]}),e.jsxs("div",{className:"field-group",children:[e.jsx("label",{className:"field-label",children:"City"}),e.jsx("input",{className:"input",value:t.city,onChange:s=>V(t.id,{city:s.target.value})})]})]}),e.jsxs("div",{className:"field-group",children:[e.jsx("label",{className:"field-label",children:"Event Note (Optional — Bangla / English)"}),e.jsx("input",{className:"input",placeholder:"e.g. দিনে আউটডোর শুট হবে। আর সন্ধ্যায় মেইন শুট।",value:t.eventNote,onChange:s=>V(t.id,{eventNote:s.target.value})})]})]},t.id))]}),e.jsxs("div",{style:{display:"flex",flexDirection:"column",gap:8},children:[e.jsxs("label",{style:{display:"inline-flex",alignItems:"center",gap:6,fontSize:12.5,fontWeight:600},children:[e.jsx("input",{type:"checkbox",checked:!!p.showExtraHourNote,onChange:t=>v(a=>({...a,showExtraHourNote:t.target.checked}))}),"Show extra-hour coverage note on PDF"]}),p.showExtraHourNote&&e.jsx("input",{className:"input",value:p.extraHourNote,onChange:t=>v(a=>({...a,extraHourNote:t.target.value}))})]}),e.jsxs("div",{className:"field-group",children:[e.jsx("label",{className:"field-label",children:"Package / Service / Deliverables"}),e.jsx("textarea",{className:"textarea",style:{minHeight:90},value:p.deliverables,onChange:t=>v(a=>({...a,deliverables:t.target.value}))})]}),e.jsxs("div",{style:{padding:12,borderRadius:10,background:"#f8fafc",border:"1px solid #e2e8f0",display:"flex",flexDirection:"column",gap:8},children:[e.jsx("label",{className:"field-label",children:"Add-ons (Photobook, Prints, Drone, Pendrive...)"}),(p.addons||[]).map(t=>e.jsxs("div",{style:{display:"flex",justifyContent:"space-between",alignItems:"center",padding:"6px 10px",background:"#ffffff",border:"1px solid #e2e8f0",borderRadius:7,fontSize:12.5},children:[e.jsxs("span",{children:[e.jsx("strong",{children:t.title})," ·"," ",Number(t.price)>0?c(t.price):"Text only"]}),e.jsx("button",{type:"button",className:"btn btn-ghost btn-sm",onClick:()=>v(a=>({...a,addons:a.addons.filter(s=>s.id!==t.id)})),children:e.jsx(fe,{size:13})})]},t.id)),e.jsxs("div",{className:"crm-grid-addon",children:[e.jsx("input",{className:"input",placeholder:"Add-on title (e.g. Premium Photobook)",value:ze,onChange:t=>Ue(t.target.value)}),e.jsx("input",{type:"number",min:"0",className:"input",placeholder:"Price (BDT)",value:et,onChange:t=>tt(t.target.value)}),e.jsx("button",{type:"button",className:"btn btn-outline btn-sm",onClick:Xt,children:"+ Add"})]})]}),e.jsxs("div",{className:"crm-grid-pricing",children:[e.jsxs("div",{className:"field-group",children:[e.jsx("label",{className:"field-label",children:"Base Package (BDT) *"}),e.jsx("input",{required:!0,type:"number",min:"0",className:"input",value:p.basePrice,onChange:t=>v(a=>({...a,basePrice:t.target.value}))})]}),e.jsxs("div",{className:"field-group",children:[e.jsx("label",{className:"field-label",children:"Travel / Outstation"}),e.jsx("input",{type:"number",min:"0",className:"input",value:p.travelFee,onChange:t=>v(a=>({...a,travelFee:t.target.value}))})]}),e.jsxs("div",{className:"field-group",children:[e.jsx("label",{className:"field-label",children:"Discount (BDT)"}),e.jsx("input",{type:"number",min:"0",className:"input",value:p.discount,onChange:t=>v(a=>({...a,discount:t.target.value}))})]}),e.jsxs("div",{className:"field-group",children:[e.jsx("label",{className:"field-label",children:"Required Advance"}),e.jsx("input",{type:"number",min:"0",className:"input",value:p.requiredAdvance,onChange:t=>v(a=>({...a,requiredAdvance:t.target.value}))})]})]}),e.jsxs("div",{className:"field-group",children:[e.jsx("label",{className:"field-label",children:"Notes & Policy (Printed on A4 PDF)"}),e.jsx("textarea",{className:"textarea",style:{minHeight:62},value:p.notesPolicy,onChange:t=>v(a=>({...a,notesPolicy:t.target.value}))})]}),e.jsxs("label",{style:{display:"inline-flex",alignItems:"center",gap:6,fontSize:12.5,fontWeight:600},children:[e.jsx("input",{type:"checkbox",checked:!!p.includeTermsPage,onChange:t=>v(a=>({...a,includeTermsPage:t.target.checked}))}),"Include dedicated Terms & Conditions Page 2 on A4 PDF"]}),p.includeTermsPage&&e.jsx("textarea",{className:"textarea",style:{minHeight:80},value:p.termsAgreement,onChange:t=>v(a=>({...a,termsAgreement:t.target.value}))})]}),e.jsxs("div",{className:"modal-foot",style:{justifyContent:"space-between",alignItems:"center"},children:[e.jsxs("div",{style:{fontSize:15,fontWeight:800,color:"#0f172a"},children:["Total ",c(_t.total)]}),e.jsxs("div",{style:{display:"flex",gap:8},children:[e.jsx("button",{type:"button",className:"btn btn-outline",onClick:()=>q(null),children:"Cancel"}),e.jsxs("button",{type:"submit",className:"btn btn-primary",children:[e.jsx(Se,{size:14}),P.editingId?"Save Changes":P.mode==="invoice"?"Create Invoice":"Create Quotation"]})]})]})]})]})}),ne&&e.jsx("div",{className:"modal-backdrop",onClick:()=>he(null),children:e.jsxs("div",{className:"modal-panel",style:{maxWidth:460},onClick:t=>t.stopPropagation(),children:[e.jsxs("div",{className:"modal-head",children:[e.jsxs("div",{children:[e.jsx("h3",{style:{margin:0,fontSize:16},children:"Convert Quotation to Invoice & Booking"}),e.jsxs("div",{style:{fontSize:12,color:"#64748b"},children:[ne.code," · ",ne.clientName," (",c(I(ne).total),")"]})]}),e.jsx("button",{className:"btn btn-ghost btn-sm",onClick:()=>he(null),children:e.jsx(fe,{size:16})})]}),e.jsxs("form",{onSubmit:Kt,children:[e.jsxs("div",{className:"modal-body",children:[e.jsxs("div",{className:"field-group",children:[e.jsx("label",{className:"field-label",children:"Booking Advance Received Now (BDT, Optional)"}),e.jsx("input",{type:"number",min:"0",className:"input",placeholder:"0 if confirming without advance",value:at,onChange:t=>Ie(t.target.value)})]}),e.jsxs("div",{className:"field-group",children:[e.jsx("label",{className:"field-label",children:"Payment Method"}),e.jsxs("select",{className:"select",value:nt,onChange:t=>Vt(t.target.value),children:[e.jsx("option",{value:"bKash",children:"bKash"}),e.jsx("option",{value:"Nagad",children:"Nagad"}),e.jsx("option",{value:"Bank Transfer",children:"Bank Transfer"}),e.jsx("option",{value:"Cash",children:"Cash"})]})]})]}),e.jsxs("div",{className:"modal-foot",children:[e.jsx("button",{type:"button",className:"btn btn-outline",onClick:()=>he(null),children:"Cancel"}),e.jsxs("button",{type:"submit",className:"btn btn-primary",children:[e.jsx(wt,{size:14})," Confirm Booking & Generate Invoice"]})]})]})]})}),se&&e.jsx("div",{className:"modal-backdrop",onClick:()=>ue(null),children:e.jsxs("div",{className:"modal-panel",style:{maxWidth:450},onClick:t=>t.stopPropagation(),children:[e.jsxs("div",{className:"modal-head",children:[e.jsxs("div",{children:[e.jsx("h3",{style:{margin:0,fontSize:16},children:"Record Client Payment"}),e.jsxs("div",{style:{fontSize:12,color:"#64748b"},children:[se.code," · ",se.clientName," · Due:"," ",e.jsx("strong",{children:c(I(se).balanceDue)})]})]}),e.jsx("button",{className:"btn btn-ghost btn-sm",onClick:()=>ue(null),children:e.jsx(fe,{size:16})})]}),e.jsxs("form",{onSubmit:Gt,children:[e.jsxs("div",{className:"modal-body",children:[e.jsxs("div",{style:{display:"grid",gridTemplateColumns:"1fr 1fr",gap:10},children:[e.jsxs("div",{className:"field-group",children:[e.jsx("label",{className:"field-label",children:"Amount Received (BDT) *"}),e.jsx("input",{required:!0,type:"number",min:"1",className:"input",value:Be,onChange:t=>Me(t.target.value)})]}),e.jsxs("div",{className:"field-group",children:[e.jsx("label",{className:"field-label",children:"Payment Date *"}),e.jsx("input",{required:!0,type:"date",className:"input",value:st,onChange:t=>it(t.target.value)})]})]}),e.jsxs("div",{className:"field-group",children:[e.jsx("label",{className:"field-label",children:"Method"}),e.jsxs("select",{className:"select",value:lt,onChange:t=>ot(t.target.value),children:[e.jsx("option",{value:"bKash",children:"bKash"}),e.jsx("option",{value:"Nagad",children:"Nagad"}),e.jsx("option",{value:"Bank Transfer",children:"Bank Transfer"}),e.jsx("option",{value:"Cash",children:"Cash"})]})]}),e.jsxs("div",{className:"field-group",children:[e.jsx("label",{className:"field-label",children:"Reference / Note (Optional)"}),e.jsx("input",{className:"input",placeholder:"e.g. Partial payment / Final settlement",value:dt,onChange:t=>We(t.target.value)})]})]}),e.jsxs("div",{className:"modal-foot",children:[e.jsx("button",{type:"button",className:"btn btn-outline",onClick:()=>ue(null),children:"Cancel"}),e.jsxs("button",{type:"submit",className:"btn btn-success",children:[e.jsx(Se,{size:14})," Save Payment & Update Invoice"]})]})]})]})}),A&&e.jsx("div",{className:"modal-backdrop",onClick:()=>Pe(null),children:e.jsxs("div",{className:"modal-panel",style:{maxWidth:620},onClick:t=>t.stopPropagation(),children:[e.jsxs("div",{className:"modal-head",children:[e.jsxs("div",{children:[e.jsxs("h3",{style:{margin:0,fontSize:16},children:["Assign Free MWPA Crew — ",A.event.eventType]}),e.jsxs("div",{style:{fontSize:12,color:"#64748b",marginTop:2},children:[ie(A.event.date)," ·"," ",A.event.venue||A.event.city||"Mymensingh"," ·"," ",A.invoice.title]})]}),e.jsx("button",{className:"btn btn-ghost btn-sm",onClick:()=>Pe(null),children:e.jsx(fe,{size:16})})]}),e.jsxs("div",{className:"modal-body",children:[e.jsxs("div",{style:{display:"flex",gap:6,flexWrap:"wrap"},children:[e.jsx("button",{type:"button",className:`btn btn-sm ${K==="all"?"btn-primary":"btn-outline"}`,onClick:()=>Re("all"),children:"All Free Crew"}),da.map(t=>e.jsx("button",{type:"button",className:`btn btn-sm ${K===t.label?"btn-primary":"btn-outline"}`,onClick:()=>Re(t.label),children:t.label},t.key))]}),e.jsxs("div",{style:{display:"grid",gridTemplateColumns:"1fr 1fr 1fr",gap:10},children:[e.jsxs("div",{className:"field-group",children:[e.jsx("label",{className:"field-label",children:"Crew Fee (BDT)"}),e.jsx("input",{type:"number",min:"0",className:"input",value:rt,onChange:t=>ct(t.target.value)})]}),e.jsxs("div",{className:"field-group",children:[e.jsx("label",{className:"field-label",children:"Assignment Type"}),e.jsxs("select",{className:"select",value:Fe,onChange:t=>pt(t.target.value),children:[e.jsx("option",{value:"confirmed",children:"Confirmed Booking"}),e.jsx("option",{value:"hold",children:"Tentative Hold"})]})]}),e.jsxs("div",{className:"field-group",children:[e.jsx("label",{className:"field-label",children:"Share Number"}),e.jsxs("select",{className:"select",value:Ve,onChange:t=>mt(t.target.value),children:[e.jsx("option",{value:"company",children:"Company # (Always)"}),e.jsx("option",{value:"client",children:"Client # (24h Before)"})]})]})]}),e.jsx("div",{style:{display:"flex",flexDirection:"column",gap:8,maxHeight:320,overflowY:"auto"},children:yt.length===0?e.jsxs("div",{style:{padding:20,textAlign:"center",color:"#64748b",fontSize:13},children:["No free MWPA crew match this role on ",ie(A.event.date),"."]}):yt.map(t=>e.jsxs("div",{style:{padding:"10px 12px",borderRadius:9,border:"1px solid #e2e8f0",background:"#f8fafc",display:"flex",justifyContent:"space-between",alignItems:"center",gap:10,flexWrap:"wrap"},children:[e.jsxs("div",{children:[e.jsxs("div",{style:{fontWeight:700,fontSize:13.5,color:"#0f172a"},children:[t.name," ",e.jsxs("span",{style:{fontWeight:500,fontSize:12,color:"#475569"},children:["· ",kt(t.roles).join(" · ")]})]}),e.jsx("div",{style:{fontSize:11.5,color:"#64748b",marginTop:2},children:t.gear||"Verified MWPA Crew"})]}),e.jsxs("div",{style:{display:"flex",gap:6},children:[e.jsxs("a",{href:oe(t.phone,_e(A.invoice,A.event)),target:"_blank",rel:"noreferrer",className:"btn btn-outline btn-sm",children:[e.jsx(le,{size:12})," WhatsApp"]}),e.jsxs("button",{type:"button",className:"btn btn-primary btn-sm",onClick:()=>ea(t),children:[e.jsx(Tt,{size:12})," Send ",Fe==="hold"?"Hold":"Booking"]})]})]},t.id))})]}),e.jsx("div",{className:"modal-foot",children:e.jsx("button",{className:"btn btn-outline",onClick:()=>Pe(null),children:"Close"})})]})})]})}export{Ea as default};
