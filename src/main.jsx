import {FileText as GuideFile,ArrowUpRight as GuideArrow} from 'lucide-react';import CommonFooter from './CommonFooter';
import React, { useEffect, useMemo, useState } from 'react';
import { createRoot } from 'react-dom/client';
import { Pause, Play, ChevronLeft, ChevronRight, Building2, ArrowRight, ArrowUpRight, Bookmark, Check, ChevronDown, Heart, Layers3, RotateCcw, Search, Share2, SlidersHorizontal, Sparkles, WandSparkles, UsersRound, X } from 'lucide-react';
import './styles.css';
import InquiryPage,{SaveHelp} from './Contact.jsx';

const logoRows = [
  [
    ['samsung', '삼성'], ['lg-electronics', 'LG전자'], ['hyundai-mobis', '현대모비스'], ['sk-hynix', 'SK하이닉스'], ['kt', 'KT'], ['lotte', '롯데'], ['shinsegae', '신세계'],
    ['naver', '네이버'], ['kakao', '카카오'], ['coupang', '쿠팡'], ['baemin', '배달의민족'], ['gs-retail', 'GS리테일'], ['kyobo', '교보문고'], ['pulmuone', '풀무원'],
    ['kb', 'KB국민은행'], ['shinhan-investment', '신한투자증권'], ['hana-financial', '하나금융그룹'], ['woori-bank', '우리은행']
  ],
  [
    ['ibk', 'IBK기업은행'], ['jeil-pharm', '제일약품'], ['dorco', '도루코'], ['amway', '암웨이'], ['atomy', '애터미'], ['seoul-city', '서울특별시'], ['nts', '국세청'],
    ['mofa', '외교부'], ['korean-police', '경찰청'], ['police-agency', '경찰 기관'], ['gyeonggi-assembly', '경기도의회'], ['seocheon-council', '서천군의회'], ['gbsa', '경기도경제과학진흥원'],
    ['seoul-welfare', '서울시복지재단'], ['jungnang-culture', '중랑문화재단'], ['korea-funeral-culture', '한국장례문화진흥원'], ['coss', 'COSS']
  ]
];

function LogoTile({ logo }) {
  const [file, label] = logo;
  return (
    <div className="logo-tile" title={label}>
      <img src={`/logos/${file}.png`} alt={label} loading="lazy" />
    </div>
  );
}

function LogoMarquee({ logos, reverse = false, rowLabel }) {
  return (
    <div className={`marquee-row ${reverse ? 'marquee-row--reverse' : ''}`} aria-label={rowLabel}>
      <div className="marquee-track">
        {[0, 1].map((copy) => (
          <div className="logo-set" key={copy} aria-hidden={copy === 1}>
            {logos.map((logo) => <LogoTile key={`${copy}-${logo[0]}`} logo={logo} />)}
          </div>
        ))}
      </div>
    </div>
  );
}

