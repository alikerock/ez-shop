import styles from "./Footer.module.css";

function Footer(){
  return (  
    <div className={styles.footer}>
      <div className="container">
        <p>2024 ShopMall. All rights reserved.</p>
        <ul>
          <li><a href=""><img src="/images/card_visa.svg" alt="visa" /></a></li>
          <li><a href=""><img src="/images/card_master.svg" alt="master" /></a></li>
          <li><a href=""><img src="/images/card_paypal.svg" alt="paypal" /></a></li>
        </ul>
      </div>
    </div>
  )
}

export default Footer;