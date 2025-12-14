import styles from "./Banner.module.css";

function Banner(){
  return (  
    <div className={styles.banner}>
      <div className={`${styles.inner} container`}>
        <h2>새로운 시즌 특별한 할인</h2>
        <p>최대 70% 할인된 프리미엄 상품들을 만나보세요</p>
        <a href="" className={styles.btn}>지금 쇼핑하기</a>
      </div>
    </div>
  )
}

export default Banner;