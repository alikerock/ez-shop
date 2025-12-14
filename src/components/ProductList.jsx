import styles from "./ProductList.module.css";
import ProductCard from "./ProductCard";
import { useState, useEffect, useMemo } from "react";


function ProductList({onAddToCart}) {
  
  // const test = useState('기본값');
  const [products, setProduct] = useState([]); // '' true []
  const [error, setError] = useState('');
  const [loading, setLoading] = useState(true); //스켈레토 UI
  const [pagenum, setPagenum] = useState(1);

  //필터용 변수
  const [category, setCategory] = useState('all');
  const [brand, setBrand] = useState('all');
  const [priceKey, setPriceKey] = useState('all');
  const [sortKey, setSortKey] = useState('new');

  const PRICE_RANGES = [
    {key: 'all', label:'전체'},
    {key: 'under10', label:'10만원 이하'},
    {key: '10to50', label:'10-50만원'},
    {key: 'over50', label:'50만원 이상'}
  ]
  const SORT_OPTIONS = [
    {key: 'priceAsc', label:'낮은 가격순'},
    {key: 'priceDesc', label:'높은 가격순'},
    {key: 'new', label:'최신순'}
  ]

  useEffect(() => {
    let alive = true;
    // console.log('상품목록 컴포넌트 실행');

    //상품정보를 요청, 변수 product 할당
    
    (async ()=>{
      try{
        //스켈레톤 UI 출력
        setLoading(true);
      //할일
        const res = await fetch('https://dummyjson.com/products/?limit=50');        
        if(!res.ok) throw new Error('상품을 불러오지 못했습니다.');
        const data = await res.json(); //json 형식 -> object 변환
        if(alive) setProduct(data.products ?? {});
      } catch(e){
        //오류시 할일
        setError(e.message || '에러가 발생했습니다.');
      } finally{
      //무조건 할일
        setLoading(false);
      }
    })();
    return () => {
      //unmount 시 할일     
      alive = false; 
    };
  }, []);

  // console.log(loading);
  // console.log(products);

  //카테고리, 브랜드 조회
  const categories = ['all',...new Set(products.map(p=>p.category))];

  const brands = ['all',...new Set(products.map(p=>p.brand).filter(Boolean))];
  // console.log(brands);

  //필터링
  const filtered = useMemo(()=>{
    const byCategory = (p)=> category === 'all' ? true : p.category === category;
    const byBrand = (p)=>brand === 'all' ? true : p.brand === brand;
    const byPrice = (p)=> { 
      const priceKRW = p.price * 1460;
      switch(priceKey){
        case 'under10':
          return priceKRW <= 100000;
        case '10to50':
          return priceKRW > 100000 && priceKRW <= 500000;
        case 'over50': 
          return priceKRW > 500000;
        default:
          return true;
      }
    };

    return products.filter((p)=>byCategory(p) && byBrand(p) && byPrice(p))
  },[products, category, brand, priceKey])

  //정렬(sorting)
  const sorted = useMemo(()=>{
      const arr = [...filtered];
      switch(sortKey){
        case 'priceAsc':
          arr.sort((a,b)=>a.price - b.price);
          break;
        case 'priceDesc':
          arr.sort((a,b)=>b.price - a.price);
          break;
        default:
          arr.sort((a,b)=>b.id-a.id);
      }
      return arr;
  },[filtered, sortKey]);

  //페이지네이션
  const perPage = 8;
  const total = sorted.length;  // 50
  const totalPages = Math.ceil(total/perPage); // 7
  const pageSafe = Math.min(pagenum, totalPages);// (1,7) = 1, (50,7) = 7
  const start = (pageSafe -1) * perPage;
  const paged = sorted.slice(start, start+perPage);

  const groupIdx = Math.floor((pageSafe - 1)/5);
  const groupstart = groupIdx*5 + 1; 
  const groupend = Math.min(totalPages, groupstart + 4); 

  // // console.log(paged);

  const resetFilter = ()=>{
    setCategory('all');
    setBrand('all');
    setPriceKey('all');
    setSortKey('new');
    setPagenum(1);
  }

  if(error){
    return <p className={styles.erros}>{error}</p>
  }
  if(loading){
    return(
      <div className={`${styles.wrapper} container`}>
        <div className={styles.sidebar}>
          <div className={styles.skelbox}></div>
          <div className={styles.skelbox}></div>
          <div className={styles.skelbox}></div>
        </div> 
        <div className="content">
          <div className={styles.contentHeader}>
            <h2>인기 상품</h2>
          </div>
          <div className={styles.grid}>
            {Array.from({length:8}).map((_, i)=> {
              return <div key={i} className={styles.cardSkeleton}></div>
            })}
          </div>          
        </div> 
      </div>
    )
  }

return (
  <div className={styles.productList}>
    <div className={`${styles.wrapper} container`}>
      <aside className={styles.sidebar} aria-label="필터">
        <h3>필터</h3>
        <div className={styles.filterGroup}>
          <div className={styles.filter}>
            <h4>카테고리</h4>
            {
              categories.map(c=>{
              const id = `category_${c}`;
              return (
                <div className={styles.field} key={c}>
                  <input 
                    type="radio" 
                    name="category" 
                    id={id} 
                    value={c} 
                    onChange={()=> setCategory(c)}
                  />
                  <label htmlFor={id}>{c}</label>
                </div>
                ) 
              })
            }           
          </div>
          <div className={styles.filter}>
            <h4>가격대</h4>
            {
              PRICE_RANGES.map(r=>{
                const id = `price_${r.key}`;
                return (
                <div className={styles.field} key={r.key}>
                  <input 
                    type="radio" 
                    name="price" 
                    id={id} 
                    value={r.label} 
                    onChange={()=> setPriceKey(r.key)}
                  />
                  <label htmlFor={id}>{r.label}</label>
                </div>
                )
              })
            }
            
          </div>
          <div className={styles.filter}>
            <h4>브랜드</h4>
            {
              brands.map(b=>{
                const id = `brand_${b}`;
                return (
                <div className={styles.field} key={b}>
                  <input 
                    type="radio" 
                    name="brand" 
                    id={id} 
                    value={b} 
                    onChange={()=> setBrand(b)}
                  />
                  <label htmlFor={id}>{b}</label>
                </div>
                )
              })
            }
        
          </div>
          <button 
            type="button" 
            className={styles.resetBtn}
            onClick={resetFilter}
          >필터 초기화</button>
        </div>
      </aside>
      <div className={styles.content}>
        <div className={styles.contentHeader}>
          <h2>인기 상품</h2>
          <div className={styles.right}>
            <span className={styles.total}>총 123개 상품</span>
            <select 
              name="" 
              className={styles.sort} 
              aria-label="정렬" 
              defaultValue=""
              onChange={(e)=>setSortKey(e.target.value)}
            >
              <option value="" disabled>정렬 옵션을 선택해주세요.</option>
              {SORT_OPTIONS.map(o=><option key={o.key} value={o.key}>{o.label}</option>)}
             
            </select>
          </div>
        </div>
        <div className={styles.grid}>
          {
            paged.map(p=> 
              <ProductCard
              key={p.id}
              id={p.id}
              title={p.title}
              brand={p.brand}
              price={p.price}
              thumbnail={p.thumbnail}
              onAddToCart = {onAddToCart}
            />)
          }          
        </div>
        <div className={styles.pagination}>
          <button
            className={styles.pageBtn}
            disabled={pageSafe === 1}
            onClick={()=>{setPagenum(p=>p-1)}}
          > &lt; </button>
          {
            (()=>{
              const buttons = [];
              for(let n = groupstart; n<= groupend; n++){
                buttons.push(
                   <button 
                    key={n}
                    className={`${styles.pageBtn} ${pageSafe === n ? styles.active : '' }`}
                    onClick={()=>setPagenum(n)}
                  > {n} </button>
                )
              }
              return buttons;
            })()
          }
          <button
            className={styles.pageBtn}
            disabled={pageSafe === totalPages}
            onClick={()=>{setPagenum(p=>p+1)}}
          > &gt; </button>
        </div>
      </div>
    </div>
  </div>
)
}

export default ProductList;