import React,{useState,useEffect} from 'react'
import {Bookmark,X,ArrowRight} from 'lucide-react'
export const SavedCount=React.createContext(0)
export function Badge(){
 const n=React.useContext(SavedCount)
 return <>{n>0&&<span className="heartBadge" aria-hidden="true">{n}</span>}<span className="savedTip" aria-hidden="true">저장한 프로젝트 모아보기</span></>
}
export function Toast({event,close,show}){
 const [hover,hold]=useState(false)
 useEffect(()=>{
  if(!event||hover)return
  const t=setTimeout(()=>close(null),4800)
  return ()=>clearTimeout(t)
 },[event,hover,close])
 if(!event)return null
 return <div className="saveToast" onMouseEnter={()=>hold(true)} onMouseLeave={()=>hold(false)} onFocus={()=>hold(true)} onBlur={()=>hold(false)} onKeyDown={e=>{if(e.key==='Escape')close(null)}}>
 <span role="status"><Bookmark size={18} fill={event.add?'currentColor':'none'}/>{event.add?'프로젝트를 보관함에 저장했습니다.':'보관함에서 프로젝트를 삭제했습니다.'}</span>
 {event.add&&<button onClick={()=>{close(null);show()}}>모아보기 <ArrowRight size={16}/></button>}
 <button aria-label="알림 닫기" onClick={()=>close(null)}><X size={17}/></button></div>
}
