

import { useState, useCallback, useEffect } from "react";
type Lead = {
  id: number;
  name: string;
  company: string;
  score: number;
  stage: string;
  source: string;
  assignedTo: string;
  lastActivity: string;
};
type Deal = {
  id: number;
  name: string;
  company: string;
  value: number;
  prob: number;
  stage: string;
  close: string;
  rep: string;
  complexity: string;
  days: number;
};
const S = () => (
  <style>{`
    @import url('https://fonts.googleapis.com/css2?family=Bebas+Neue&family=Outfit:wght@300;400;500;600;700&family=JetBrains+Mono:wght@400;500;600&display=swap');
    *,*::before,*::after{box-sizing:border-box;margin:0;padding:0}
    :root{
      --ink:#06080F;--surf:#0D1117;--card:#131920;--lift:#1A2332;--rim:#1F2D3F;--dim:#253447;
      --muted:#4A6580;--soft:#7A94AE;--body:#B8CDD8;--head:#E8F0F5;
      --cy:#00D4C8;--cy2:rgba(0,212,200,.13);--cy3:rgba(0,212,200,.06);
      --am:#F5A623;--am2:rgba(245,166,35,.13);
      --rd:#FF3E6C;--rd2:rgba(255,62,108,.13);
      --gn:#00C97A;--gn2:rgba(0,201,122,.13);
      --bl:#3B82F6;--bl2:rgba(59,130,246,.13);
      --vl:#8B5CF6;--vl2:rgba(139,92,246,.13);
      --fh:'Bebas Neue',sans-serif;--fb:'Outfit',sans-serif;--fm:'JetBrains Mono',monospace;
    }
    body{font-family:var(--fb);background:var(--ink);color:var(--body);font-size:14px;height:100%;overflow:hidden}
    ::-webkit-scrollbar{width:3px;height:3px}
    ::-webkit-scrollbar-thumb{background:var(--dim);border-radius:2px}
    ::-webkit-scrollbar-track{background:transparent}
    button{cursor:pointer;font-family:var(--fb)}
    input,select,textarea{font-family:var(--fb)}

    /* ── Layout ── */
    .shell{display:flex;height:100vh;overflow:hidden}
    .sbar{width:208px;flex-shrink:0;background:var(--surf);border-right:1px solid var(--rim);display:flex;flex-direction:column;position:relative}
    .sbar::after{content:'';position:absolute;top:0;left:0;right:0;height:1px;background:linear-gradient(90deg,transparent,var(--cy),transparent);opacity:.5}
    .sbar-logo{padding:16px 18px 12px;border-bottom:1px solid var(--rim)}
    .logo-name{font-family:var(--fh);font-size:22px;letter-spacing:2px;color:var(--head)}
    .logo-tag{font-family:var(--fm);font-size:8px;color:var(--cy);letter-spacing:2px;text-transform:uppercase;margin-top:2px}
    .sbar-scroll{flex:1;overflow-y:auto;padding-bottom:8px}
    .sbar-grp{padding:12px 18px 4px;font-family:var(--fm);font-size:8px;letter-spacing:1.8px;text-transform:uppercase;color:var(--muted)}
    .nav{display:flex;align-items:center;gap:8px;padding:8px 18px;font-size:13px;font-weight:500;color:var(--soft);border-left:2px solid transparent;cursor:pointer;transition:all .15s;user-select:none}
    .nav:hover{color:var(--head);background:var(--card)}
    .nav.on{color:var(--cy);background:var(--cy3);border-left-color:var(--cy)}
    .nav-ic{font-size:13px;width:15px;text-align:center;flex-shrink:0}
    .nbadge{margin-left:auto;background:var(--rd);color:#fff;font-size:8.5px;font-family:var(--fm);padding:1px 5px;border-radius:8px}
    .sbar-foot{padding:10px 18px;border-top:1px solid var(--rim)}
    .upill{display:flex;align-items:center;gap:8px}
    .uav{width:28px;height:28px;border-radius:50%;background:linear-gradient(135deg,var(--cy),var(--bl));display:flex;align-items:center;justify-content:center;font-size:10px;font-weight:700;color:#000;flex-shrink:0}
    .uname{font-size:12.5px;font-weight:600;color:var(--head)}
    .urole{font-size:10px;color:var(--muted)}

    /* ── Topbar ── */
    .main{flex:1;display:flex;flex-direction:column;overflow:hidden;min-width:0}
    .tbar{height:48px;border-bottom:1px solid var(--rim);display:flex;align-items:center;padding:0 20px;gap:10px;background:var(--surf);flex-shrink:0}
    .tbar-title{font-family:var(--fh);font-size:19px;letter-spacing:1px;color:var(--head)}
    .tbar-bc{font-family:var(--fm);font-size:9.5px;color:var(--muted)}
    .tbar-r{margin-left:auto;display:flex;align-items:center;gap:8px}
    .live-dot{width:6px;height:6px;border-radius:50%;background:var(--gn);box-shadow:0 0 6px var(--gn);animation:pulse 2s infinite}
    @keyframes pulse{0%,100%{opacity:1}50%{opacity:.4}}
    .live-txt{font-family:var(--fm);font-size:9.5px;color:var(--soft)}
    .content{flex:1;overflow-y:auto;padding:18px 20px}

    /* ── Cards ── */
    .card{background:var(--card);border:1px solid var(--rim);border-radius:12px;padding:15px}
    .card-hd{display:flex;align-items:center;justify-content:space-between;margin-bottom:13px}
    .card-title{font-family:var(--fm);font-size:9.5px;font-weight:600;letter-spacing:1px;text-transform:uppercase;color:var(--muted)}

    /* ── Stat grid ── */
    .sgrid{display:grid;grid-template-columns:repeat(4,1fr);gap:11px;margin-bottom:16px}
    .scard{background:var(--card);border:1px solid var(--rim);border-radius:12px;padding:13px 15px;position:relative;overflow:hidden;transition:border-color .2s}
    .scard:hover{border-color:var(--dim)}
    .scard-bar{position:absolute;top:0;left:0;right:0;height:2px}
    .scard-lbl{font-family:var(--fm);font-size:9px;letter-spacing:1px;text-transform:uppercase;color:var(--muted);margin-bottom:5px}
    .scard-val{font-family:var(--fh);font-size:28px;letter-spacing:1px;color:var(--head);line-height:1;margin-bottom:3px}
    .scard-sub{font-size:11px;color:var(--soft)}

    /* ── Table ── */
    .tbl{width:100%;border-collapse:collapse}
    .tbl th{text-align:left;padding:7px 9px;font-family:var(--fm);font-size:8.5px;font-weight:600;text-transform:uppercase;letter-spacing:.8px;color:var(--muted);border-bottom:1px solid var(--rim)}
    .tbl td{padding:9px;font-size:12.5px;border-bottom:1px solid var(--rim);vertical-align:middle}
    .tbl tr:last-child td{border-bottom:none}
    .tbl tr:hover td{background:var(--lift)}
    .tbl tr{cursor:pointer;transition:background .1s}

    /* ── Badges ── */
    .badge{display:inline-block;font-size:9.5px;font-weight:600;font-family:var(--fm);padding:2px 6px;border-radius:4px;text-transform:uppercase;letter-spacing:.3px;white-space:nowrap}
    .bc{background:var(--cy2);color:var(--cy)}
    .ba{background:var(--am2);color:var(--am)}
    .br{background:var(--rd2);color:var(--rd)}
    .bg{background:var(--gn2);color:var(--gn)}
    .bb{background:var(--bl2);color:var(--bl)}
    .bv{background:var(--vl2);color:var(--vl)}
    .bm{background:var(--lift);color:var(--soft)}

    /* ── Score ── */
    .score{display:inline-flex;align-items:center;gap:4px;font-family:var(--fm);font-size:11.5px;font-weight:500;padding:2px 7px;border-radius:5px}
    .sh{background:var(--gn2);color:var(--gn)}
    .sw{background:var(--am2);color:var(--am)}
    .sc{background:var(--rd2);color:var(--rd)}

    /* ── Buttons ── */
    .btn{display:inline-flex;align-items:center;gap:5px;padding:6px 12px;border-radius:8px;font-size:12px;font-weight:600;border:none;transition:all .15s;white-space:nowrap}
    .btn-p{background:var(--cy);color:#000}
    .btn-p:hover{opacity:.85}
    .btn-g{background:transparent;color:var(--soft);border:1px solid var(--rim)}
    .btn-g:hover{border-color:var(--dim);color:var(--head)}
    .btn-s{padding:3px 8px;font-size:10.5px}

    /* ── Kanban ── */
    .kboard{display:flex;gap:11px;overflow-x:auto;padding-bottom:10px}
    .kcol{flex-shrink:0;width:220px}
    .kcol-hd{display:flex;align-items:center;justify-content:space-between;margin-bottom:8px}
    .kcol-title{font-family:var(--fm);font-size:9.5px;font-weight:700;text-transform:uppercase;letter-spacing:.8px;color:var(--soft)}
    .kcol-meta{font-family:var(--fm);font-size:9px;color:var(--muted)}
    .kcard{background:var(--card);border:1px solid var(--rim);border-radius:8px;padding:11px;margin-bottom:7px;cursor:pointer;transition:all .15s}
    .kcard:hover{border-color:var(--dim);transform:translateY(-1px)}
    .kcard.kr{border-left:3px solid var(--rd)}
    .kcard.kw{border-left:3px solid var(--am)}
    .kco{font-weight:600;font-size:12.5px;margin-bottom:3px;color:var(--head)}
    .kval{font-family:var(--fm);font-size:12.5px;color:var(--cy);margin-bottom:5px}
    .kmeta{font-size:10.5px;color:var(--soft);display:flex;justify-content:space-between;align-items:center}
    .cmplx{font-family:var(--fm);font-size:9.5px;font-weight:700;width:17px;height:17px;display:inline-flex;align-items:center;justify-content:center;border-radius:3px}
    .cl{background:var(--gn2);color:var(--gn)}
    .cm{background:var(--am2);color:var(--am)}
    .ch{background:var(--rd2);color:var(--rd)}
    .ce{background:var(--bl2);color:var(--bl)}

    /* ── AI Panel ── */
    .aipanel{position:fixed;top:0;right:0;bottom:0;width:440px;background:var(--surf);border-left:1px solid var(--rim);z-index:200;display:flex;flex-direction:column;transform:translateX(100%);transition:transform .3s cubic-bezier(.4,0,.2,1)}
    .aipanel.open{transform:none}
    .aip-hd{padding:14px 18px;border-bottom:1px solid var(--rim);display:flex;align-items:center;justify-content:space-between;flex-shrink:0}
    .aip-title{font-family:var(--fh);font-size:17px;letter-spacing:1px;color:var(--head);display:flex;align-items:center;gap:8px}
    .aip-body{flex:1;overflow-y:auto;padding:14px 18px}
    .ai-tag{font-family:var(--fm);font-size:7.5px;font-weight:700;letter-spacing:1.5px;color:var(--cy);background:var(--cy2);padding:2px 6px;border-radius:3px;text-transform:uppercase}
    .brief-sec{margin-bottom:12px;padding:12px;background:var(--card);border:1px solid var(--rim);border-radius:8px}
    .brief-lbl{font-family:var(--fm);font-size:8.5px;font-weight:600;letter-spacing:1.2px;text-transform:uppercase;color:var(--cy);margin-bottom:6px}
    .brief-body{font-size:12.5px;line-height:1.75;color:var(--soft)}
    .dots{display:flex;gap:4px;padding:6px 0}
    .dots span{width:5px;height:5px;border-radius:50%;background:var(--cy);animation:bk 1.2s infinite}
    .dots span:nth-child(2){animation-delay:.2s}
    .dots span:nth-child(3){animation-delay:.4s}
    @keyframes bk{0%,80%,100%{opacity:.2}40%{opacity:1}}

    /* ── Alert ── */
    .alrt{display:flex;gap:9px;padding:9px 10px;border-radius:8px;margin-bottom:7px;background:var(--card);border:1px solid var(--rim);transition:border-color .15s}
    .alrt:hover{border-color:var(--dim)}
    .a-ico{font-size:15px;flex-shrink:0;margin-top:1px}
    .a-title{font-size:12.5px;font-weight:500;color:var(--head);margin-bottom:2px}
    .a-sub{font-size:11px;color:var(--soft)}
    .a-time{font-size:9.5px;font-family:var(--fm);color:var(--muted);margin-top:2px}
    .a-acts{display:flex;gap:5px;margin-top:5px;flex-wrap:wrap}

    /* ── Timeline ── */
    .tl-item{display:flex;gap:9px;padding:8px 0;border-bottom:1px solid var(--rim)}
    .tl-item:last-child{border-bottom:none}
    .tl-dot{width:24px;height:24px;border-radius:50%;background:var(--lift);border:1px solid var(--dim);display:flex;align-items:center;justify-content:center;font-size:10px;flex-shrink:0}
    .tl-title{font-size:12.5px;font-weight:500;color:var(--body)}
    .tl-sub{font-size:11px;color:var(--muted);margin-top:1px}
    .tl-time{font-size:9.5px;font-family:var(--fm);color:var(--muted)}

    /* ── Health ring ── */
    .hring{position:relative;width:34px;height:34px;flex-shrink:0}
    .hring svg{transform:rotate(-90deg)}
    .hring-lbl{position:absolute;inset:0;display:flex;align-items:center;justify-content:center;font-family:var(--fm);font-size:9px;font-weight:600}

    /* ── Misc ── */
    .pbar{background:var(--ink);border-radius:3px;height:4px;overflow:hidden;margin-top:3px}
    .pbar-fill{height:100%;border-radius:3px;transition:width .5s}
    .pri-item{display:flex;align-items:center;gap:9px;padding:8px 10px;border-radius:8px;background:var(--card);border:1px solid var(--rim);margin-bottom:6px;cursor:pointer;transition:all .15s}
    .pri-item:hover{border-color:var(--cy)}
    .pri-n{font-family:var(--fm);font-size:10.5px;color:var(--muted);width:15px;flex-shrink:0}
    .pri-lbl{flex:1;font-size:12.5px;font-weight:500;color:var(--body)}
    .chk-item{display:flex;align-items:flex-start;gap:8px;padding:7px 0;border-bottom:1px solid var(--rim);font-size:12.5px}
    .chk-item:last-child{border-bottom:none}
    .chk-box{width:14px;height:14px;border:1px solid var(--dim);border-radius:3px;flex-shrink:0;margin-top:2px;cursor:pointer;display:flex;align-items:center;justify-content:center;transition:all .15s}
    .chk-box.on{background:var(--cy);border-color:var(--cy)}
    .chk-txt{flex:1;color:var(--soft);line-height:1.4}
    .chk-txt.on{color:var(--muted);text-decoration:line-through}
    .fgrid{display:grid;grid-template-columns:1fr 1fr;gap:12px}
    .ffield{display:flex;flex-direction:column;gap:3px}
    .ffield.full{grid-column:1/-1}
    .flabel{font-family:var(--fm);font-size:9px;font-weight:600;text-transform:uppercase;letter-spacing:.5px;color:var(--muted)}
    .finput{background:var(--ink);border:1px solid var(--rim);border-radius:8px;padding:7px 10px;font-size:12.5px;color:var(--body);outline:none;transition:border-color .15s;width:100%}
    .finput:focus{border-color:var(--cy)}
    .finput::placeholder{color:var(--muted)}
    select.finput{cursor:pointer}
    textarea.finput{resize:vertical;min-height:70px}
    .overlay{position:fixed;inset:0;background:rgba(0,0,0,.75);z-index:300;display:flex;align-items:center;justify-content:center;backdrop-filter:blur(5px)}
    .modal{background:var(--surf);border:1px solid var(--dim);border-radius:12px;width:500px;max-height:80vh;overflow-y:auto}
    .modal-hd{padding:16px 20px 12px;border-bottom:1px solid var(--rim);display:flex;align-items:center;justify-content:space-between}
    .modal-title{font-family:var(--fh);font-size:19px;letter-spacing:1px;color:var(--head)}
    .modal-body{padding:16px 20px}
    .modal-ft{padding:11px 20px;border-top:1px solid var(--rim);display:flex;justify-content:flex-end;gap:8px}
    .vtog{display:flex;background:var(--card);border:1px solid var(--rim);border-radius:8px;overflow:hidden}
    .vtog-btn{padding:4px 11px;font-size:11px;font-weight:600;color:var(--muted);cursor:pointer;background:transparent;border:none;transition:all .15s}
    .vtog-btn.on{background:var(--cy2);color:var(--cy)}
    .ptabs{display:flex;border-bottom:1px solid var(--rim);padding:0 18px;flex-shrink:0}
    .ptab{padding:9px 13px;font-size:12px;font-weight:500;cursor:pointer;color:var(--muted);border-bottom:2px solid transparent;transition:all .15s;margin-bottom:-1px;user-select:none}
    .ptab.on{color:var(--cy);border-bottom-color:var(--cy)}
    .col2{display:grid;grid-template-columns:1fr 1fr;gap:14px}
    .col3{display:grid;grid-template-columns:repeat(3,1fr);gap:11px}
    .sh-title{font-family:var(--fh);font-size:22px;letter-spacing:1px;color:var(--head);margin-bottom:3px}
    .sh-sub{font-size:12.5px;color:var(--muted);margin-bottom:16px}
    .backdrop{position:fixed;inset:0;z-index:150;background:rgba(0,0,0,.45)}
    .toast{position:fixed;bottom:18px;right:18px;background:var(--card);border:1px solid var(--cy);border-radius:8px;padding:11px 15px;z-index:999;max-width:300px;animation:slideUp .3s ease}
    @keyframes slideUp{from{transform:translateY(16px);opacity:0}to{transform:translateY(0);opacity:1}}
    .toast-t{font-weight:600;color:var(--cy);font-size:12.5px;margin-bottom:2px}
    .toast-s{font-size:11.5px;color:var(--soft)}
    .sa-steps{display:flex;position:relative;padding:8px 0 20px}
    .sa-step{flex:1;text-align:center;position:relative}
    .sa-dot{width:20px;height:20px;border-radius:50%;margin:0 auto 5px;display:flex;align-items:center;justify-content:center;font-size:8.5px;font-weight:700;position:relative;z-index:1}
    .sa-lbl{font-size:8.5px;color:var(--muted);line-height:1.3;padding:0 2px}
    .sa-line{position:absolute;top:10px;left:50%;right:-50%;height:1px;z-index:0}
    .info-bar{font-size:11.5px;padding:7px 10px;border-radius:7px;margin-bottom:11px}
    .info-am{color:var(--am);background:var(--am2)}
    .info-bl{color:var(--bl);background:var(--bl2)}
    .info-gn{color:var(--gn);background:var(--gn2)}
  `}</style>
);

