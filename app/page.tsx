"use client";
import { useState } from "react";
export default function Home() {
  const [view, setView] = useState("home");
  const [index, setIndex] = useState(0);
  const matches = [
    { name: "Chanda, 24", city: "Lusaka - 2km", intent: "Serious - Marriage", values: "Faith - Family - Growth", bio: "Teacher. Loves gospel music, cooking, and honest conversations.", score: 94, img: "https://images.unsplash.com/photo-1494790108377-be9c29b29330?w=600" },
    { name: "Mutinta, 26", city: "Ndola - 5km", intent: "Serious - Relationship", values: "Loyalty - Ambition - Faith", bio: "Nurse. Gym, books, and Sunday church. I value depth over drama.", score: 91, img: "https://images.unsplash.com/photo-1531123897727-8f129e1688ce?w=600" },
    { name: "Kabwe, 27", city: "Kitwe - 8km", intent: "Marriage - Family", values: "Honesty - Hard Work - Family", bio: "Engineer. Building a business. Looking for a partner to grow with.", score: 89, img: "https://images.unsplash.com/photo-1507003211169-0a1dd7228f2d?w=600" },
  ];
  if (view === "discover") {
    const m = matches[index % matches.length];
    return (
      <div style={{minHeight:"100vh",background:"#FFF8F0",padding:16,display:"flex",flexDirection:"column",alignItems:"center"}}>
        <div style={{width:"100%",maxWidth:420,display:"flex",justifyContent:"space-between"}}><b style={{fontSize:22,color:"#8B4513"}}>TIZIBANE</b><span style={{background:"#FEF3C7",padding:"4px 12px",borderRadius:20,fontSize:13}}>5 matches today</span></div>
        <div style={{width:"100%",maxWidth:420,background:"white",borderRadius:28,overflow:"hidden",marginTop:12,boxShadow:"0 10px 30px rgba(0,0,0,0.15)"}}>
          <img src={m.img} style={{width:"100%",height:380,objectFit:"cover"}} />
          <div style={{padding:20}}><p style={{textAlign:"center", fontStyle:"italic", padding:"10px 20px"}}>Golden hour in Lusaka. Dressed like the future I'm building, and still waiting for the one who matches the vision.</p>
            <div style={{display:"flex",justifyContent:"space-between"}}><h2 style={{fontSize:22,fontWeight:"bold"}}>{m.name}</h2><span style={{background:"#DCFCE7",padding:"4px 10px",borderRadius:20,fontWeight:"bold",color:"#15803D"}}>{m.score}% Match</span></div>
            <p style={{color:"#666"}}>{m.city}</p>
            <p style={{background:"#FFFBEB",padding:12,borderRadius:12,marginTop:10}}>🎯 {m.intent}<br/>💛 {m.values}</p>
            <p style={{marginTop:10}}>"{m.bio}"</p>
            <p style={{marginTop:8,fontSize:14}}>🎤 Voice Intro: ▶️ Play 10s intro</p>
            <div style={{display:"flex",gap:16,justifyContent:"center",marginTop:16}}>
              <button onClick={()=>setIndex(index+1)} style={{width:64,height:64,borderRadius:32,background:"#F3F4F6",fontSize:26}}>✕</button>
              <button onClick={()=>setIndex(index+1)} style={{width:80,height:80,borderRadius:40,background:"#8B4513",color:"white",fontSize:30}}>❤️</button>
              <button style={{width:64,height:64,borderRadius:32,background:"#FEF3C7",fontSize:22}}>⭐</button>
            </div>
          </div>
        </div>
        <button onClick={()=>setView("home")} style={{marginTop:12,color:"#666"}}>← Back home</button>
      </div></div>
    );
  }
  return (
    <div style={{minHeight:"100vh",background:"#FFF8F0",padding:20,display:"flex",flexDirection:"column",alignItems:"center"}}>
      <h1 style={{fontSize:36,fontWeight:900,color:"#8B4513",textAlign:"center",lineHeight:1.1}}>Stop Swiping.<br/>Start Connecting.</h1>
      <p style={{textAlign:"center",color:"#666",maxWidth:420,marginTop:10}}>TIZIBANE matches you on values, intent & voice — not just photos. 5 curated matches a day. Real people. Real intentions.</p>
      <div style={{width:"100%",maxWidth:420,background:"white",borderRadius:28,padding:20,marginTop:20,boxShadow:"0 10px 30px rgba(0,0,0,0.1)"}}>
        <h2 style={{fontWeight:"bold",fontSize:20}}>Create your profile</h2>
        <input placeholder="Your name" style={{width:"100%",padding:12,border:"1px solid #ddd",borderRadius:12,marginTop:12}} />
        <input placeholder="Age - e.g. 25" style={{width:"100%",padding:12,border:"1px solid #ddd",borderRadius:12,marginTop:12}} />
        <select style={{width:"100%",padding:12,border:"1px solid #ddd",borderRadius:12,marginTop:12}}><option>What are you looking for?</option><option>Marriage</option><option>Serious Relationship</option><option>Friendship</option><option>Growth Partner</option></select>
        <select style={{width:"100%",padding:12,border:"1px solid #ddd",borderRadius:12,marginTop:12}}><option>Your top values</option><option>Faith - Family - Growth</option><option>Loyalty - Ambition - Honesty</option><option>Fun - Adventure - Freedom</option></select>
        <textarea placeholder="In 2 lines: Who are you really?" style={{width:"100%",padding:12,border:"1px solid #ddd",borderRadius:12,marginTop:12}} />
        <button onClick={()=>setView("discover")} style={{width:"100%",padding:16,background:"#8B4513",color:"white",borderRadius:12,fontWeight:"bold",fontSize:18,marginTop:16}}>Find My 5 Matches →</button
  <div style={{marginTop:24,padding:16,background:"#FFF5F5",borderRadius:12,textAlign:"center"}}>
  <h2 style={{fontSize:20,fontWeight:800}}>Meet the Founder</h2>
  <p style={{marginTop:8}}><b>Godwin Emmanuel Junior Munthali</b></p>
  <p style={{color:"#666"}}>CEO & Founder of Tizibane</p>
  <p style={{marginTop:8,fontSize:14}}>Built in Zambia, for Zambia. Tizibane helps you find real love in Lusaka, Chipata, Kitwe and across Zambia.</p>
</div>
    </div>
 </div>)</div>
);
}
