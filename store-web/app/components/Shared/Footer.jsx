import Link from 'next/link';

export default function Footer() {
  return (
    <footer>
      <div className="container">
        <div className="footer-inner">
          <div className="item ebulletin">
            <div className="title">Bizi sosial mediada izləyin!</div>
            <ul className="social-media">
              <li><a href="https://www.instagram.com/bibsazerbaijan/" className="instagram" target="_blank" rel="noopener noreferrer"><i className="fa fa-instagram" aria-hidden="true"></i></a></li>
              <li><a href="https://www.facebook.com/" className="facebook" target="_blank" rel="noopener noreferrer"><i className="fa fa-facebook" aria-hidden="true"></i></a></li>
              <li><a href="https://www.twitter.com/" className="twitter" target="_blank" rel="noopener noreferrer"><i className="fa fa-twitter" aria-hidden="true"></i></a></li>
              <li><a href="https://www.pinterest.com/" className="pinterest" target="_blank" rel="noopener noreferrer"><i className="fa fa-pinterest-p" aria-hidden="true"></i></a></li>
              <li><a href="https://www.youtube.com/@bibsazerbaijan" className="youtube" target="_blank" rel="noopener noreferrer"><i className="fa fa-youtube" aria-hidden="true"></i></a></li>
              <li><a href="https://www.linkedin.com/" className="linkedin" target="_blank" rel="noopener noreferrer"><i className="fa fa-linkedin" aria-hidden="true"></i></a></li>
            </ul>
            <div className="title">E Newsletter'a abunə olun</div>
            <form id="bultenform" name="bultenform" action="#" method="post">
              <input type="email" className="form-control" id="BultenMail" placeholder="E-poçt ünvanınız" name="BultenMail" maxLength="150" required />
              <input type="hidden" name="BultenEkle" />
              <button type="button" className="btn" name="BultenButton" id="BultenButton">göndər</button>
            </form>
            <label className="form-check-label active">
              <input type="checkbox" name="kvk" value="1" className="form-check-input" defaultChecked /> 
              <Link href="/gizlilik-ve-guvenlik">Gizlilik politikasını</Link> okudum ve elektronik posta almayı kabul ediyorum.
            </label>
          </div>
        </div>
        <div className="bottom">
          <ul className="apps"></ul>
          <p>© 2020 <strong>BIBS AZERBAIJAN</strong>. Bütün hüquqlar qorunur.</p>
          <ul className="cards">
            <li><span className="mastercard"><svg><use xlinkHref="#mastercard"></use></svg></span></li>
            <li><span className="maestro"><svg><use xlinkHref="#maestro"></use></svg></span></li>
            <li><span className="visa"><svg><use xlinkHref="#visa"></use></svg></span></li>
            <li><span className="amex"><svg><use xlinkHref="#american-express"></use></svg></span></li>
            <li><span className="ssl"><svg><use xlinkHref="#ssl"></use></svg></span></li>
          </ul>
        </div>
      </div>
      <div className="page-up"><svg className="icon"><use xlinkHref="#prev"></use></svg></div>
      <a href="https://www.hipotenus.com.tr/" target="_blank" rel="noopener noreferrer" id="hipotenus">
        <img src="https://www.bibsazerbaijan.com/themes/genel/images/hipotenus03c4a5.png?t=icon" width="15" height="19" alt="Hipotenüs" /> 
        <span>Powered by Hipotenüs<sup>®</sup> New Generation E-Commerce Systems.</span>
      </a>
    </footer>
  );
}
