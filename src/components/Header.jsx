import styles from "./Header.module.css";
import { useCart } from "../cart/CartContext";

// function Header({cartCount}){
function Header(){
  const {count} = useCart();
  return (  
    <div className={styles.header}>
      <div className={styles.topbar}>
        <div className="container"> 
          <div className={styles.left}>
            <h1 className={styles.logo}>             
              <a href="">
                <img src="images/logo.svg" alt="logo" />
                <span className="hidden">ez-shop</span>
              </a>
            </h1>
            <form action="" className={styles.search}>
              <img src="images/search.svg" alt="검색" />
              <input type="search" placeholder="상품을 검색해주세요" aria-label="상품검색"/>
            </form>
          </div>
          <nav className={styles.right}>
            <a href="#" className={styles.link}>로그인</a>
            <a href="#" className={styles.link}>회원가입</a>
            <a href="#" className={styles.cart}>
              <img src="images/cart.svg" alt="장바구니" />
              <span className={styles.badge} aria-label="장바구니 상품 수">{count}</span>
            </a>
          </nav>
        </div>        
      </div>
      <nav className={styles.gnb} aria-label="카테고리">
        <ul className="container">
          <li><a href="#all">전체상품</a></li>
          <li><a href="#fashion">패션의류</a></li>
          <li><a href="#digital">디지털</a></li>
          <li><a href="#living">홈&리빙</a></li>
          <li><a href="#beauty">홈&뷰티</a></li>
          <li><a href="#sport">스포츠</a></li>
          <li><a href="#books">도서</a></li>
        </ul>
      </nav>
    </div>
  )
}

export default Header;