import {ArrowUp,Share2 as SendLink} from 'lucide-react'
import './cases.css'
import {allWorkSamples,subtypes} from './cases'
import Guide from './Guide'
import {Folder} from 'lucide-react'
import './improved.css'
import './simple.css'
import {recommend} from './recommend'
const linkFor=id=>location.href.split('#')[0]+'#detail/'+encodeURIComponent(id)
async function copyLink(value){
 try{await navigator.clipboard.writeText(value);return true}
 catch{window.prompt('아래 주소를 복사해 주세요.',value);return false}
}
function WorkFilter({type,detail,select,sector,setSector}) {
  const [open,show]=useState('')
  const root=React.useRef(null)
  useEffect(()=>{
    function outside(e){if(!root.current?.contains(e.target))show('')}
    document.addEventListener('pointerdown',outside)
    return ()=>document.removeEventListener('pointerdown',outside)
  },[])
  return <div className="workFilter" ref={root}
    onKeyDown={e=>{if(e.key==='Escape')show('')}}
    onBlur={e=>{if(!e.currentTarget.contains(e.relatedTarget))show('')}}
    onPointerLeave={e=>{if(e.pointerType==='mouse')show('')}}>
    <div className="segment" role="group" aria-label="작업물 종류">
      {['전체',...Object.keys(subtypes)].map((key,i)=>{
        const group=i>0
        const expanded=open===key
        return <button key={key} aria-pressed={type===key} aria-expanded={group?expanded:undefined}
          onPointerEnter={e=>{if(e.pointerType==='mouse')show(group?key:'')}}
          onClick={()=>{select(key,''); show(group?key:'')}}
          onKeyDown={e=>{if(group&&e.key==='ArrowDown'){e.preventDefault();show(key);requestAnimationFrame(()=>root.current?.querySelector('.subtypes button')?.focus())}}}>
          {key}{group&&<ChevronDown size={13}/>}
        </button>
      })}
    </div>
    <select className="sectorPick" aria-label="업종" value={sector} onFocus={()=>show('')} onChange={e=>setSector(e.target.value)}><option value="">업종 전체</option>{[...new Set(allWorkSamples.map(w=>w.sector))].map(v=><option key={v}>{v}</option>)}</select>
    {open?<div className="subrow"><div className="subtypes" role="group" aria-label={open+' 상세 필터'} style={{'--offset':(Object.keys(subtypes).indexOf(open)*8+7)+'%'}}>
      {['',...subtypes[open]].map(value=><button key={value} aria-pressed={type===open&&detail===value}
        onClick={()=>{select(open,value);show('')}}>{value||open+' 전체'}</button>)}
    </div></div>:detail&&<div className="subrow"><button className="detailChip" onClick={()=>select(type,'')}>{detail}<X size={14}/></button></div>}
  </div>
}
function Artwork({ item, compact = false }) {
  if (item.image) return <img className="artwork-photo" src={item.image} alt={`${item.name} 디자인 예시`} />;
  return (
    <div className={`artwork artwork--${item.skin} ${compact ? 'artwork--compact' : ''}`} aria-label={`${item.name} 디자인 예시`}>
      <span className="artwork-orb artwork-orb--one" /><span className="artwork-orb artwork-orb--two" />
      <span className="artwork-badge">{item.badge}</span>
      <strong>{item.title}</strong>
      <small>{item.subtitle}</small>
      {item.skin === 'sale' && <span className="artwork-sticker">SALE</span>}
      {item.skin === 'launch' && <span className="artwork-bottle" />}
      {item.skin === 'event' && <span className="artwork-building"><i /><i /><i /></span>}
      {item.skin === 'store' && <span className="artwork-pages"><i /><i /><i /></span>}
    </div>
  );
}

const Quick=React.createContext(null)
function ProjectCard({ reason,item, compact = false, onClick }) {
  const {savedProjects,toggleSavedProject}=React.useContext(Quick)
  const active=savedProjects.some(v=>v.id===item.id)
  const [copied,setCopied]=useState(false)
  useEffect(()=>{if(copied){const t=setTimeout(()=>setCopied(false),2100);return()=>clearTimeout(t)}},[copied])
  return (<article className="quickTile">
    <button className={`project-card ${compact ? 'project-card--compact' : ''}`} onClick={() => onClick?.(item)} type="button">
      <Artwork item={item} compact={compact} />
      <div className="project-card-info">
        <div className="project-card-title"><strong>{item.name}</strong></div>
        <p>{item.type}　·　{item.subtype}</p>
        {reason&&<small className="whyMatch">유사 요청 · {reason}</small>}
      </div>
    </button>
    <div className="quickBtns">
      <button type="button" title={active?'저장 해제':'저장하기'} aria-label={item.name+' 저장'} aria-pressed={active} onClick={()=>toggleSavedProject(item)}><Bookmark size={18} fill={active?'currentColor':'none'}/></button>
      <button type="button" title="링크 공유" aria-label={item.name+' 링크 복사'} onClick={async()=>setCopied(await copyLink(linkFor(item.id)))}>{copied?<Check size={18}/>:<Share2 size={17}/>}</button>
    </div>
    {copied&&<span className="quickNotice" role="status">링크를 복사했습니다</span>}
  </article>
  );
}