/* ─── DATA ────────────────────────────────────────────── */
const ACCOUNTS = [
  {id:1,name:"TechNova Solutions",industry:"IT Services",status:"Active Lead",health:82,owner:"Riya M.",region:"India",lastActivity:"2h ago",deals:2,website:"technova.io",techStack:["AWS","Jira","Slack"],revenue:"₹12Cr"},
  {id:2,name:"BluePeak Capital",industry:"Professional Svcs",status:"Prospect",health:54,owner:"Sam K.",region:"AU",lastActivity:"1d ago",deals:1,website:"bluepeak.com.au",techStack:["Azure","Salesforce"],revenue:"AUD 8M"},
  {id:3,name:"Orion Dynamics",industry:"SaaS",status:"Client",health:91,owner:"Riya M.",region:"US",lastActivity:"3h ago",deals:3,website:"oriondyn.com",techStack:["GCP","HubSpot","Docker"],revenue:"$4.5M"},
  {id:4,name:"Meridian Consulting",industry:"Professional Svcs",status:"Dormant",health:18,owner:"Dev P.",region:"NZ",lastActivity:"95d ago",deals:0,website:"meridian.co.nz",techStack:["On-prem"],revenue:"NZD 3M"},
  {id:5,name:"CloudShift Inc.",industry:"IT Services",status:"Active Lead",health:67,owner:"Sam K.",region:"US",lastActivity:"4h ago",deals:1,website:"cloudshift.io",techStack:["AWS","Terraform","K8s"],revenue:"$12M"},
];
const CONTACTS = [
  {id:1,name:"Aryan Shah",title:"CTO",account:"TechNova Solutions",role:"Decision Maker",email:"aryan@technova.io",lastContacted:"2h ago",commStyle:"Data-driven"},
  {id:2,name:"Priya Nair",title:"IT Manager",account:"TechNova Solutions",role:"Champion",email:"priya@technova.io",lastContacted:"1d ago",commStyle:"Relationship-first"},
  {id:3,name:"James Whitfield",title:"CFO",account:"BluePeak Capital",role:"Decision Maker",email:"james@bluepeak.com.au",lastContacted:"3d ago",commStyle:"Direct"},
  {id:4,name:"Sarah O'Brien",title:"Procurement",account:"BluePeak Capital",role:"Influencer",email:"sarah@bluepeak.com.au",lastContacted:"5d ago",commStyle:"Relationship-first"},
  {id:5,name:"Mike Torres",title:"VP Engineering",account:"Orion Dynamics",role:"Champion",email:"mike@oriondyn.com",lastContacted:"3h ago",commStyle:"Data-driven"},
  {id:6,name:"Dana Kwon",title:"CEO",account:"CloudShift Inc.",role:"Decision Maker",email:"dana@cloudshift.io",lastContacted:"4h ago",commStyle:"Direct"},
];
const LEADS = [
  {id:1,name:"Rohan Mehta",company:"InfraStack Labs",stage:"Engaged",score:84,source:"Referral",assignedTo:"Riya M.",lastActivity:"2h ago",industry:"IT Services"},
  {id:2,name:"Lisa Chan",company:"Apex Digital",stage:"New",score:71,source:"Smart Prospect",assignedTo:"Sam K.",lastActivity:"1d ago",industry:"SaaS"},
  {id:3,name:"Tariq Hasan",company:"BrightPath Advisory",stage:"Contacted",score:38,source:"Import",assignedTo:"Dev P.",lastActivity:"8d ago",industry:"Professional Svcs"},
  {id:4,name:"Emma Johansson",company:"Quantum Retail",stage:"Qualified",score:91,source:"Referral",assignedTo:"Riya M.",lastActivity:"30m ago",industry:"Retail"},
  {id:5,name:"Carlos Vega",company:"DataBridge Systems",stage:"Nurture",score:29,source:"Campaign",assignedTo:"Sam K.",lastActivity:"15d ago",industry:"IT Services"},
  {id:6,name:"Nina Patel",company:"EverSync Cloud",stage:"Engaged",score:78,source:"Smart Prospect",assignedTo:"Dev P.",lastActivity:"1h ago",industry:"SaaS"},
];
const OPPS = [
  {id:1,name:"TechNova — Cloud Migration",company:"TechNova Solutions",value:4800000,stage:"Proposal",close:"Mar 28",prob:45,days:5,rep:"Riya M.",complexity:"H"},
  {id:2,name:"BluePeak — Managed Services",company:"BluePeak Capital",value:1200000,stage:"Discovery",close:"Apr 15",prob:20,days:3,rep:"Sam K.",complexity:"M"},
  {id:3,name:"Orion — DevOps Transform",company:"Orion Dynamics",value:7500000,stage:"Negotiation",close:"Mar 20",prob:70,days:18,rep:"Riya M.",complexity:"E"},
  {id:4,name:"CloudShift — Security Audit",company:"CloudShift Inc.",value:950000,stage:"Contract Sent",close:"Mar 14",prob:90,days:7,rep:"Sam K.",complexity:"L"},
  {id:5,name:"Quantum — Data Platform",company:"Quantum Retail",value:3200000,stage:"Discovery",close:"May 1",prob:20,days:2,rep:"Dev P.",complexity:"H"},
  {id:6,name:"EverSync — AI Integration",company:"EverSync Cloud",value:2100000,stage:"Proposal",close:"Apr 5",prob:45,days:22,rep:"Dev P.",complexity:"H"},
];
const SIGNALS = [
  {id:1,icon:"🚀",title:"Hiring Surge — TechNova Solutions",sub:"8 new IT roles posted this week. Expansion opportunity detected.",time:"2h ago",account:"TechNova Solutions"},
  {id:2,icon:"💰",title:"Funding Event — EverSync Cloud",sub:"Series B: $24M raised. High-intent window is open now.",time:"4h ago",account:"EverSync Cloud"},
  {id:3,icon:"👤",title:"Leadership Change — BluePeak Capital",sub:"New CTO joined 3 weeks ago. Re-engage while vendor evaluation is live.",time:"1d ago",account:"BluePeak Capital"},
  {id:4,icon:"⏰",title:"Dormant Account — Meridian Consulting",sub:"No activity in 95 days. Re-engagement sequence triggered.",time:"2d ago",account:"Meridian Consulting"},
  {id:5,icon:"⚠️",title:"Deal At Risk — EverSync AI Integration",sub:"No activity in 22 days. Deal Coach brief updated with recovery plan.",time:"3h ago",account:"EverSync Cloud"},
];
const CAMPAIGNS = [
  {id:1,name:"Q1 IT Services Outreach",segment:"IT Services · India",enrolled:45,sent:38,opened:22,clicked:8,replied:3,status:"Active"},
  {id:2,name:"Cloud Migration Series",segment:"SaaS · 51–200 employees",enrolled:28,sent:28,opened:9,clicked:2,replied:0,status:"Paused"},
  {id:3,name:"APAC MSP Campaign",segment:"IT Services · AU/NZ",enrolled:62,sent:55,opened:31,clicked:14,replied:6,status:"Active"},
];

