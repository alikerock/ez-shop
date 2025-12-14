import styles from "./ProductCard.module.css";
import { useCart } from "../cart/CartContext";

function ProductCard({id,title,brand,price,thumbnail}){
  const {addItem} = useCart();
  // const {items} =  useCart();

  function priceConvert(n){
    try{
      let priceConverted = Math.floor(Number(n)*1470);
      return priceConverted.toLocaleString('ko-KR');
    }catch{
      return n;
    }
  }
  return (  
    <article className={styles.ProductCard} id={id}>
      <div className={styles.thumbnail}>
        <img src={thumbnail} alt="" />
      </div>
      <div className={styles.cardBody}>
        <h3>{title}</h3>
        <h4>{brand}</h4>
        <div className={styles.cardFoot}>
          <div className={styles.price}>{priceConvert(price)}원</div>
          <button 
            className={styles.cartBtn}
            onClick={()=>addItem({id, title})}
          >
            <img src="/images/cartBtn.svg" alt="장바구니 담기" />
          </button>
        </div>
      </div>
    </article>
  )
}

export default ProductCard;