function WorksPage({filters,setFilters, onHome, onDetail, onContact, onService, onBookmarks }) {
  const {type,detail,query,sector,order,purpose,ai,expanded}=filters
  const change=patch=>setFilters(old=>({...old,...patch}))
  const [draft,setDraft]=useState(ai)
  const [notice,tell]=useState('')
  const resetFilters=()=>{setFilters(defaults);setDraft('')}
  const active=type!=='전체'||sector||query||purpose||ai
  const rank=useMemo(()=>recommend(ai),[ai])
  const normalize=t=>t.toLowerCase().replace(/\s+/g,'')
  const matches=allWorkSamples.filter(w=>(type==='전체'||w.type===type)&&(!detail||w.subtype===detail)&&(!sector||w.sector===sector)&&(!purpose||w.purpose===purpose)&&(!query||normalize([w.name,w.type,w.subtype,w.sector,w.purpose,w.scope,w.summary,w.brand||''].join(' ')).includes(normalize(query))))
  const visibleWork=ai?matches.filter(w=>rank.has(w.id)).sort((a,b)=>rank.get(b.id).sim-rank.get(a.id).sim).slice(0,3):matches
  if(order==='name')visibleWork.sort((a,b)=>a.name.localeCompare(b.name,'ko'))
  const run=text=>{if(text.trim()){setDraft(text);change({ai:text.trim(),purpose:'',query:'',order:'default',expanded:''})}}
  const goals=['sale','launch','event','store'].map(find)
  return (
    <main className="works-screen simpleWorks">
      <div className="works-canvas">
        <PageHeader onHome={onHome} onService={onService} onWorks={() => window.scrollTo(0,0)} onContact={onContact} onBookmarks={onBookmarks} active="works" />
        <section className="listingIntro"><h1>프로젝트 사례</h1><p>기업에 필요한 디자인 사례를 만나보세요.</p></section>
        <label className="findField"><Search size={19}/><input type="search" value={query} onChange={e=>change({query:e.target.value,ai:''})} placeholder="작업물, 브랜드, 업종 등을 검색해 보세요." aria-label="사례 검색"/></label>
        <WorkFilter type={type} detail={detail} sector={sector} setSector={sector=>change({sector})} select={(type,detail)=>change({type,detail})}/>
        <section className="matchBox">
         <button className="matchHead" aria-expanded={!!expanded} onClick={()=>change({expanded:expanded?'':'1'})}><Sparkles size={22}/><strong>어떤 디자인이 필요할지 고민되시나요?</strong><span>{expanded?'접기':'맞춤 사례 찾기'}<ChevronDown size={17}/></span></button>
         {expanded&&<div className="matchPanel">
          <form onSubmit={e=>{e.preventDefault();run(draft)}}>
           <input aria-label="원하는 디자인 설명" maxLength={160} value={draft} onChange={e=>setDraft(e.target.value)} placeholder="예: 카페 신메뉴를 홍보할 포스터가 필요해요."/>
           <button disabled={!draft.trim()}><Sparkles size={16}/>AI 추천받기</button></form>
          <small>입력한 문장과 비슷한 요청을 찾아 최대 3건을 추천해요. 선택한 작업물 유형과 업종은 유지됩니다.</small>
          <div className="ideas">{['신제품 출시 홍보물','공공기관 소개 책자','카페 매장용 포스터'].map(t=><button key={t} onClick={()=>run(t)}>{t}</button>)}</div>
          <h3>제작 목적을 이미지로 선택해 보세요</h3>
          <div className="imageGoals">{goals.map(w=><button key={w.id} aria-pressed={purpose===w.purpose} onClick={()=>change({purpose:purpose===w.purpose?'':w.purpose,ai:'',query:'',expanded:''})}><img src={w.image} alt=""/>{w.purpose}</button>)}</div>
         </div>}
        </section>
        {active&&<div className="applied">{(ai||purpose)&&<button onClick={()=>{change({ai:'',purpose:''});setDraft('')}}>{ai?'AI 추천 · '+ai:purpose}<X size={15}/></button>}<button onClick={resetFilters}><RotateCcw size={14}/>초기화</button></div>}
        <div className="resultsRow"><h2 aria-live="polite">{ai?'AI 추천':active?'검색 결과':'전체 프로젝트'} <span>{visibleWork.length}</span></h2>
        <button onClick={async()=>{if(await copyLink(location.href)){tell('복사 완료');setTimeout(()=>tell(''),2200)}}}><Share2 size={16}/>{notice||'검색 결과 공유'}</button>
        <select aria-label="정렬" value={order} onChange={e=>change({order:e.target.value})}><option value="default">{ai?'관련순':'기본순'}</option><option value="name">이름순</option></select></div>
        <section className="all-work-section">
          {visibleWork.length ? <div className="all-work-grid">{visibleWork.map((item) => <ProjectCard reason={ai?rank.get(item.id)?.reason:null} item={item} key={item.name} onClick={onDetail} />)}</div> : <div className="empty-results"><p>{ai?'비슷한 사례가 없어요. 다른 표현을 쓰거나 선택한 필터를 해제해 보세요.':'조건에 맞는 사례가 없어요.'}</p><button onClick={resetFilters}>필터 초기화</button><button onClick={onContact}>프로젝트 문의하기</button></div>}<p className="sampleNote">기획용 예시이며 실제 납품 사례가 아닙니다.</p>
        </section>

      </div>
    </main>
  );
}