const fv = ({ v }: { v: number }) =>  v>=1e6?`$${(v/1e6).toFixed(1)}M`:`$${(v/1e3).toFixed(0)}K`;
const STC = {Discovery:"bb",Proposal:"ba",Negotiation:"bv","Contract Sent":"bc","Closed Won":"bg"};
const RLC = {"Champion":"bg","Decision Maker":"bb","Influencer":"bv","Blocker":"br","End User":"bm"};

/* ─── SHARED ─────────────────────────────────────────── */
const Score = ({ v }: { v: number }) => {
  const c = v>=75?"sh":v>=40?"sw":"sc";
  const d = v>=75?"●":v>=40?"◑":"○";
  return <span className={`score ${c}`}>{d} {v}</span>;
};

const Ring = ({ v }: { v: number }) => {
  const r=13,c=2*Math.PI*r,f=(v/100)*c;
  const col=v>=75?"var(--gn)":v>=40?"var(--am)":"var(--rd)";
  return (
    <div className="hring">
      <svg width="34" height="34" viewBox="0 0 34 34">
        <circle cx="17" cy="17" r={r} fill="none" stroke="var(--rim)" strokeWidth="3"/>
        <circle cx="17" cy="17" r={r} fill="none" stroke={col} strokeWidth="3" strokeDasharray={`${f} ${c}`} strokeLinecap="round"/>
      </svg>
      <div className="hring-lbl" style={{color:col}}>{v}</div>
    </div>
  );
};

type ChkProps = {
  items: string[];
  checked: boolean[];
  onToggle: (index: number) => void;
  locked?: boolean;
};

const Chk: React.FC<ChkProps> = ({ items, checked, onToggle, locked }) => (
  <div>
    {items.map((item, i) => (
      <div key={i} className="chk-item">
        <div
          className={`chk-box ${checked[i] ? "on" : ""}`}
          onClick={() => !locked && onToggle(i)}
        >
          {checked[i] && (
            <span style={{ fontSize: 8, color: "#000", fontWeight: 900 }}>
              ✓
            </span>
          )}
        </div>

        <div className={`chk-txt ${checked[i] ? "on" : ""}`}>
          {item}
        </div>
      </div>
    ))}
  </div>
);
// @ts-expect-error props not typed yet
// @ts-nocheck
// @ts-check
async function callClaude(sys, usr) {
  try {
    const res = await fetch("https://api.anthropic.com/v1/messages",{
      method:"POST",
      headers:{"Content-Type":"application/json"},
      body:JSON.stringify({model:"claude-sonnet-4-20250514",max_tokens:1000,system:sys,messages:[{role:"user",content:usr}]})
    });
    const d = await res.json();
    // @ts-expect-error props not typed yet
// @ts-nocheck
// @ts-check
    return d.content?.map(b=>b.text||"").join("")||"Error.";
  } catch { return "API error — check connection."; }
}

