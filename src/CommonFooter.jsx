import React from 'react'
import './footer.css'
const urls={"8":"https://www.miricanvas.com/ko/templates","9":"https://www.miricanvas.com/ko/template/presentation","13":"https://www.miricanvas.com/ko/template/detail_page","14":"https://www.miricanvas.com/ko/template/youtube_thumb","24":"https://www.miricanvas.com/ko/features/ai-presentation-maker","25":"https://www.miricanvas.com/ko/miricle/ai_poster","26":"https://www.miricanvas.com/ko/features/image-generator","27":"https://www.miricanvas.com/ko/features/video-generator","28":"https://www.miricanvas.com/ko/features/character-maker","29":"https://www.miricanvas.com/ko/features/illustration-generator","30":"https://www.miricanvas.com/ko/features/icon-maker","31":"https://www.miricanvas.com/ko/features/logo-maker","32":"https://www.miricanvas.com/ko/features/background-generator","33":"https://www.miricanvas.com/ko/template/card_news","34":"https://www.miricanvas.com/ko/template/general_document_ver","35":"https://www.miricanvas.com/ko/template/logo","36":"https://www.miricanvas.com/ko/template/youtube_video_full","37":"https://www.miricanvas.com/ko/template/instagram_feed","38":"https://www.miricanvas.com/ko/pricing","39":"https://www.miricanvas.com/s/9545","40":"https://www.miricanvas.com/edu/main","41":"https://help.miricanvas.com/hc/ko","42":"https://www.miricanvas.com/ko/sitemap","43":"https://www.miricanvas.com/s/739","44":"https://www.miricanvas.com/s/740","45":"https://www.miricanvas.com/s/119","46":"https://miridih.career.greetinghr.com/","47":"https://www.miricanvas.com/page/contributor/"}
const sections=[
 ['기능',[24,25,26,27,28,29,30,31,32,42],'AI 프레젠테이션|AI 포스터|AI 이미지|AI 영상|AI 캐릭터|AI 일러스트|AI 아이콘|AI 로고|AI 배경|더보기'],
 ['인기 템플릿',[8,9,33,34,13,35,14,36,37,8],'템플릿 전체 보기|프레젠테이션|카드뉴스|문서 서식|상세페이지|로고|유튜브 썸네일|유튜브 동영상|인스타그램 피드|더보기'],
 ['서비스 정보',[38,39,40,41,42],'요금제|기업용 Pro|교육용 Pro|헬프센터|사이트맵']
]
function links(ids,labels){
 return labels.split('|').map((label,i)=><a key={label} href={urls[ids[i]]} target="_blank" rel="noopener noreferrer">{label}</a>)
}
export default function CommonFooter(){
 return <footer className="mcBottom"><div className="mcInner">
 <div className="mcColumns"><div className="mcInfo">
 <strong>(주)미리디</strong>
 <p>대표: 강창석　│　사업자 등록번호: 113-86-21886<br/>
 통신판매번호: 2019-서울구로-0855호　│　<a href="https://www.ftc.go.kr/bizCommPop.do?wrkr_no=1138621886" target="_blank" rel="noreferrer">사업자번호 조회</a><br/>
 서울시 구로구 디지털로31길 12 태평양물산 8층 미리디 (우편번호 08380)<br/>
 이메일: <a href="mailto:miricanvas@miridih.com">miricanvas@miridih.com</a>　│　고객센터: <a href="tel:18007848">1800-7848</a><br/>
 © MIRI D.I.H All rights reserved.</p>
 <img src="/community.webp" width="292" height="115" alt="미리캔버스 SNS 채널 및 ISMS-P, ISO 27001, ISO 27701 인증"/>
 </div>
 {sections.map(([name,ids,labels])=><nav key={name} aria-label={name}><strong>{name}</strong>{links(ids,labels)}</nav>)}</div>
 <div className="mcPolicies">{links([43,44,45,39,46,47],'이용약관|개인정보 처리 방침|라이선스 정책|Enterprise|채용|기여자 모집')}
 <select aria-label="미리캔버스 언어별 사이트" value="ko" onChange={e=>window.open('https://www.miricanvas.com/'+e.target.value,'_blank','noopener,noreferrer')}><option value="ko">한국어</option><option value="en">English</option><option value="ja">日本語</option></select>
 </div></div></footer>
}