function PageHeader({ onHome, onService, onWorks, onContact, onBookmarks, active = '' }) {
  return (
    <header className="detail-header">
      <button className="detail-brand" onClick={onHome}><img className="miricanvas-logo" src="/logos/miricanvas-logo.svg" alt="MiriCanvas" /><span className="detail-brand-label">기업 서비스</span></button>
      <nav aria-label="주 메뉴">
        <button className={active === 'home' ? 'is-active' : ''} onClick={onHome}>홈</button>
        <button className={active === 'works' ? 'is-active' : ''} onClick={onWorks}>프로젝트 사례</button>
        <button className={active === 'guide' ? 'is-active' : ''} onClick={onService}>이용 안내</button>
        <button className={active === 'contact' ? 'is-active' : ''} onClick={onContact}>문의</button>
        <button className={`header-bookmark ${active === 'bookmarks' ? 'is-saved' : ''}`} aria-label={`저장한 프로젝트 ${React.useContext(SavedCount)}개 보기`} aria-current={active === 'bookmarks' ? 'page' : undefined} onClick={onBookmarks}><Folder size={20} fill={active === 'bookmarks' ? 'currentColor' : 'none'} /><span className="folderText">저장한 프로젝트</span><Badge/></button>
      </nav>
    </header>
  );
}