/* ─── VIEWS ──────────────────────────────────────────── */
type DashboardProps = {
  onNav: (page: string) => void;
};
function Dashboard({ onNav }: DashboardProps) {
  const total=OPPS.reduce((s,o)=>s+o.value,0);
  const wtd=OPPS.reduce((s,o)=>s+o.value*o.prob/100,0);
  return (
    <div>
      <div className="sh-title">Good morning, Riya ☀️</div>
      <div className="sh-sub">Tuesday, March 10, 2026 · 5 agents active · 5 new signals overnight</div>
      <div className="sgrid">
        {[
          // @ts-expect-error props not typed yet
// @ts-nocheck
// @ts-check
          {l:"Total Pipeline",v:fv(total),s:"↑ 18% vs last month",c:"var(--cy)"},
          // @ts-expect-error props not typed yet
// @ts-nocheck
// @ts-check
          {l:"Weighted Forecast",v:fv(wtd),s:"Probability-adjusted",c:"var(--am)"},
          {l:"Deals At Risk",v:OPPS.filter(o=>o.days>=14).length,s:"Stalled 14+ days",c:"var(--rd)",red:true},
          {l:"Hot Leads",v:LEADS.filter(l=>l.score>=75).length,s:"Score 75+",c:"var(--gn)"},
        ].map((s,i)=>(
          <div key={i} className="scard">
            <div className="scard-bar" style={{background:s.c}}/>
            <div className="scard-lbl">{s.l}</div>
            <div className="scard-val" style={s.red?{color:"var(--rd)"}:{}}>{s.v}</div>
            <div className="scard-sub">{s.s}</div>
          </div>
        ))}
      </div>
      <div className="col2" style={{marginBottom:14}}>
        <div className="card">
          <div className="card-hd">
            <span className="card-title">🎯 Priorities Today</span>
            <span className="ai-tag">AI · 8:00 AM</span>
          </div>
          {[
            {l:"Call Emma Johansson — score 91 after pricing page visit",t:"Hot Lead"},
            {l:"CloudShift contract unsigned 7 days — follow up now",t:"Deal Risk"},
            {l:"Orion Dynamics — 18 days no activity, pipeline at risk",t:"Pipeline"},
            {l:"TechNova hiring surge — outreach window is open",t:"Signal"},
          ].map((p,i)=>(
            <div key={i} className="pri-item" onClick={()=>onNav("leads")}>
              <div className="pri-n">#{i+1}</div>
              <div className="pri-lbl">{p.l}</div>
              <span className="badge bc" style={{fontSize:8.5}}>{p.t}</span>
            </div>
          ))}
        </div>
        <div className="card">
          <div className="card-hd"><span className="card-title">🤖 Agent Feed</span><span className="badge bc">Live</span></div>
          {SIGNALS.slice(0,4).map(a=>(
            <div key={a.id} className="alrt" style={{cursor:"pointer"}} onClick={()=>onNav("intel")}>
              <div className="a-ico">{a.icon}</div>
              <div style={{flex:1}}><div className="a-title">{a.title}</div><div className="a-sub">{a.sub}</div><div className="a-time">{a.time}</div></div>
            </div>
          ))}
        </div>
      </div>
      <div className="col2">
        <div className="card">
          <div className="card-hd"><span className="card-title">📊 Pipeline by Stage</span></div>
          {["Discovery","Proposal","Negotiation","Contract Sent"].map(s=>{
            const sv=OPPS.filter(o=>o.stage===s).reduce((a,o)=>a+o.value,0);
            const pct=total>0?sv/total*100:0;
            const cols={Discovery:"var(--bl)",Proposal:"var(--am)",Negotiation:"var(--vl)","Contract Sent":"var(--cy)"};
            return (
              <div key={s} style={{marginBottom:10}}>
                <div style={{display:"flex",justifyContent:"space-between",fontSize:12,marginBottom:2}}>
                  <span style={{color:"var(--soft)"}}>{s}</span>
                  
                  <span style={{fontFamily:"var(--fm)",color:"var(--body)"}}>
                    
                    {
                      // @ts-expect-error props not typed yet
// @ts-nocheck
// @ts-check
                    fv(sv)}
                    </span>
                </div>
              
                <div className="pbar"><div className="pbar-fill" style={{width:`${pct}%`,background:
                // @ts-expect-error props not typed yet
// @ts-nocheck
// @ts-check
                cols[s]}}/></div>
              </div>
            );
          })}
        </div>
        <div className="card">
          <div className="card-hd"><span className="card-title">📅 Upcoming Tasks</span></div>
          {[
            {l:"Send revised proposal — Orion Dynamics",d:"Today",u:true},
            {l:"Discovery call prep — Emma Johansson",d:"Today",u:true},
            {l:"Follow-up email — Lisa Chan",d:"Tomorrow",u:false},
            {l:"BV checklist review — BluePeak",d:"Mar 12",u:false},
          ].map((t,i)=>(
            <div key={i} style={{display:"flex",alignItems:"center",gap:8,padding:"8px 0",borderBottom:"1px solid var(--rim)"}}>
              <div style={{width:6,height:6,borderRadius:"50%",background:t.u?"var(--rd)":"var(--dim)",flexShrink:0}}/>
              <div style={{flex:1,fontSize:12.5}}>{t.l}</div>
              <div style={{fontSize:9.5,fontFamily:"var(--fm)",color:t.u?"var(--am)":"var(--muted)"}}>{t.d}</div>
            </div>
          ))}
        </div>
      </div>
    </div>
  );
}
type Account = {
  id: number;
  name: string;
  website: string;
  industry: string;
  region: string;
  status: string;
  health: number;
  deals: number;
  owner: string;
  lastActivity: string;
  revenue: string;
  techStack: string[];
};
type AccountsViewProps = {
  onSelect: (account: Account) => void;
};
function AccountsView({ onSelect }: AccountsViewProps) {
  const [filter,setFilter]=useState("all");
  const rows=filter==="all"?ACCOUNTS:ACCOUNTS.filter(a=>a.status===filter);
  return (
    <div>
      <div style={{display:"flex",alignItems:"flex-start",justifyContent:"space-between",marginBottom:16}}>
        <div><div className="sh-title">Accounts</div><div className="sh-sub">{ACCOUNTS.length} companies · All regions</div></div>
        <div style={{display:"flex",gap:8}}>
          <select className="finput" style={{width:150}} value={filter} onChange={e=>setFilter(e.target.value)}>
            <option value="all">All Statuses</option>
            {["Prospect","Active Lead","Client","Dormant"].map(s=><option key={s}>{s}</option>)}
          </select>
          <button className="btn btn-p">+ New Account</button>
        </div>
      </div>
      <div className="card">
        <table className="tbl">
          <thead><tr><th>Company</th><th>Industry</th><th>Status</th><th>Health</th><th>Deals</th><th>Owner</th><th>Last Activity</th></tr></thead>
          <tbody>
            {rows.map(a=>(
              <tr key={a.id} onClick={()=>onSelect(a)}>
                <td><div style={{fontWeight:600,color:"var(--head)"}}>{a.name}</div><div style={{fontSize:10.5,color:"var(--muted)",fontFamily:"var(--fm)"}}>{a.website}</div></td>
                <td style={{color:"var(--soft)",fontSize:12.5}}>{a.industry}</td>
                <td><span className={`badge ${a.status==="Client"?"bg":a.status==="Active Lead"?"bc":a.status==="Dormant"?"br":"bm"}`}>{a.status}</span></td>
                <td><Ring v={a.health}/></td>
                <td style={{fontFamily:"var(--fm)"}}>{a.deals}</td>
                <td>{a.owner}</td>
                <td style={{fontFamily:"var(--fm)",fontSize:11.5,color:"var(--soft)"}}>{a.lastActivity}</td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>
    </div>
  );
}
type AccountDetailProps = {
  account: Account;
  onBack: () => void;
  onCoach: () => void;
};
function AccountDetail({ account, onBack, }: AccountDetailProps) {

  const contacts=CONTACTS.filter(c=>c.account===account.name);
  const opps=OPPS.filter(o=>o.company===account.name);
  const sigs=SIGNALS.filter(s=>s.account===account.name);
  return (
    <div>
      <div style={{display:"flex",alignItems:"center",gap:9,marginBottom:16}}>
        <button className="btn btn-g btn-s" onClick={onBack}>← Back</button>
        <div style={{flex:1}}>
          <div className="sh-title">{account.name}</div>
          <div style={{display:"flex",gap:7,marginTop:3,alignItems:"center"}}>
            <span className={`badge ${account.status==="Client"?"bg":account.status==="Active Lead"?"bc":"bm"}`}>{account.status}</span>
            <span style={{fontSize:11.5,color:"var(--muted)"}}>{account.industry} · {account.region}</span>
          </div>
        </div>
        <button className="btn btn-g btn-s">Draft Outreach</button>
        <button className="btn btn-p btn-s">+ Opportunity</button>
      </div>
      <div className="col3" style={{marginBottom:14}}>
        <div className="card" style={{display:"flex",alignItems:"center",gap:11}}>
          <Ring v={account.health}/>
          <div><div style={{fontSize:17,fontFamily:"var(--fh)",letterSpacing:1}}>{account.health}/100</div><div style={{fontSize:11,color:"var(--muted)"}}>{account.health>=75?"Healthy":account.health>=40?"Needs attention":"At risk"}</div></div>
        </div>
        <div className="card"><div style={{fontSize:10,color:"var(--muted)",fontFamily:"var(--fm)",marginBottom:3}}>REVENUE (EST.)</div><div style={{fontSize:18,fontFamily:"var(--fh)",letterSpacing:1}}>{account.revenue}</div></div>
        <div className="card"><div style={{fontSize:10,color:"var(--muted)",fontFamily:"var(--fm)",marginBottom:5}}>TECH STACK</div><div style={{display:"flex",flexWrap:"wrap",gap:3}}>{account.techStack.map(t=><span key={t} className="badge bm">{t}</span>)}</div></div>
      </div>
      <div className="col2">
        <div>
          <div className="card" style={{marginBottom:12}}>
            <div className="card-hd"><span className="card-title">👥 Contacts ({contacts.length})</span><button className="btn btn-g btn-s">+ Add</button></div>
            {contacts.length===0&&<div style={{color:"var(--muted)",fontSize:12.5}}>No contacts yet.</div>}
            {contacts.map(c=>(
              <div key={c.id} style={{display:"flex",alignItems:"center",gap:8,padding:"7px 0",borderBottom:"1px solid var(--rim)"}}>
                <div style={{width:26,height:26,borderRadius:"50%",background:"var(--lift)",display:"flex",alignItems:"center",justifyContent:"center",fontWeight:700,fontSize:11}}>{c.name[0]}</div>
                <div style={{flex:1}}><div style={{fontWeight:600,fontSize:12.5}}>{c.name}</div><div style={{fontSize:10.5,color:"var(--muted)"}}>{c.title}</div></div>
                <span className={`badge ${
                  // @ts-expect-error props not typed yet
// @ts-nocheck
// @ts-check
                  RLC[c.role]||"bm"}`}>{c.role}</span>
              </div>
            ))}
          </div>
          <div className="card">
            <div className="card-hd"><span className="card-title">💼 Open Deals</span></div>
            {opps.length===0&&<div style={{color:"var(--muted)",fontSize:12.5}}>No open deals.</div>}
            {opps.map(o=>(
              <div key={o.id} style={{padding:"7px 0",borderBottom:"1px solid var(--rim)"}}>
                <div style={{display:"flex",justifyContent:"space-between"}}><div style={{fontWeight:600,fontSize:12.5}}>{o.name}</div><span style={{fontFamily:"var(--fm)",color:"var(--cy)",fontSize:12.5}}>{
                  // @ts-expect-error props not typed yet
// @ts-nocheck
// @ts-check
                fv(o.value)}</span></div>
                <div style={{display:"flex",gap:6,marginTop:3}}><span className={`badge ${
                  // @ts-expect-error props not typed yet
// @ts-nocheck
// @ts-check
                  STC[o.stage]||"bm"}`}>{o.stage}</span><span style={{fontSize:10.5,color:"var(--muted)"}}>Close {o.close}</span></div>
              </div>
            ))}
          </div>
        </div>
        <div className="card">
          <div className="card-hd"><span className="card-title">🧠 Intelligence Feed</span><span className="ai-tag">Live</span></div>
          {sigs.length===0&&<div style={{color:"var(--muted)",fontSize:12.5,marginBottom:12}}>No signals detected yet.</div>}
          {sigs.map(s=>(
            <div key={s.id} className="alrt">
              <div className="a-ico">{s.icon}</div>
              <div><div className="a-title">{s.title}</div><div className="a-sub">{s.sub}</div><div className="a-time">{s.time}</div></div>
            </div>
          ))}
          <div style={{paddingTop:10}}>
            <div className="card-title" style={{marginBottom:9}}>📋 Activity Timeline</div>
            {[
              {ic:"📧",t:"Email sent to Aryan Shah",s:"Re: Cloud Migration proposal",time:"2h ago"},
              {ic:"📞",t:"Call logged with Priya Nair",s:"Positive — moving forward",time:"1d ago"},
              {ic:"🤝",t:"Discovery meeting completed",s:"Pain confirmed: legacy infra bottleneck",time:"3d ago"},
            ].map((tl,i)=>(
              <div key={i} className="tl-item">
                <div className="tl-dot">{tl.ic}</div>
                <div style={{flex:1}}><div className="tl-title">{tl.t}</div><div className="tl-sub">{tl.s}</div></div>
                <div className="tl-time">{tl.time}</div>
              </div>
            ))}
          </div>
        </div>
      </div>
    </div>
  );
}

function ContactsView() {
  return (
    <div>
      <div style={{display:"flex",alignItems:"flex-start",justifyContent:"space-between",marginBottom:16}}>
        <div><div className="sh-title">Contacts</div><div className="sh-sub">{CONTACTS.length} people across {ACCOUNTS.length} accounts</div></div>
        <button className="btn btn-p">+ New Contact</button>
      </div>
      <div className="card">
        <table className="tbl">
          <thead><tr><th>Name</th><th>Account</th><th>Role Type</th><th>Comm Style</th><th>Email</th><th>Last Contact</th><th>Actions</th></tr></thead>
          <tbody>
            {CONTACTS.map(c=>(
              <tr key={c.id}>
                <td>
                  <div style={{display:"flex",alignItems:"center",gap:7}}>
                    <div style={{width:25,height:25,borderRadius:"50%",background:"var(--lift)",display:"flex",alignItems:"center",justifyContent:"center",fontWeight:700,fontSize:10.5}}>{c.name[0]}</div>
                    <div><div style={{fontWeight:600}}>{c.name}</div><div style={{fontSize:10.5,color:"var(--muted)"}}>{c.title}</div></div>
                  </div>
                </td>
                <td style={{fontSize:12}}>{c.account}</td>
                <td><span className={`badge ${
                  // @ts-expect-error props not typed yet
// @ts-nocheck
// @ts-check
                  RLC[c.role]||"bm"}`}>{c.role}</span></td>
                <td style={{color:"var(--soft)",fontSize:12}}>{c.commStyle}</td>
                <td style={{fontFamily:"var(--fm)",fontSize:10.5,color:"var(--muted)"}}>{c.email}</td>
                <td style={{fontFamily:"var(--fm)",fontSize:11}}>{c.lastContacted}</td>
                <td><div style={{display:"flex",gap:5}}><button className="btn btn-g btn-s">Log Call</button><button className="btn btn-g btn-s">Email</button></div></td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>
    </div>
  );
}

type LeadsViewProps = {
  onCoach: (lead: Lead) => void;
};

function LeadsView({ onCoach }: LeadsViewProps) {
  const [filter, setFilter] = useState<string>("all");

  const SC: Record<string, string> = {
    New: "bm",
    Contacted: "bb",
    Engaged: "bc",
    Qualified: "bg",
    Nurture: "ba",
    Disqualified: "br",
  };

  const sorted = [...LEADS].sort((a, b) => b.score - a.score);
  const rows =
    filter === "all" ? sorted : sorted.filter((l) => l.stage === filter);
  return (
    <div>
      <div style={{display:"flex",alignItems:"flex-start",justifyContent:"space-between",marginBottom:16}}>
        <div><div className="sh-title">Leads</div><div className="sh-sub">{LEADS.length} total · Sorted by AI score</div></div>
        <div style={{display:"flex",gap:8}}>
          <select className="finput" style={{width:130}} value={filter} onChange={e=>setFilter(e.target.value)}>
            <option value="all">All Stages</option>
            {["New","Contacted","Engaged","Qualified","Nurture"].map(s=><option key={s}>{s}</option>)}
          </select>
          <button className="btn btn-p">+ New Lead</button>
        </div>
      </div>
      <div className="card">
        <table className="tbl">
          <thead><tr><th>Lead</th><th>Stage</th><th>AI Score</th><th>Source</th><th>Assigned</th><th>Last Activity</th><th>Actions</th></tr></thead>
          <tbody>
            {rows.map(l=>(
              <tr key={l.id}>
                <td><div style={{fontWeight:600,color:"var(--head)"}}>{l.name}</div><div style={{fontSize:11,color:"var(--muted)"}}>{l.company}</div></td>
                <td><span className={`badge ${SC[l.stage]||"bm"}`}>{l.stage}</span></td>
                <td><Score v={l.score}/></td>
                <td style={{color:"var(--soft)",fontSize:12}}>{l.source}</td>
                <td style={{fontSize:12.5}}>{l.assignedTo}</td>
                <td style={{fontFamily:"var(--fm)",fontSize:11.5,color:"var(--soft)"}}>{l.lastActivity}</td>
                <td>
                  <div style={{display:"flex",gap:5}}>
                    <button className="btn btn-g btn-s" onClick={e=>{e.stopPropagation();onCoach(l);}}>🧠 Coach</button>
                    {l.stage==="Qualified"&&<button className="btn btn-p btn-s">Convert →</button>}
                  </div>
                </td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>
    </div>
  );
}

type PipelineViewProps = {
  onCoach: (deal: Deal) => void;
};

function PipelineView({ onCoach }: PipelineViewProps) {
  const [view,setView]=useState("kanban");
  const stages=["Discovery","Proposal","Negotiation","Contract Sent"];
  return (
    <div>
      <div style={{display:"flex",alignItems:"flex-start",justifyContent:"space-between",marginBottom:16}}>
        <div><div className="sh-title">Pipeline</div><div className="sh-sub">{OPPS.length} open · {
          // @ts-expect-error props not typed yet
// @ts-nocheck
// @ts-check
        fv(OPPS.reduce((s,o)=>s+o.value,0))} total</div></div>
        <div style={{display:"flex",gap:8,alignItems:"center"}}>
          <div className="vtog">
            <button className={`vtog-btn ${view==="kanban"?"on":""}`} onClick={()=>setView("kanban")}>Kanban</button>
            <button className={`vtog-btn ${view==="list"?"on":""}`} onClick={()=>setView("list")}>List</button>
          </div>
          <button className="btn btn-p">+ New Deal</button>
        </div>
      </div>
      {view==="kanban"?(
        <div className="kboard">
          {stages.map(stage=>{
            const cards=OPPS.filter(o=>o.stage===stage);
            const tv=cards.reduce((s,o)=>s+o.value,0);
            return (
              <div key={stage} className="kcol">
                <div className="kcol-hd"><span className="kcol-title">{stage}</span><span className="kcol-meta">{cards.length} · {
                  // @ts-expect-error props not typed yet
// @ts-nocheck
// @ts-check
                fv(tv)}</span></div>
                {cards.map(o=>(
                  <div key={o.id} className={`kcard ${o.days>=21?"kr":o.days>=14?"kw":""}`}>
                    <div style={{display:"flex",justifyContent:"space-between",alignItems:"center",marginBottom:3}}>
                      <div className="kco">{o.company}</div>
                      <span className={`cmplx c${o.complexity.toLowerCase()}`}>{o.complexity}</span>
                    </div>
                    <div className="kval">{
                      // @ts-expect-error props not typed yet
// @ts-nocheck
// @ts-check
                    fv(o.value)}</div>
                    <div className="kmeta">
                      <span>{o.rep}</span>
                      {o.days>=14&&<span style={{color:o.days>=21?"var(--rd)":"var(--am)",fontFamily:"var(--fm)",fontSize:9.5}}>{o.days}d stalled</span>}
                    </div>
                    <button className="btn btn-g btn-s" style={{width:"100%",marginTop:7,justifyContent:"center"}} onClick={
                      // @ts-expect-error props not typed yet
// @ts-nocheck
// @ts-check
                      ()=>onCoach({name:o.company,company:o.company,score:0,stage:o.stage,source:"Pipeline"})}>🧠 Deal Coach</button>
                  </div>
                ))}
              </div>
            );
          })}
        </div>
      ):(
        <div className="card">
          <table className="tbl">
            <thead><tr><th>Deal</th><th>Stage</th><th>Value</th><th>Prob.</th><th>Close</th><th>Rep</th><th>Cmplx</th><th>Actions</th></tr></thead>
            <tbody>
              {OPPS.map(o=>(
                <tr key={o.id}>
                  <td><div style={{fontWeight:600}}>{o.name}</div><div style={{fontSize:10.5,color:"var(--muted)"}}>{o.company}</div></td>
                  <td><span className={`badge ${
                    // @ts-expect-error props not typed yet
// @ts-nocheck
// @ts-check
                    STC[o.stage]||"bm"}`}>{o.stage}</span></td>
                  <td style={{fontFamily:"var(--fm)",color:"var(--cy)"}}>{
                    // @ts-expect-error props not typed yet
// @ts-nocheck
// @ts-check
                  fv(o.value)}</td>
                  <td>
                    <div style={{display:"flex",alignItems:"center",gap:6}}>
                      <div className="pbar" style={{width:50}}><div className="pbar-fill" style={{width:`${o.prob}%`,background:"var(--cy)"}}/></div>
                      <span style={{fontFamily:"var(--fm)",fontSize:10.5}}>{o.prob}%</span>
                    </div>
                  </td>
                  <td style={{fontFamily:"var(--fm)",fontSize:12}}>{o.close}</td>
                  <td style={{fontSize:12}}>{o.rep}</td>
                  <td><span className={`cmplx c${o.complexity.toLowerCase()}`}>{o.complexity}</span></td>
                  <td><button className="btn btn-g btn-s" onClick={
                 
                    ()=>onCoach(
// @ts-expect-error props not typed yet
// @ts-nocheck
// @ts-check
                    {name:o.company,company:o.company,score:0,stage:o.stage,source:"Pipeline"})}>🧠 Coach</button></td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      )}
    </div>
  );
}

function IntelView() {
  return (
    <div>
      <div className="sh-title">Account Intelligence Agent</div>
      <div className="sh-sub">Monitoring {ACCOUNTS.length} accounts 24/7 · Last scan: 12 min ago</div>
      <div style={{display:"flex",gap:9,marginBottom:14,flexWrap:"wrap"}}>
        {[{l:"Hiring Surges",n:2,c:"var(--cy)"},{l:"Funding Events",n:1,c:"var(--am)"},{l:"Leadership Changes",n:1,c:"var(--bl)"},{l:"Dormant Accounts",n:1,c:"var(--rd)"},{l:"Risk Flags",n:2,c:"var(--rd)"}].map((s,i)=>(
          <div key={i} className="card" style={{padding:"9px 13px",display:"flex",alignItems:"center",gap:8}}>
            <div style={{fontSize:20,fontFamily:"var(--fh)",color:s.c,letterSpacing:1}}>{s.n}</div>
            <div style={{fontSize:11.5,color:"var(--soft)"}}>{s.l}</div>
          </div>
        ))}
      </div>
      <div className="card">
        <div className="card-hd"><span className="card-title">🔔 Active Signals ({SIGNALS.length})</span><span className="badge bc">Live</span></div>
        {SIGNALS.map(a=>(
          <div key={a.id} className="alrt">
            <div className="a-ico">{a.icon}</div>
            <div style={{flex:1}}>
              <div className="a-title">{a.title}</div>
              <div className="a-sub">{a.sub}</div>
              <div className="a-time">{a.time}</div>
              <div className="a-acts">
                <button className="btn btn-g btn-s">View Account</button>
                <button className="btn btn-p btn-s">Draft Outreach</button>
                <button className="btn btn-g btn-s">Create Task</button>
              </div>
            </div>
          </div>
        ))}
      </div>
    </div>
  );
}
function ScoringView({ onCoach }: PipelineViewProps) {
  const [loading,setLoading]=useState(false);
  const [insight,setInsight]=useState(null);
  const run=async()=>{
    setLoading(true);
    const r=await callClaude(
      `You are AgentCRM's Lead Scoring Agent for IT/professional services sales. Give exactly 3 bullet insights using "→" bullets. Be concise, specific, and actionable. Max 180 words.`,
      `Lead data: ${JSON.stringify(LEADS.map(l=>({name:l.name,company:l.company,score:l.score,stage:l.stage,lastActivity:l.lastActivity})))}. Identify: top opportunity now, most at-risk lead, one scoring pattern.`
    );
    setInsight(r);setLoading(false);
  };
  return (
    <div>
      <div className="sh-title">Lead Scoring Agent</div>
      <div className="sh-sub">Real-time scoring · Updates within 5 min of any signal</div>
      <div className="card" style={{marginBottom:14}}>
        <div className="card-hd">
          <span className="card-title">📊 Score Distribution</span>
          <button className="btn btn-p btn-s" onClick={run} disabled={loading}>{loading?"Analysing…":"✨ Get AI Insight"}</button>
        </div>
        <div style={{display:"flex",gap:10,marginBottom:loading||insight?12:0}}>
          {[{l:"Hot (75+)",n:LEADS.filter(l=>l.score>=75).length,c:"var(--gn)",bg:"var(--gn2)"},{l:"Warm (40–74)",n:LEADS.filter(l=>l.score>=40&&l.score<75).length,c:"var(--am)",bg:"var(--am2)"},{l:"Cold (<40)",n:LEADS.filter(l=>l.score<40).length,c:"var(--rd)",bg:"var(--rd2)"}].map((b,i)=>(
            <div key={i} style={{flex:1,padding:"9px 13px",background:b.bg,borderRadius:8,display:"flex",gap:9,alignItems:"center"}}>
              <div style={{fontSize:24,fontFamily:"var(--fh)",color:b.c,letterSpacing:1}}>{b.n}</div>
              <div style={{fontSize:12,color:b.c}}>{b.l}</div>
            </div>
          ))}
        </div>
        {loading&&<div className="dots"><span/><span/><span/></div>}
        {insight&&(
          <div style={{padding:12,background:"var(--cy3)",borderRadius:8,border:"1px solid rgba(0,212,200,.2)"}}>
            <div style={{fontFamily:"var(--fm)",fontSize:8.5,color:"var(--cy)",letterSpacing:1.2,textTransform:"uppercase",marginBottom:6}}>🤖 Agent Insight</div>
            <div style={{fontSize:12.5,lineHeight:1.75,color:"var(--soft)",whiteSpace:"pre-wrap"}}>{insight}</div>
          </div>
        )}
      </div>
      <div className="card">
        <div className="card-hd"><span className="card-title">🎯 All Leads — Ranked</span></div>
        <table className="tbl">
          <thead><tr><th>Lead</th><th>Score</th><th>Top Signal</th><th>Stage</th><th>Action</th></tr></thead>
          <tbody>
            {[...LEADS].sort((a,b)=>b.score-a.score).map(l=>(
              <tr key={l.id}>
                <td><div style={{fontWeight:600}}>{l.name}</div><div style={{fontSize:10.5,color:"var(--muted)"}}>{l.company}</div></td>
                <td><Score v={l.score}/></td>
                <td style={{fontSize:12,color:"var(--soft)"}}>{l.score>=75?"Meeting attended · Pricing page":l.score>=40?"Email opened · Link clicked":"No response · 14d+ inactive"}</td>
                <td><span className={`badge ${l.stage==="Qualified"?"bg":l.stage==="Engaged"?"bc":"bm"}`}>{l.stage}</span></td>
                <td><button className="btn btn-g btn-s" onClick={
                  // @ts-expect-error props not typed yet
// @ts-nocheck
// @ts-check
                  ()=>onCoach(l)}>🧠 Coach</button></td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>
    </div>
  );
}

function FollowUpView() {
  const tasks=[
    {id:1,lead:"Emma Johansson",co:"Quantum Retail",type:"Book discovery call",due:"Today",over:false,score:91},
    {id:2,lead:"Rohan Mehta",co:"InfraStack Labs",type:"Send follow-up email",due:"Yesterday",over:true,score:84},
    {id:3,lead:"Lisa Chan",co:"Apex Digital",type:"Check proposal status",due:"2 days ago",over:true,score:71},
    {id:4,lead:"Nina Patel",co:"EverSync Cloud",type:"LinkedIn outreach",due:"Tomorrow",over:false,score:78},
    {id:5,lead:"Tariq Hasan",co:"BrightPath Advisory",type:"Re-engage or mark nurture",due:"3 days ago",over:true,score:38},
  ];
  return (
    <div>
      <div className="sh-title">Follow-Up Agent</div>
      <div className="sh-sub">Zero missed follow-ups. Zero dropped balls. Ever.</div>
      <div className="col3" style={{marginBottom:14}}>
        {[{l:"Overdue Tasks",n:3,c:"var(--rd)"},{l:"Due Today",n:1,c:"var(--am)"},{l:"Upcoming",n:1,c:"var(--gn)"}].map((s,i)=>(
          <div key={i} className="card" style={{textAlign:"center",padding:"14px"}}>
            <div style={{fontSize:30,fontFamily:"var(--fh)",color:s.c,letterSpacing:1}}>{s.n}</div>
            <div style={{fontSize:12,color:"var(--soft)",marginTop:2}}>{s.l}</div>
          </div>
        ))}
      </div>
      <div className="card">
        <div className="card-hd"><span className="card-title">📋 Task Queue</span><span className="badge br">3 overdue</span></div>
        <table className="tbl">
          <thead><tr><th>Lead</th><th>Task</th><th>Score</th><th>Due</th><th>Actions</th></tr></thead>
          <tbody>
            {tasks.map(t=>(
              <tr key={t.id}>
                <td><div style={{fontWeight:600}}>{t.lead}</div><div style={{fontSize:10.5,color:"var(--muted)"}}>{t.co}</div></td>
                <td style={{fontSize:12.5}}>{t.type}</td>
                <td><Score v={t.score}/></td>
                <td><span style={{fontFamily:"var(--fm)",fontSize:11.5,color:t.over?"var(--rd)":"var(--am)"}}>{t.due}</span></td>
                <td><div style={{display:"flex",gap:5}}><button className="btn btn-p btn-s">✓ Done</button><button className="btn btn-g btn-s">Snooze</button></div></td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>
    </div>
  );
}

function CampaignsView() {
  const [showModal,setShowModal]=useState(false);
  return (
    <div>
      <div style={{display:"flex",alignItems:"flex-start",justifyContent:"space-between",marginBottom:16}}>
        <div><div className="sh-title">Campaign Agent</div><div className="sh-sub">Email sequences at scale · AI-drafted · Self-optimising</div></div>
        <button className="btn btn-p" onClick={()=>setShowModal(true)}>+ New Campaign</button>
      </div>
      <div className="card">
        <table className="tbl">
          <thead><tr><th>Campaign</th><th>Segment</th><th>Enrolled</th><th>Open Rate</th><th>Clicks</th><th>Replies</th><th>Status</th></tr></thead>
          <tbody>
            {CAMPAIGNS.map(c=>{
              const or=c.sent>0?Math.round(c.opened/c.sent*100):0;
              const cr=c.sent>0?Math.round(c.clicked/c.sent*100):0;
              return (
                <tr key={c.id}>
                  <td style={{fontWeight:600}}>{c.name}</td>
                  <td style={{fontSize:11.5,color:"var(--soft)"}}>{c.segment}</td>
                  <td style={{fontFamily:"var(--fm)"}}>{c.enrolled}</td>
                  <td>
                    <div style={{display:"flex",alignItems:"center",gap:6}}>
                      <div className="pbar" style={{width:46}}><div className="pbar-fill" style={{width:`${or}%`,background:or>=15?"var(--gn)":"var(--rd)"}}/></div>
                      <span style={{fontFamily:"var(--fm)",fontSize:10.5,color:or>=15?"var(--gn)":"var(--rd)"}}>{or}%</span>
                    </div>
                  </td>
                  <td style={{fontFamily:"var(--fm)"}}>{cr}%</td>
                  <td style={{fontFamily:"var(--fm)"}}>{c.replied}</td>
                  <td><span className={`badge ${c.status==="Active"?"bg":"ba"}`}>{c.status}</span></td>
                </tr>
              );
            })}
          </tbody>
        </table>
      </div>
      {showModal&&(
        <div className="overlay" onClick={()=>setShowModal(false)}>
          <div className="modal" onClick={e=>e.stopPropagation()}>
            <div className="modal-hd"><span className="modal-title">New Campaign</span><button className="btn btn-g btn-s" onClick={()=>setShowModal(false)}>✕</button></div>
            <div className="modal-body">
              <div className="fgrid">
                <div className="ffield full"><label className="flabel">Campaign Name</label><input className="finput" placeholder="e.g. Q2 IT Outreach India"/></div>
                <div className="ffield"><label className="flabel">Target Industry</label><select className="finput"><option>IT Services</option><option>SaaS</option><option>Professional Svcs</option></select></div>
                <div className="ffield"><label className="flabel">Target Region</label><select className="finput"><option>India</option><option>Australia</option><option>New Zealand</option><option>US</option></select></div>
                <div className="ffield"><label className="flabel">Email Steps</label><select className="finput"><option>3 steps</option><option>5 steps</option><option>7 steps</option></select></div>
                <div className="ffield"><label className="flabel">Step Interval</label><select className="finput"><option>Every 3 days</option><option>Every 5 days</option><option>Every 7 days</option></select></div>
                <div className="ffield full"><label className="flabel">Campaign Goal</label><textarea className="finput" placeholder="Describe the goal — AI will draft the sequence."/></div>
              </div>
            </div>
            <div className="modal-ft"><button className="btn btn-g" onClick={()=>setShowModal(false)}>Cancel</button><button className="btn btn-p" onClick={()=>setShowModal(false)}>✨ AI Draft Sequence</button></div>
          </div>
        </div>
      )}
    </div>
  );
}

function SAView() {
  const BV=["What is the core business problem? (written summary required)","What does success look like in 90 days for the client?","Who signs the contract? Name and role confirmed","What is the budget range?","What is the decision timeline?","Are there other vendors being evaluated? If yes, who?","Are there any known blockers? (optional)"];
  const TV=["Existing infrastructure documented: cloud platforms, key apps, data volumes","Security and compliance requirements identified","Deliverability confirmed: Y/N + confidence level","Solution pattern match identified","Complexity rating: Low / Medium / High / Enterprise","Technical risks and blockers documented","ROM effort estimate: duration, team size, required roles","Key delivery phases identified (optional)"];
  const [bv,setBv]=useState(Array(7).fill(false));
  const [tv,setTv]=useState(Array(8).fill(false));
  const bvDone=bv.slice(0,6).every(Boolean);
  const opp=OPPS[0];
  const SSTEPS=["Discovery","Business Validation","Technical Validation","Proposal Submitted","Negotiation","Closed Won"];
  return (
    <div>
      <div className="sh-title">SA Technical Validation</div>
      <div className="sh-sub">6-stage integrated pipeline · Rep ↔ Solution Architect handoff</div>
      <div className="card" style={{marginBottom:14}}>
        <div style={{display:"flex",alignItems:"center",justifyContent:"space-between",marginBottom:12}}>
          <div><div style={{fontWeight:700,fontSize:13.5,color:"var(--head)"}}>{opp.name}</div><div style={{fontSize:11.5,color:"var(--muted)",marginTop:2}}>{
            // @ts-expect-error props not typed yet
// @ts-nocheck
// @ts-check
          fv(opp.value)} · Close {opp.close} · {opp.rep}</div></div>
          <span className={`badge ${
            // @ts-expect-error props not typed yet
// @ts-nocheck
// @ts-check
            STC[opp.stage]||"bm"}`}>{opp.stage}</span>
        </div>
        <div className="sa-steps">
          {SSTEPS.map((s,i)=>(
            <div key={s} className="sa-step">
              <div className="sa-dot" style={{background:i<=1?"var(--cy)":i===2?"var(--am2)":"var(--rim)",color:i<=1?"#000":"var(--muted)",border:i===2?"1px solid var(--am)":"none",boxShadow:i<=1?"0 0 8px var(--cy3)":"none"}}>
                {i<1?"✓":i+1}
              </div>
              <div className="sa-lbl" style={{color:i<=1?"var(--cy)":i===2?"var(--am)":"var(--muted)"}}>{s}</div>
              {i<SSTEPS.length-1&&<div className="sa-line" style={{background:i<1?"var(--cy)":"var(--rim)"}}/>}
            </div>
          ))}
        </div>
      </div>
      <div className="col2">
        <div className="card">
          <div className="card-hd"><span className="card-title">📋 Business Validation</span><span style={{fontFamily:"var(--fm)",fontSize:9.5,color:bvDone?"var(--gn)":"var(--muted)"}}>{bv.filter(Boolean).length}/7</span></div>
          <div className="info-bar info-am">⚡ Owned by Sales Rep · SA locked until items 1–6 are complete</div>
          <Chk items={BV} checked={bv} onToggle={i=>setBv(p=>p.map((v,j)=>j===i?!v:v))}/>
          {bvDone&&<div className="info-bar info-gn" style={{marginTop:10}}>✅ BV Complete — SA notified to begin Technical Discovery</div>}
        </div>
        <div className="card">
          <div className="card-hd"><span className="card-title">🔍 Technical Validation</span><span style={{fontFamily:"var(--fm)",fontSize:9.5,color:tv.filter(Boolean).length>=7?"var(--gn)":"var(--muted)"}}>{tv.filter(Boolean).length}/8</span></div>
          <div className="info-bar info-bl">🔷 Owned by Solution Architect · Unlocked after BV complete</div>
          <Chk items={TV} checked={tv} onToggle={i=>bvDone&&setTv(p=>p.map((v,j)=>j===i?!v:v))} locked={!bvDone}/>
          {!bvDone&&<div style={{fontSize:12,color:"var(--muted)",marginTop:8}}>Complete Business Validation first to unlock.</div>}
        </div>
      </div>
    </div>
  );
}

function ReportsView() {
  const cw=8200000,target=12000000,pct=Math.round(cw/target*100);
  return (
    <div>
      <div className="sh-title">Reports & Dashboards</div>
      <div className="sh-sub">Manager view · Real-time pipeline health</div>
      <div className="col3" style={{marginBottom:14}}>
        <div className="scard"><div className="scard-bar" style={{background:"var(--gn)"}}/><div className="scard-lbl">Closed Won (March)</div><div className="scard-val">{
          // @ts-expect-error props not typed yet
// @ts-nocheck
// @ts-check
        fv(cw)}</div><div className="pbar" style={{marginTop:6,height:6}}><div className="pbar-fill" style={{width:`${pct}%`,background:"var(--gn)",height:6}}/></div><div style={{fontSize:10.5,color:"var(--muted)",marginTop:3}}>{pct}% of {fv(target)} target</div></div>
        <div className="scard"><div className="scard-bar" style={{background:"var(--cy)"}}/><div className="scard-lbl">Lead Conversion</div><div className="scard-val">34%</div><div className="scard-sub">↑ 6pp vs last month</div></div>
        <div className="scard"><div className="scard-bar" style={{background:"var(--am)"}}/><div className="scard-lbl">Avg. Deal Velocity</div><div className="scard-val">24d</div><div className="scard-sub">Discovery → Close</div></div>
      </div>
      <div className="col2">
        <div className="card">
          <div className="card-hd"><span className="card-title">🏆 Team Leaderboard</span></div>
          <table className="tbl">
            <thead><tr><th>Rep</th><th>Calls</th><th>Emails</th><th>Meetings</th><th>Score</th></tr></thead>
            <tbody>
              {[{r:"Riya M.",calls:42,emails:87,meet:11,s:91},{r:"Sam K.",calls:35,emails:64,meet:8,s:76},{r:"Dev P.",calls:28,emails:51,meet:6,s:62}].map((r,i)=>(
                <tr key={i}>
                  <td><span style={{fontFamily:"var(--fm)",color:"var(--muted)",marginRight:7}}>#{i+1}</span>{r.r}</td>
                  <td style={{fontFamily:"var(--fm)"}}>{r.calls}</td>
                  <td style={{fontFamily:"var(--fm)"}}>{r.emails}</td>
                  <td style={{fontFamily:"var(--fm)"}}>{r.meet}</td>
                  <td><Score v={r.s}/></td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
        <div className="card">
          <div className="card-hd"><span className="card-title">⚠️ At-Risk Deals</span><span className="badge br">{OPPS.filter(o=>o.days>=14).length}</span></div>
          {OPPS.filter(o=>o.days>=14).map(o=>(
            <div key={o.id} style={{padding:"7px 0",borderBottom:"1px solid var(--rim)"}}>
              <div style={{display:"flex",justifyContent:"space-between"}}><div style={{fontWeight:600,fontSize:12.5}}>{o.name}</div><span style={{fontFamily:"var(--fm)",color:"var(--cy)",fontSize:12.5}}>{
                // @ts-expect-error props not typed yet
// @ts-nocheck
// @ts-check
              fv(o.value)}</span></div>
              <div style={{display:"flex",gap:7,marginTop:3,alignItems:"center"}}><span style={{fontSize:11,color:"var(--rd)",fontFamily:"var(--fm)"}}>Stalled {o.days}d</span><span style={{fontSize:11,color:"var(--muted)"}}>{o.rep}</span><button className="btn btn-g btn-s" style={{marginLeft:"auto"}}>🧠 Coach</button></div>
            </div>
          ))}
        </div>
      </div>
    </div>
  );
}

// @ts-expect-error props not typed yet
// @ts-nocheck
// @ts-check
function DealCoach({lead,onClose}) {
  const [tab,setTab]=useState("brief");
  const [brief,setBrief]=useState(null);
  const [loading,setLoading]=useState(false);
  const [outcome,setOutcome]=useState(null);
  const [fu,setFu]=useState(null);
  const [fuLoading,setFuLoading]=useState(false);

  const gen=useCallback(async()=>{
    if(!lead)return;
    setLoading(true);setBrief(null);
    const sys=`You are AgentCRM's Deal Coach Agent for IT/professional services sales. Generate a Pre-Call Brief as valid JSON with exactly these 6 string keys: A_persona, B_pain_hypotheses, C_discovery_questions, D_value_bridge, E_objection_prep, F_how_to_close. Each value: 2-3 concise sentences or 3 short bullets. Be specific to IT services sales. Return ONLY valid JSON, no markdown.`;
    const usr=`Lead: ${lead.name} at ${lead.company} (${lead.industry||"IT Services"}). Score: ${lead.score}. Stage: ${lead.stage}. Source: ${lead.source}.`;
    const raw=await callClaude(sys,usr);
    try{setBrief(JSON.parse(raw.replace(/```json|```/g,"").trim()));}
    // @ts-expect-error props not typed yet
// @ts-nocheck
// @ts-check
    catch{setBrief({error:raw});}
    setLoading(false);
  },[lead]);

  useEffect(()=>{if(lead)gen();},[gen]);
 // @ts-expect-error props not typed yet
// @ts-nocheck
// @ts-check
  const logOutcome=async(type)=>{
    setOutcome(type);setTab("followup");setFuLoading(true);setFu(null);
    const r=await callClaude(
      `You are AgentCRM's Follow-Up Agent. Write a short warm follow-up email (max 130 words) for an IT services sales rep. First line: "Subject: [subject]". Then blank line, then body. Be specific and natural.`,
      `Call outcome: "${type}". Lead: ${lead.name} at ${lead.company}. Write the follow-up email.`
    );
    setFu(r);setFuLoading(false);
  };

  const SECS=[
    {k:"A_persona",l:"A — Persona Snapshot",ic:"👤"},
    {k:"B_pain_hypotheses",l:"B — Pain Hypotheses",ic:"🎯"},
    {k:"C_discovery_questions",l:"C — Discovery Questions",ic:"❓"},
    {k:"D_value_bridge",l:"D — Value Bridge",ic:"🌉"},
    {k:"E_objection_prep",l:"E — Objection Prep",ic:"🛡️"},
    {k:"F_how_to_close",l:"F — How to Close",ic:"🏁"},
  ];

  return (
    <>
      <div className="backdrop" onClick={onClose}/>
      <div className="aipanel open">
        <div className="aip-hd">
          <div className="aip-title">🧠 Deal Coach <span className="ai-tag">Claude AI</span></div>
          <button className="btn btn-g btn-s" onClick={onClose}>✕</button>
        </div>
        <div className="ptabs">
          {[{id:"brief",l:"Pre-Call Brief"},{id:"followup",l:"Follow-Up Draft"}].map(t=>(
            <div key={t.id} className={`ptab ${tab===t.id?"on":""}`} onClick={()=>setTab(t.id)}>{t.l}</div>
          ))}
        </div>
        <div className="aip-body">
          {tab==="brief"&&(
            <>
              <div style={{marginBottom:12}}>
                <div style={{fontWeight:700,fontSize:14,color:"var(--head)"}}>{lead?.name}</div>
                <div style={{display:"flex",gap:8,marginTop:3,alignItems:"center",fontSize:12,color:"var(--muted)"}}>
                  {lead?.company} · <Score v={lead?.score||0}/>
                </div>
              </div>
              {loading&&(
                <div className="brief-sec">
                  <div className="brief-lbl">🤖 Generating Brief…</div>
                  <div className="dots"><span/><span/><span/></div>
                  <div style={{fontSize:12,color:"var(--muted)"}}>Analysing account signals, contact data, deal history…</div>
                </div>
              )}
              {
                 // @ts-expect-error props not typed yet
// @ts-nocheck
// @ts-check
              brief?.error&&<div style={{color:"var(--rd)",fontSize:12.5,padding:11,background:"var(--rd2)",borderRadius:8}}>{brief.error}</div>}
              {
                 // @ts-expect-error props not typed yet
// @ts-nocheck
// @ts-check
              brief&&!brief.error&&SECS.map(s=>(
                <div key={s.k} className="brief-sec">
                  <div className="brief-lbl">{s.ic} {s.l}</div>
                  <div className="brief-body">{String(brief[s.k]||"").split("\n").map((ln,i)=><div key={i}>{ln}</div>)}</div>
                </div>
              ))}
              {
                 // @ts-expect-error props not typed yet
// @ts-nocheck
// @ts-check
              brief&&!brief.error&&!loading&&(
                <div className="brief-sec">
                  <div className="brief-lbl">📝 Log Call Outcome</div>
                  <div style={{display:"grid",gridTemplateColumns:"1fr 1fr",gap:6}}>
                    {["Great — Moving Forward","Positive — Needs Follow-Up","Neutral — Nurturing","Not Interested"].map(o=>(
                      <button key={o} className="btn btn-g" style={{justifyContent:"center",fontSize:11,padding:"6px 8px",background:outcome===o?"var(--cy2)":"",borderColor:outcome===o?"var(--cy)":"",color:outcome===o?"var(--cy)":""}} onClick={()=>logOutcome(o)}>{o}</button>
                    ))}
                  </div>
                </div>
              )}
            </>
          )}
          {tab==="followup"&&(
            <>
              {!outcome&&<div style={{color:"var(--muted)",fontSize:12.5}}>Log a call outcome first to generate the follow-up email.</div>}
              {fuLoading&&<div className="brief-sec"><div className="brief-lbl">✉️ Drafting Follow-Up…</div><div className="dots"><span/><span/><span/></div></div>}
              {fu&&(
                <div className="brief-sec">
                  <div className="brief-lbl">✉️ Draft — {outcome}</div>
                  <div style={{whiteSpace:"pre-wrap",fontSize:12.5,lineHeight:1.8,color:"var(--soft)"}}>{fu}</div>
                  <div style={{display:"flex",gap:7,marginTop:11}}>
                    <button className="btn btn-p btn-s">✓ Approve & Send</button>
                    <button className="btn btn-g btn-s">✏️ Edit</button>
                    <button className="btn btn-g btn-s" onClick={()=>logOutcome(outcome)}>↺ Regenerate</button>
                  </div>
                </div>
              )}
            </>
          )}
        </div>
      </div>
    </>
  );
}

/* ─── APP ─────────────────────────────────────────────── */
const NAVS = [
  {id:"dash",label:"Dashboard",icon:"⬛",group:"overview"},
  {id:"accounts",label:"Accounts",icon:"🏢",group:"crm"},
  {id:"contacts",label:"Contacts",icon:"👤",group:"crm"},
  {id:"leads",label:"Leads",icon:"🎯",group:"crm",badge:2},
  {id:"pipeline",label:"Pipeline",icon:"💼",group:"crm"},
  {id:"scoring",label:"Lead Scoring",icon:"📈",group:"agents"},
  {id:"intel",label:"Account Intel",icon:"🔍",group:"agents",badge:3},
  {id:"followup",label:"Follow-Up Agent",icon:"📅",group:"agents"},
  {id:"campaigns",label:"Campaigns",icon:"📣",group:"agents"},
  {id:"sa",label:"SA Validation",icon:"🤝",group:"workflow"},
  {id:"reports",label:"Reports",icon:"📊",group:"reporting"},
];
const GROUPS={overview:"Overview",crm:"Core CRM",agents:"AI Agents",workflow:"Workflow",reporting:"Reporting"};

export default function App() {
  const [page,setPage]=useState("dash");
  const [coach,setCoach]=useState(null);
  const [selAcc,setSelAcc]=useState(null);
  const [toast,setToast]=useState(null);
// @ts-expect-error props not typed yet
// @ts-nocheck
// @ts-check
  const goTo=id=>{setPage(id);setSelAcc(null);};
  // @ts-expect-error props not typed yet
// @ts-nocheck
// @ts-check
  const openCoach=lead=>{setCoach(lead);setToast({t:"Deal Coach Activated",s:"Generating pre-call brief with Claude AI…"});setTimeout(()=>setToast(null),3000);};

  const renderPage=()=>{
    
    if(selAcc&&page==="accounts") return <AccountDetail account={selAcc} onBack={
       // @ts-expect-error props not typed yet
// @ts-nocheck
// @ts-check
      ()=>setSelAcc(null)} onCoach={openCoach}/>;
    switch(page){
      case"dash":      return <Dashboard onNav={goTo}/>;
      // @ts-expect-error props not typed yet
// @ts-nocheck
// @ts-check
      case"accounts":  return <AccountsView onSelect={
        
        setSelAcc}/>;
      case"contacts":  return <ContactsView/>;
      case"leads":     return <LeadsView onCoach={openCoach}/>;
      case"pipeline":  return <PipelineView onCoach={openCoach}/>;
      case"scoring":   return <ScoringView onCoach={openCoach}/>;
      case"intel":     return <IntelView/>;
      case"followup":  return <FollowUpView/>;
      case"campaigns": return <CampaignsView/>;
      case"sa":        return <SAView/>;
      case"reports":   return <ReportsView/>;
      default:         return <Dashboard onNav={goTo}/>;
    }
  };
 // @ts-expect-error props not typed yet
// @ts-nocheck
// @ts-check
  const seenGroups=[];
  const curLabel=NAVS.find(n=>n.id===page)?.label||"AgentCRM";

  return (
    <>
      <S/>
      <div className="shell">
        <nav className="sbar">
          <div className="sbar-logo">
            <div className="logo-name">AgentCRM</div>
            <div className="logo-tag">MVP v1.0 · Cloudstok</div>
          </div>
          <div className="sbar-scroll">
            {NAVS.map(item=>{
               // @ts-expect-error props not typed yet
// @ts-nocheck
// @ts-check
              const sg=!seenGroups.includes(item.group);
              if(sg)seenGroups.push(item.group);
              return (
                <div key={item.id}>
                  {sg&&<div className="sbar-grp">{
                     // @ts-expect-error props not typed yet
// @ts-nocheck
// @ts-check
                  GROUPS[item.group]}</div>}
                  <div className={`nav ${page===item.id?"on":""}`} onClick={()=>goTo(item.id)}>
                    <span className="nav-ic">{item.icon}</span>
                    <span>{item.label}</span>
                    {item.badge&&<span className="nbadge">{item.badge}</span>}
                  </div>
                </div>
              );
            })}
          </div>
          <div className="sbar-foot">
            <div className="upill">
              <div className="uav">RM</div>
              <div><div className="uname">Riya M.</div><div className="urole">Sales Rep</div></div>
            </div>
          </div>
        </nav>

        <div className="main">
          <div className="tbar">
            <div>
              <div className="tbar-title">{curLabel}</div>
              <div className="tbar-bc">AgentCRM / {curLabel}</div>
            </div>
            <div className="tbar-r">
              <div style={{display:"flex",alignItems:"center",gap:5}}>
                <div className="live-dot"/>
                <span className="live-txt">5 agents active</span>
              </div>
              <button className="btn btn-g btn-s">🔔 5</button>
              <button className="btn btn-g btn-s">⚙️</button>
            </div>
          </div>
          <div className="content">{renderPage()}</div>
        </div>

        {coach&&<DealCoach lead={coach} onClose={()=>setCoach(null)}/>}

        {toast&&(
          <div className="toast">
            <div className="toast-t">{
               // @ts-expect-error props not typed yet
// @ts-nocheck
// @ts-check
            toast.t}</div>
            <div className="toast-s">{
               // @ts-expect-error props not typed yet
// @ts-nocheck
// @ts-check
            toast.s}</div>
          </div>
        )}
      </div>
    </>
  );
}