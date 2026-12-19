import React from 'react'
import {ArrowUpRight,ArrowRight,ChevronDown} from 'lucide-react'
const topics=[
 ['작업 기간','행사일이나 출시일을 알려주세요. 작업물의 종류와 수량, 검토 일정을 바탕으로 납품 가능일을 협의합니다.'],
 ['납품 범위','온라인 게시용 이미지, 인쇄용 파일, 편집 가능한 디자인 중 필요한 형태와 규격을 알려주세요. 실제 제공 범위는 프로젝트별로 정합니다.'],
 ['수정 및 재사용','미리캔버스 편집 링크로 납품받은 디자인은 팀에서 복제하고 문구나 이미지를 바꿔 재사용할 수 있습니다. 편집 가능한 항목은 상담에서 확인해 주세요.'],
 ['인쇄 및 제작','브로슈어, 배너, 판촉물 등 실물 제작이 필요하면 비즈하우스 연계 여부를 상담할 수 있습니다. 수량과 배송 희망일을 함께 알려주세요.']
]
export default function Guide({onContact}){
 return <main className="guidePage">
 <h1>이용 안내</h1><p>디자인 의뢰 전 알아두면 좋은 내용을 모았습니다.</p>
 <h2>디자인 의뢰 과정</h2>
 <ol>{['상담 및 요청 확인','범위와 일정 협의','디자인 제작 및 검토','결과물 납품'].map((label,i)=><li key={label}><small>0{i+1}</small>{label}</li>)}</ol>
 <small>일반적인 진행 예시이며, 실제 절차는 의뢰 내용에 따라 달라질 수 있습니다.</small>
 <div className="guideTopics">{topics.map(([k,v])=><section key={k}><h3>{k}</h3><p>{v}</p></section>)}</div>
 <h2>자주 묻는 질문</h2>
 {[
 ['작업물이 정해지지 않아도 문의할 수 있나요?','디자인 유형에서 ‘잘 모르겠어요 (미정)’를 선택하세요. 목적과 활용 채널부터 함께 논의할 수 있습니다.'],
 ['여러 프로젝트를 참고해 문의하려면 어떻게 하나요?','목록이나 상세 화면에서 북마크로 저장하세요. 폴더를 열어 참고할 사례에 체크한 뒤 ‘선택한 프로젝트로 문의하기’를 누르세요.'],
 ['견적을 받으려면 무엇을 준비해야 하나요?','작업물 유형, 예상 수량과 희망 일정 중 정해진 내용만 알려주세요. 인쇄가 필요하다면 규격과 부수도 함께 적어주세요.']
 ].map(([k,v])=><details key={k}><summary>{k}<ChevronDown size={18}/></summary><p>{v}</p></details>)}
 <div className="guideLinks"><a href="https://www.miricanvas.com/v2/ko/design2/v/80450777-3e66-4a57-a26f-af76d78e036b" target="_blank" rel="noopener noreferrer">서비스 소개서 보기 <ArrowUpRight size={17}/></a><button onClick={onContact}>프로젝트 문의하기 <ArrowRight size={17}/></button></div>
 </main>
}
