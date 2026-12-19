import {subtypes} from './cases'
import React,{useState,useRef,useEffect} from 'react'
import {UserRound,Layers3,ChevronDown,Clock,ArrowRight,Check} from 'lucide-react'
import './contact.css'

export function SaveHelp(){
 const [open,set]=useState(false)
 const box=useRef(null)
 useEffect(()=>{
   const close=e=>{if(!box.current?.contains(e.target))set(false)}
   document.addEventListener('pointerdown',close)
   return ()=>document.removeEventListener('pointerdown',close)
 },[])
 return <span className="saveHelp" ref={box}
   onPointerEnter={e=>{if(e.pointerType==='mouse')set(true)}}
   onPointerLeave={e=>{if(e.pointerType==='mouse'&&!box.current.contains(document.activeElement))set(false)}}
   onBlur={e=>{if(!box.current.contains(e.relatedTarget))set(false)}}
   onKeyDown={e=>{if(e.key==='Escape'){box.current.querySelector('button').focus();set(false)}}}>
   <button type="button" aria-label="작업물 저장과 회원가입 안내" aria-expanded={open} onClick={e=>set(e.detail&&e.nativeEvent.pointerType==='mouse'?true:!open)}>?</button>
   {open&&<span className="savePop"><span>
     <strong>작업물을 저장하고 싶으신가요?</strong>
     <small>이 브라우저에만 저장돼요. 다른 기기에는 동기화되지 않아요.</small>
     <a href="https://www.miricanvas.com/ko" target="_blank" rel="noopener noreferrer">회원가입하러 가기 <ArrowRight size={15}/></a>
   </span></span>}
 </span>
}

function Heading({icon,title,children}){
 return <div className="contactTitle"><span>{icon}</span><div><h2>{title}</h2><p>{children}</p></div></div>
}
export default function InquiryPage({onHome,references}){
 const [mode,choose]=useState('category')
 const [kind,setKind]=useState(references[0]?.type||'')
 const [sub,setSub]=useState(references[0]?.subtype||'')
 const [done,finish]=useState(false)
 const [policy,show]=useState(false)
 const [other,write]=useState('')
 return <main className="singleContact">
  {done?<div className="confirmDemo"><Check size={38}/><h1>문의 내용 확인 완료</h1><p>시안에서는 입력한 정보가 실제로 전송되지 않습니다.</p><button onClick={onHome}>홈으로 돌아가기</button></div>:
  <form onSubmit={e=>{e.preventDefault();finish(true);window.scrollTo(0,0)}}>
    <div className="contactIntro"><b>CONTACT</b><h1>프로젝트 문의</h1><p>프로젝트 관련 정보를 알려주시면, 미리캔버스가 맞춤형으로 상담해 드립니다.</p></div>
    <section>
       {references.length>0&&<div className="refs"><b>참고 프로젝트 {references.length}건</b>{references.map(w=><div key={w.id}><input type="hidden" name="reference" value={w.id}/>{w.name} · {w.subtype}</div>)}</div>}
      <Heading icon={<Layers3/>} title="프로젝트 정보">필요한 디자인과 프로젝트 계획을 알려주세요.</Heading>
      <div className="contactLine"><b id="designLabel">디자인 유형 *</b>
        <div className="designChoices" role="radiogroup" aria-labelledby="designLabel">
         <div className="choice">
           <input type="radio" name="design" aria-label="디자인 분류 선택하기" checked={mode==='category'} onChange={()=>choose('category')}/>
           <select name="category" aria-label="디자인 분류" value={kind} required={mode==='category'} onFocus={()=>choose('category')} onChange={e=>{choose('category');setKind(e.target.value);setSub("")}}>
            <option value="">디자인 분류 선택하기</option>
            {Object.keys(subtypes).map(t=><option key={t}>{t}</option>)}
           </select><ChevronDown size={18}/>
         </div>
         {kind&&mode==='category'&&<div className="choice"><select name="subtype" aria-label="세부 작업물 유형" value={sub} onChange={e=>setSub(e.target.value)}><option value="">세부 유형 선택 (선택)</option>{subtypes[kind].map(t=><option key={t}>{t}</option>)}</select><ChevronDown size={18}/></div>}
         {[['other','기타','직접 입력해 주세요.'],['unknown','잘 모르겠어요 (미정)','상담을 통해 함께 정하고 싶어요.']].map(([id,title,desc])=><label className="choice" key={id}>
           <input type="radio" name="design" checked={mode===id} onChange={()=>choose(id)}/><span>{title}<small>{desc}</small></span>
         </label>)}
         {mode==='other'&&<input value={other} onChange={e=>write(e.target.value)} required pattern=".*\S.*" aria-label="기타 디자인 유형" placeholder="필요한 디자인 유형을 적어주세요."/>}
        </div>
      </div>
      <details className="extraInfo"><summary><span>프로젝트 세부 정보 <em>(선택)</em><small>일정, 예산 등 정해진 내용이 있다면 입력해 주세요.</small></span><ChevronDown/></summary>
        <label className="contactLine">프로젝트 목적<select defaultValue=""><option value="">선택해 주세요</option>{['브랜드 홍보','프로모션','행사·팝업','매장 운영','기타'].map(t=><option key={t}>{t}</option>)}</select></label>
        <label className="contactLine">필요한 작업물<input placeholder="예: 신제품 홍보용 리플렛"/></label>
        <label className="contactLine">예상 수량<input placeholder="예: 지점별 1종, 총 50종"/></label>
        <label className="contactLine">희망 일정<input type="date"/></label>
        <label className="contactLine">예상 예산<input placeholder="예: 300만 원 내외"/></label>
        <label className="contactLine">프로젝트 내용<textarea defaultValue={references.map(w=>'참고 프로젝트: '+w.name+' ('+w.subtype+')').join('\n')} rows="4" placeholder="목표나 참고할 사항을 적어주세요."/></label>
      </details>
    </section>
    <section>
     <Heading icon={<UserRound/>} title="고객 정보">프로젝트 상담을 위해 기본 정보를 입력해 주세요.</Heading>
     {['기업·기관명','담당자명','이메일','연락처'].map((label,i)=><label className="contactLine" key={label}><span>{label} {i===3?<em>(선택)</em>:'*'}</span><input required={i!==3} type={['text','text','email','tel'][i]} autoComplete={['organization','name','email','tel'][i]} placeholder={['기업 또는 기관명을','담당자 이름을','이메일 주소를','휴대폰 번호를'][i]+' 입력해 주세요.'}/></label>)}
     <div className="privacy"><label><input type="checkbox" required/><span>개인정보 수집 및 이용에 동의합니다. *<small>프로젝트 상담을 위해 개인정보를 수집 및 이용합니다.</small></span></label>
      <button type="button" aria-expanded={policy} onClick={()=>show(!policy)}>{policy?'접기':'자세히 보기'} <ChevronDown size={16}/></button>
      {policy&&<p>상담 및 회신에 필요한 항목은 기업·기관명, 담당자명, 이메일입니다. 연락처는 선택 사항입니다. 이 시안에서는 입력 내용을 서버에 전송하거나 저장하지 않습니다.</p>}
     </div>
    </section>
    <button className="sendContact">문의 제출하기 <ArrowRight size={20}/></button>
    <footer><b><Clock size={18}/> 예상 회신 기간 안내</b>문의하신 내용은 영업일 기준 1~2일 이내에 회신드릴 예정입니다.</footer>
  </form>}
 </main>
}