function BookmarksPage({onAsk, onHome, onService, onWorks, onContact, onBookmarks, savedItems, onToggleSaved, onDetail }) {

  const [selectedIds, setSelectedIds] = useState([]);
  const [selectedType, setSelectedType] = useState('전체');
  const [showExtraFilters, setShowExtraFilters] = useState(false);
  const [notice, setNotice] = useState('');
  const types = ['전체', ...new Set(savedItems.map((item) => item.type).filter(Boolean))];
  useEffect(()=>{if(!types.includes(selectedType))setSelectedType('전체')},[savedItems,selectedType])
  const filteredItems = selectedType === '전체' ? savedItems : savedItems.filter((item) => item.type === selectedType);
  const toggleSelection = (id) => setSelectedIds((current) => current.includes(id) ? current.filter((savedId) => savedId !== id) : [...current, id]);

  const shareItems = async (items) => {
    if (!items.length) return;
    const text=items.map(item=>item.name+' — '+linkFor(item.id)).join('\n')
    if(await copyLink(text))setNotice('작업물 링크를 복사했습니다.')
    window.setTimeout(() => setNotice(''), 2600);
  };

  const picked=savedItems.filter(w=>selectedIds.includes(w.id))
  const chosen=picked.length?picked:savedItems
  const allShown=filteredItems.length>0&&filteredItems.every(w=>selectedIds.includes(w.id))
  const toggleAll=()=>setSelectedIds(ids=>allShown?ids.filter(id=>!filteredItems.some(w=>w.id===id)):[...new Set([...ids,...filteredItems.map(w=>w.id)])])

  return (
    <main className="bookmark-screen">
      <PageHeader onHome={onHome} onService={onService} onWorks={onWorks} onContact={onContact} onBookmarks={onBookmarks} active="bookmarks" />
      <div className="bookmark-container">
        <div className="bookmark-intro">
          <div><span className="detail-section-label">BOOKMARKS</span><h1>저장한 프로젝트</h1><p>체크박스로 원하는 프로젝트를 골라 공유하거나 문의해 보세요.</p></div>
          {notice && <span className="bookmark-notice" role="status">{notice}</span>}
        </div>

        <section className="saved-panel" aria-label="저장한 프로젝트">
          <div className="saved-panel-heading">
            <h2>전체 작업물 <span className="saved-count"><Bookmark size={13} fill="currentColor" /> {savedItems.length}</span><SaveHelp/></h2>
            <div className="saved-panel-actions">
              <button className="button-secondary" disabled={!chosen.length} onClick={()=>shareItems(chosen)}><Share2 size={15}/>{picked.length?'선택 공유':'전체 공유'}</button>
              <button className="askSelected" disabled={!chosen.length} onClick={()=>onAsk(chosen.map(w=>w.id))}>{picked.length?'선택한 프로젝트로 문의하기':'전체 프로젝트로 문의하기'} <ArrowRight size={16}/></button>
            </div>
          </div>
          {savedItems.length>0 ? <>
            <div className="quickSelect"><label><input type="checkbox" checked={allShown} onChange={toggleAll}/>{selectedType==='전체'?'전체 선택':'현재 유형 전체 선택'}</label>
            <span aria-live="polite">{picked.length?picked.length+'건 선택됨':'선택하지 않으면 저장한 전체 '+savedItems.length+'건을 사용합니다.'}</span>
            {picked.length>0&&<button onClick={()=>setSelectedIds([])}>선택 해제</button>}</div>
            <div className="saved-filter-box">
              <div className="saved-filter-title"><strong>작업물 유형 필터</strong><button onClick={() => setShowExtraFilters(!showExtraFilters)}><SlidersHorizontal size={14} /> {showExtraFilters ? '필터 닫기' : '세부 필터'}</button></div>
              <div className="saved-filter-chips">
                {types.map((type) => <button key={type} className={selectedType === type ? 'is-active' : ''} onClick={() => setSelectedType(type)}>{type}</button>)}
              </div>
              {showExtraFilters && <p className="saved-filter-hint">작업물 유형을 선택하면 저장 목록에만 적용됩니다.</p>}
            </div>
            {filteredItems.length ? <div className="saved-grid">
              {filteredItems.map((item) => {
                const selected = selectedIds.includes(item.id);
                return <article className={`saved-card ${selected ? 'is-selected' : ''}`} key={item.id}>
                  {<button className={`saved-checkbox ${selected ? 'is-checked' : ''}`} aria-label={`${item.name} ${selected ? '선택 해제' : '선택'}`} aria-pressed={selected} onClick={() => toggleSelection(item.id)}>{selected && <Check size={13} />}</button>}
                  <button className="saved-card-image" onClick={() => onDetail(item)} aria-label={item.name+' 상세 보기'}><img src={item.image} alt={`${item.name} 디자인 예시`} /></button>
                  {<button className="saved-heart" aria-label={`${item.name} 저장 해제`} onClick={() => {setSelectedIds(ids=>ids.filter(id=>id!==item.id));onToggleSaved(item)}}><Bookmark size={17} fill="currentColor" /></button>}
                  <button className="saved-card-info" onClick={() => onDetail(item)}><strong>{item.name}</strong><span>{item.customer} · {item.meta || `${item.purpose} · ${item.type}`}</span></button>
                  <div className="saved-card-tags"><span>{item.type}</span>{item.purpose && <span>{item.purpose}</span>}</div>
                </article>;
              })}
            </div> : <div className="saved-empty-filter">선택한 작업물 유형의 저장한 사례가 없습니다.</div>}
          </> : <div className="saved-empty"><Bookmark size={24} /><p>아직 저장한 프로젝트가 없어요.<br />상세 화면에서 링크 공유 옆 북마크를 눌러 모아보세요.</p><button onClick={onWorks}>작업물 보러 가기</button></div>}
        </section>

      </div>
    </main>
  );
}

