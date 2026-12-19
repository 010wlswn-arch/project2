// Supervised nearest-neighbour retrieval with character n-gram TF-IDF.
// Replace these labeled examples alongside the sample catalog.
import {allWorkSamples} from './cases'
const examples={
 brochure:['학교나 공공기관에서 배포할 소개 책자','회사소개서 기업 브로셔 브로슈어 제작','사업 보고서 리플렛 인쇄','행사장에서 나눠줄 종이 안내 자료'],
 'seasonal-campaign':['카페 매장용 포스터','크리스마스 시즌 음료 홍보','디저트 메뉴판 신메뉴 출시','식음료 매장 프로모션 포스터 인쇄'],
 'brand-web':['화장품 브랜드 홈페이지 개편','모바일 웹사이트 상세페이지','제품 판매용 랜딩 페이지','뷰티 쇼핑몰 PC 모바일 디자인'],
 launch:['신제품 출시 홍보물','신상품 론칭 온라인 광고 배너','뷰티 스킨케어 제품 홍보','신제품을 알릴 광고 이미지'],
 event:['팝업 스토어 행사 안내','오프라인 이벤트 현수막','전시회 부스 박람회 배너','공간 판촉물 굿즈 POP'],
 store:['프랜차이즈 지점별 브랜드 통일','매장 운영 명함과 패키지','가맹점 로고 브랜드 가이드','여러 매장에서 사용할 인쇄 소품'],
 sale:['인스타그램 할인 이벤트','SNS 카드뉴스 피드 스토리','쇼핑몰 할인 세일 프로모션','소셜 미디어에 올릴 홍보 콘텐츠']
}
function grams(value){
 const s=value.toLowerCase().replace(/[^가-힣a-z0-9]/g,'')
 const map=new Map()
 for(const n of [2,3,4])for(let i=0;i+n<=s.length;i++){
   const term=s.slice(i,i+n)
   map.set(term,(map.get(term)||0)+1)
 }
 return map
}
const corpus=allWorkSamples.flatMap(w=>[...(examples[w.id]||[]),w.name,w.type+' '+w.subtype,w.purpose+' '+w.sector].map(reason=>({id:w.id,reason,terms:grams(reason)})))
const df=new Map()
for(const {terms} of corpus) for(const key of terms.keys())df.set(key,(df.get(key)||0)+1)
function vector(terms){
 const m=new Map()
 let sum=0
 for(const [k,count] of terms){
  if(!df.has(k))continue
  const weight=(1+Math.log(count))*(1+Math.log((corpus.length+1)/(1+df.get(k))))
  m.set(k,weight);sum+=weight*weight
 }
 for(const [k,n] of m)m.set(k,n/Math.sqrt(sum))
 return m
}
const training=corpus.map(row=>({...row,v:vector(row.terms)}))
export function recommend(input){
 const q=vector(grams(input)),best=new Map()
 for(const {id,v,reason} of training){
  let sim=0
  for(const [k,x] of q)sim+=x*(v.get(k)||0)
  if(sim>0.09&&sim>(best.get(id)?.sim||0))best.set(id,{sim,reason})
 }
 return best
}