function Wire({children}){
 return <div className="wire"><span>{children}</span></div>
}
function ProjectDetail({item:w,isBookmarked,onToggleBookmark,onDetail,...nav}){
 const [open,setOpen]=useState(false),[answer,setAnswer]=useState(''),[copied,setCopied]=useState(false)
 const related=allWorkSamples.filter(x=>x.id!==w.id)
 const score=x=>Number(x.type===w.type)*3+Number(x.sector===w.sector)*2+Number(x.purpose===w.purpose)
 const questions=[
 ['무엇을 의뢰할 수 있나요?',w.scope+' 구성을 참고해 문의해 보세요. '+w.summary],
 ['작업 기간과 비용은 어떻게 정하나요?','필요한 수량과 규격, 희망 일정을 알려주시면 상담에서 범위와 견적을 확인할 수 있어요. 미정인 항목은 비워두세요.'],
 ['납품 후 수정할 수 있나요?','미리캔버스 편집 링크로 납품받으면 팀에서 문구나 이미지를 바꿔 재사용할 수 있어요. 편집 가능한 범위와 인쇄용 파일은 상담에서 확인해 주세요.']
 ]
 return <><PageHeader {...nav} active="works"/>
 <main className="caseBody" onKeyDown={e=>{if(e.key==='Escape')setOpen(false)}}>
 <div className="caseBar"><button onClick={nav.onWorks}><ChevronLeft size={16}/>프로젝트 사례</button>
 <button className="caseHeart" title={isBookmarked?'저장 해제':'저장하기'} aria-label="작업물 저장하기" aria-pressed={isBookmarked} onClick={()=>onToggleBookmark(w)}><Bookmark size={20} fill={isBookmarked?'currentColor':'none'}/></button>
 <button onClick={async()=>setCopied(await copyLink(linkFor(w.id)))}><SendLink size={16}/>{copied?'복사 완료':'링크 공유'}</button></div>
 <div className="caseHero">
 <Wire>대표 이미지</Wire>
 <section><span className="sampleFlag">기획용 예시</span><h1>{w.name}</h1><p>{w.summary}</p>
 <dl>{[['업종',w.sector],['제작 목적',w.purpose],['작업물',w.subtype],['제작 범위',w.scope],['작업 기간',w.duration],['납품 방식',w.delivery]].map(([k,v])=>v&&<div key={k}><dt>{k}</dt><dd>{v}</dd></div>)}</dl>
 <button className="caseAction" onClick={nav.onContact}>이 사례로 문의하기 <ArrowRight size={17}/></button></section></div>
 <section className="wireContent"><h2>프로젝트 상세</h2>
 <Wire>작업물 이미지 01 · {w.subtype}</Wire>
 <p>{w.scope}</p>
 <Wire>작업물 이미지 02 · 적용 예시</Wire></section>
 <h2>관련 프로젝트</h2><div className="caseRelated">{related.sort((a,b)=>score(b)-score(a)).slice(0,3).map(x=><button key={x.id} onClick={()=>onDetail(x)}><Wire>썸네일</Wire><strong>{x.name}<GuideArrow size={18}/></strong></button>)}</div>
 <section className="wireAsk"><b>비슷한 프로젝트를 준비하고 계신가요?</b><button className="caseAction" onClick={nav.onContact}>프로젝트 문의하기 <ArrowRight size={16}/></button></section>
 <div className="caseTools">
 {open&&<aside aria-label="AI 질문 미리보기"><button className="caseClose" aria-label="닫기" onClick={()=>setOpen(false)}>×</button><b>AI 질문 · 미리보기</b><p>자주 묻는 질문을 선택해 보세요.<br/>미리 작성한 답변을 보여드려요.</p>
 {questions.map(([q,a])=><button key={q} onClick={()=>setAnswer(a)}>{q}</button>)}<p aria-live="polite">{answer}</p><button onClick={nav.onContact}>담당자에게 문의하기 →</button></aside>}
 <button title="AI 질문" aria-label="AI 질문" aria-expanded={open} onClick={()=>setOpen(!open)}>?</button>
 <button title="맨 위로" aria-label="맨 위로" onClick={()=>window.scrollTo({top:0,behavior:matchMedia('(prefers-reduced-motion: reduce)').matches?'instant':'smooth'})}><ArrowUp/></button>
 <button className="floatSaved" aria-label={`저장한 프로젝트 ${React.useContext(SavedCount)}개 보기`} onClick={nav.onBookmarks}><Folder/><Badge/></button>
 </div></main></>
}

function Featured({onDetail,onWorks}) {
  const items = allWorkSamples
  const [index,change] = useState(0)
  const [motion,move] = useState(0)
  const [paused,pause] = useState(()=>matchMedia('(prefers-reduced-motion: reduce)').matches)
  const [focus,setFocus] = useState(false)
  const finish = React.useCallback(()=>{
    if (!motion) return
    change(i=>(i+motion+items.length)%items.length)
    move(0)
  },[motion,items.length])
  useEffect(()=>{
    if(motion){
      const t=setTimeout(finish,matchMedia('(prefers-reduced-motion: reduce)').matches?0:1100)
      return ()=>clearTimeout(t)
    }
    if(paused||focus)return
    const t=setTimeout(()=>move(1),1050)
    return ()=>clearTimeout(t)
  },[index,motion,paused,focus,finish])
  return <section className="featured section-wrap" id="work">
    <div className="featureHeading"><h2>대표 프로젝트 사례 <small className="sampleFlag">예시</small></h2>
      <div className="controls">
        <button aria-label="이전 사례" onClick={()=>!motion&&move(-1)}><ChevronLeft/></button>
        <button aria-label={paused?'자동 재생':'일시 정지'} onClick={()=>pause(!paused)}>{paused?<Play/>:<Pause/>}</button>
        <button aria-label="다음 사례" onClick={()=>!motion&&move(1)}><ChevronRight/></button>
      </div>
    </div>
    <div className="viewport" onFocus={()=>setFocus(true)} onBlur={()=>setFocus(false)}>
      <div className="reel" onTransitionEnd={e=>{if(e.target===e.currentTarget&&e.propertyName==='transform')finish()}} style={{transform:'translateX('+(-100*(1+motion))+'%)',transition:motion?'transform .9s cubic-bezier(.45,0,.16,1)':'none'}}>
      {[-1,0,1,2,3].map(n=>{
        const item=items[(index+n+items.length)%items.length]
        return <button key={item.id} className="slide" onClick={()=>onDetail(item)} tabIndex={n<0||n>2?-1:0}>
          <img src={item.image} alt=""/><strong>{item.name}<ArrowUpRight size={19}/></strong>
        </button>
      })}
      </div>
    </div>
    <button className="moreWorks" onClick={onWorks}>전체 사례 보기 <ArrowRight size={18}/></button>
  </section>
}

const defaults={expanded:'',ai:'',type:'전체',detail:'',sector:'',purpose:'',query:'',order:'default'}
const find=id=>allWorkSamples.find(x=>x.id===id)
function parseFilters(){
 const params=new URLSearchParams(location.hash.split('?')[1]||'')
 return Object.fromEntries(Object.entries(defaults).map(([k,v])=>[k,params.get(k)||v]))
}
function projectHash(filters){
 const q=new URLSearchParams(Object.entries(filters).filter(([k,v])=>defaults[k]!==v)).toString()
 return 'projects'+(q?'?'+q:'')
}
import {Badge,Toast,SavedCount} from './SaveUX'
function App(){
 const [notice,setNotice]=useState(null)
 const [hash,setHash]=useState(location.hash.slice(1))
 const page=hash.split(/[/?]/)[0]||'home'
 const [filters,setFilters]=useState(parseFilters)
 const selectedProject=find(hash.split('/')[1])||allWorkSamples[0]
 const [savedProjects,setSavedProjects]=useState(()=>{
   try {
     const ids=JSON.parse(localStorage.getItem('miri-hearts-v1')||'[]')
     return ids.map(find).filter(Boolean)
   } catch {return []}
 })
 useEffect(()=>{try{localStorage.setItem('miri-hearts-v1',JSON.stringify(savedProjects.map(x=>x.id)))}catch{}},[savedProjects])
 const position=React.useRef(0)
 useEffect(()=>{const old=history.scrollRestoration;history.scrollRestoration='manual';return()=>{history.scrollRestoration=old}},[])
 const navigate=next=>{if(location.hash!=='#'+next)location.hash=next;else window.scrollTo(0,0)}
 useEffect(()=>{
 const sync=()=>{const h=location.hash.slice(1);setHash(h);if(h.startsWith('projects'))setFilters(parseFilters())}
 window.addEventListener('hashchange',sync);return()=>window.removeEventListener('hashchange',sync)
 },[])
 useEffect(()=>{
 if(page==='projects')history.replaceState(null,'','#'+projectHash(filters))
 },[filters,page])
 React.useLayoutEffect(()=>{
 if(hash==='service')document.getElementById('service')?.scrollIntoView()
 else window.scrollTo({top:page==='projects'?position.current:0,behavior:'instant'})
 },[hash])
 const goToService=()=>hash==='service'?document.getElementById('service')?.scrollIntoView():navigate('service')
 const goToDetail=item=>{if(page==='projects')position.current=scrollY;navigate('detail/'+item.id)}
  const toggleSavedProject = (item) => {
    if (!item?.id) return;
    setNotice({add:!savedProjects.some(x=>x.id===item.id)})
    setSavedProjects((current) => current.some((saved) => saved.id === item.id)
      ? current.filter((saved) => saved.id !== item.id)
      : [...current, item]);
  };
  const goToBookmarks = () => navigate('bookmarks');
  const commonNavigation = { onHome: () => navigate('home'), onService: () => navigate('guide'), onWorks: () => navigate(projectHash(filters)), onContact: () => navigate('contact'), onBookmarks: goToBookmarks };

  useEffect(()=>setNotice(null),[hash])
  return <SavedCount.Provider value={savedProjects.length}>
    <Quick.Provider value={{savedProjects,toggleSavedProject}}><Screens {...{page,hash,filters,setFilters,commonNavigation,goToDetail,selectedProject,savedProjects,toggleSavedProject,navigate}}/></Quick.Provider>
    {notice&&<Toast event={notice} close={setNotice} show={goToBookmarks}/>}
  </SavedCount.Provider>
}
function Screens({page,hash,filters,setFilters,commonNavigation,goToDetail,selectedProject,savedProjects,toggleSavedProject,navigate}){
  if(page==='guide') return <><PageHeader {...commonNavigation} active="guide"/><Guide onContact={commonNavigation.onContact}/></>
  if (page === 'projects') return <WorksPage filters={filters} setFilters={setFilters} {...commonNavigation} onDetail={goToDetail} />;
  if (page === 'detail') return <ProjectDetail key={selectedProject.id} {...commonNavigation} onDetail={goToDetail} onContact={()=>navigate('contact/'+selectedProject.id)} item={selectedProject} isBookmarked={savedProjects.some((saved) => saved.id === selectedProject?.id)} onToggleBookmark={toggleSavedProject} />;
  if (page === 'contact') return <><PageHeader {...commonNavigation} active="contact"/><InquiryPage key={hash} references={[...new Set((hash.split('/')[1]||'').split(','))].map(find).filter(Boolean)} onHome={commonNavigation.onHome}/></>;
  if (page === 'bookmarks') return <BookmarksPage onAsk={ids=>navigate('contact/'+ids.join(','))} {...commonNavigation} savedItems={savedProjects} onToggleSaved={toggleSavedProject} onDetail={goToDetail} />;

  return (
    <>
      <PageHeader {...commonNavigation} active="home" />

      <main id="home">
        <section className="paper"><div className="section-wrap">
            <b>기업 소개</b>
            <h1><span>미리디</span>를 소개합니다</h1>
            <p>누구나 디자인으로 세상과 소통할 수 있도록<br/>미리디는 미리캔버스와 비즈하우스를 통해<br/>여러분의 아이디어를 현실로 만듭니다.</p>
          </div></section>
        <section className="intro section-wrap" id="service">
          <h2>기업 서비스 소개</h2>
          <div className="service-grid">
            <article className="service-card">
              <span className="service-icon"><UsersRound size={22} /></span>
              <span className="service-index">01</span>
              <h3>디자인 협업 지원</h3>
              <p>기업의 디자인 협업을 간편하게 지원합니다.</p>
            </article>
            <article className="service-card">
              <span className="service-icon"><Layers3 size={22} /></span>
              <span className="service-index">02</span>
              <h3>브랜드 콘텐츠 제작</h3>
              <p>브랜드에 맞는 다양한 콘텐츠를 제작합니다.</p>
            </article>
            <article className="service-card">
              <span className="service-icon"><Building2 size={22} /></span>
              <span className="service-index">03</span>
              <h3>조직 맞춤 활용</h3>
              <p>다양한 규모와 환경의 조직 맞춤 활용 방법을 살펴봅니다.</p>
            </article>
          </div>
        <a className="guideLink" href="https://www.miricanvas.com/v2/ko/design2/v/80450777-3e66-4a57-a26f-af76d78e036b" target="_blank" rel="noopener noreferrer"><GuideFile size={19}/>서비스 소개서 보기<GuideArrow size={18}/></a>
        </section>

        <section className="clients" aria-labelledby="clients-title">
          <div className="section-wrap clientTitle"><h2 id="clients-title">많은 기업이 미리캔버스를 활용하고 있습니다</h2><p>다양한 규모의 기업이 미리캔버스로 더 효율적인 디자인 업무를 경험하고 있습니다.</p></div>
          <div className="marquees">
            <LogoMarquee logos={logoRows[0]} rowLabel="기업 로고 자동 스크롤 첫 번째 줄" />
            <LogoMarquee logos={logoRows[1]} reverse rowLabel="기업 및 기관 로고 자동 스크롤 두 번째 줄" />
          </div>
          <button className="offer section-wrap" onClick={commonNavigation.onContact}><small>EVENT</small>미리캔버스 기업 고객 특별 혜택 <ArrowRight/></button>
        </section>
        <Featured onDetail={goToDetail} onWorks={commonNavigation.onWorks}/>
      </main>


    </>
  );
}

createRoot(document.getElementById('root')).render(<><App /><CommonFooter /></>);
