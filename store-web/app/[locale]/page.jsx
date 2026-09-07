import Header from '../components/Navbar/Header';
import Footer from '../components/Shared/Footer';
import Link from 'next/link';
import Script from 'next/script';

export default function HomePage() {
  return (
    <>
      <Header />
      <div className="nav-backdrop"></div>
      <script
        dangerouslySetInnerHTML={{
          __html: `
            var TemaCevirileri = '{"Toplam":"ümumi","Adet":"ədəd","Sil":"sil","AlisveriseDevamEt":"Alış-verişə davam edin","SiparisiTamamla":"Sifarişi Yekunlaşdır","SepetinizBos":"Səbətdə məhsul yoxdur.","EbultenOnayla":"Lütfen e-bülten aboneliğinizi onaylayınız"}';
            var turl = 'https://www.bibsazerbaijan.com/themes/bibazerbaijan';
            var FiltreOtomatikCalistir = 1;
            var HataMesaji = 2;
            TemaCevirileri = (TemaCevirileri && TemaCevirileri != undefined ? JSON.parse(TemaCevirileri) : {});
          `,
        }}
      />
      <div className="container">
        <div className="slider mobile">
          <div className="item">
            <Link href="/egitici-oyuncaklar" className="lazy loading">
              <img src="https://www.bibsazerbaijan.com/themes/bibazerbaijan/images/mobileslider-placeholder.gif" data-src="https://www.bibsazerbaijan.com/UserFiles/Fotograflar/277-a5.jpg" className="b-lazy" width="460" height="620" alt="Slider 1" />
              <div className="desc hide"><div><div className="title"></div><div className="summary"></div></div></div>
            </Link>
          </div>
          <div className="item">
            <Link href="/egitici-oyuncaklar" className="lazy loading">
              <img src="https://www.bibsazerbaijan.com/themes/bibazerbaijan/images/mobileslider-placeholder.gif" data-src="https://www.bibsazerbaijan.com/UserFiles/Fotograflar/273-a1.jpg" className="b-lazy" width="460" height="620" alt="Slider 2" />
              <div className="desc hide"><div><div className="title"></div><div className="summary"></div></div></div>
            </Link>
          </div>
        </div>
        <div className="slider desktop">
          <div className="item">
            <Link href="/colour-olcu-1-0" className="lazy loading">
              <img src="https://www.bibsazerbaijan.com/themes/bibazerbaijan/images/slider-placeholder.gif" data-src="https://www.bibsazerbaijan.com/UserFiles/Fotograflar/thumbs/1651-st.jpg" className="b-lazy" width="460" height="171" alt="Slider Desktop 1" />
              <div className="desc hide"><div><div className="title"> </div><div className="summary"><h3> </h3></div></div></div>
            </Link>
          </div>
          <div className="item">
            <Link href="/colour-olcu-1-0" className="lazy loading">
              <img src="https://www.bibsazerbaijan.com/themes/bibazerbaijan/images/slider-placeholder.gif" data-src="https://www.bibsazerbaijan.com/UserFiles/Fotograflar/thumbs/1195-bibs-x-liberty-2.png" className="b-lazy" width="460" height="171" alt="Slider Desktop 2" />
              <div className="desc hide"><div><div className="title"> </div><div className="summary"><h3> </h3></div></div></div>
            </Link>
          </div>
        </div>
        <div className="shopping-info">
          <div className="item">
            <a href="javascript:void(0);">
              <div className="icon"><img src="https://www.bibsazerbaijan.com/UserFiles/Fotograflar/16-ucretsiz-kargo.png" width="45" height="45" alt="Çatdırılma Xidməti" /></div>
              <div className="text">
                <div className="title">Çatdırılma Xidməti</div>
                <div className="desc"></div>
              </div>
            </a>
          </div>
        </div>
        <div className="text-banner">
          <div className="image">
            <Link href="/oyuncaklar" className="banner">
              <div className="lazy loading">
                <img src="https://www.bibsazerbaijan.com/themes/bibazerbaijan/images/banner01-placeholder.gif" data-src="https://www.bibsazerbaijan.com/UserFiles/Fotograflar/thumbs/43-sd.jpg" className="b-lazy" width="450" height="518" alt="Banner Image" />
              </div>
            </Link>
          </div>
          <div className="detail">
            <h1>BIBS - Sevimli Danimarka tərzində yüksək keyfiyyətli uşaq məhsulları</h1>
            <div className="desc">
              <p dir="auto">
                <Link href="/">www.bibsazerbaijan.com</Link>&nbsp;web səhifəmizdə sizə rəngli, yüksək keyfiyyətli əmziklər və digər uşaq məhsullarından ibarət geniş çeşidliliyi təqdim edirik.&nbsp;BIBS, Skandinaviya dizaynının dəyərləri və estetikası ilə 1978-ci ildə qurulmuş bir Danimarka şirkətidir.
              </p>
              <p dir="auto">Söhbət əmzikdən getdikdə bütün uşaqlar fərqli olduğu üçün heç bir ölçünün və ya formanın doğru və ya yanlış olduğunu söyləmək mümkün deyildir. Uşaqların müxtəlif seçimləri, fərqli əmmə tərzləri və fərqli ağız quruluşları vardır. Bu səbəbdən də biz BIBS’də bütün ehtiyacları qarşılamaq üçün fərqli dizaynlarda, formalarda və materiallarda əmziklər təqdim edirik.</p>
              <p dir="auto">Məhsul çeşidliliyimiz əmziklərdən uşaqların esas ehtiyaclarına, oyuncaqlara, tekstil məhsullarına, diş qaşıyıcılara, aksesuarlara və s. genişlənməkdədir.&nbsp;</p>
              <p>Siz də BIBS ailəsinin üzvü olaraq yeniliklərdən xəbərdar olmaq istəyirsinizsə web saytımızı və instaqram səhifəmizi izləyin!&nbsp;&nbsp;</p>
              <p><strong>BIBS’e xoş gəlmisiniz!&nbsp;</strong></p>
            </div>
            <Link href="/oyuncaklar" className="more">Hemen Keşfet</Link>
          </div>
        </div>
      </div>

      <div className="home-showroom">
        <div className="desc">YENİ SEZON</div>
        <h2 className="title"></h2>
        <p className="detail">Lorem ipsum dolor sit amet, consectetur adipiscing elit, sed do eiusmod tempor incididunt ut labore et dolore magna aliqua.</p>
        <div className="big-product-carousel">
          {[
            { id: 97, name: "Bottle Nipple 2 PACK - Medium Flow", url: "/u/97/bottle-nipple-2-pack-medium-flow.html", img: "/UserFiles/Fotograflar/thumbs/272-bottle-nipple-2-pack-medium-flow-bibs-baby-bottle-ikili-kaucuk-biberon-ucu-yavas-akis.png", price: "15,00MAN" },
            { id: 28, name: "COLOUR - DUSTY BLUE", url: "/bibs-colour-kaucuk-emzik-dusty-blue.html", img: "/UserFiles/Fotograflar/thumbs/143-bibs-colour-kaucuk-mzik-dusty-blue-bibs-colour-kaucuk-emzik-dusty-blue.jpg", price: "12,00MAN" },
            { id: 26, name: "COLOUR - DARK OAK", url: "/bibs-colour-kaucuk-emzik-violet-sky-bibs-colour-kaucuk-emzik-dark-oak.html", img: "/UserFiles/Fotograflar/thumbs/139-bibs-colour-kaucuk-mzik-dark-oak-bibs-colour-kaucuk-emzik-dark-oak.png", price: "12,00MAN" },
            { id: 25, name: "COLOUR - MAUVE", url: "/bibs-colour-mauve.html", img: "/UserFiles/Fotograflar/thumbs/137-bibs-colour-kaucuk-mzik-mauve-bibs-colour-kaucuk-emzik-mauve.jpg", price: "12,00MAN" },
          ].map((prod) => (
            <div className="item" key={prod.id}>
              <div className="product-item">
                <div className="image">
                  <Link href={prod.url} className="image-inner">
                    <div className="lazy loading"><img src="https://www.bibsazerbaijan.com/themes/cdn/images/hipotenus/placeholder.gif" data-src={prod.img} width="416" height="480" className="b-lazy" alt={prod.name} /></div>
                  </Link>
                  <ul className="buttons">
                    <li className="add-to-fav"><button className="FavoriEkleSilButton" data-param="FavorilereEkle" data-type="" data-urun-id={prod.id}><svg><use xlinkHref="#like"></use></svg></button></li>
                    <li className="add-to-cart"><button className="SepeteEkleButton" data-urun-id={prod.id} data-birim="1"><svg><use xlinkHref="#cart"></use></svg></button></li>
                  </ul>
                </div>
                <ul className="labels">
                  <li className="yeni" data-value="0"><span>Yeni</span></li>
                  <li className="kampanya" data-value="0"><span>Kampanya</span></li>
                  <li className="ucretsiz-kargo" data-value="0"><span>Pulsuz Göndərmə</span></li>
                </ul>
                <div className="detail">
                  <Link href="/bibs" className="brand">BIBS</Link>
                  <Link href={prod.url} className="name">{prod.name}</Link>
                  <div className="price">
                    <div className="last-price">{prod.price}</div>
                  </div>
                </div>
              </div>
            </div>
          ))}
        </div>
      </div>

      <div className="container">
        <div className="text-line">
          <a href="https://api.whatsapp.com/send?phone=908504414084" className="text-line-inner">
            <h2></h2>
            <div className="desc"></div>
          </a>
        </div>
        <div className="banner02-wrapper">
          <div className="row">
            {[
              { href: "/emzik-qutusu", img: "/UserFiles/Fotograflar/thumbs/1134-paci-pod.png", title: "PACI POD", desc: "BIBS əmziklərinizi gigiyenik formada saxlamaq üçün, onların formasına uyğun mükəmməl bir qutu." },
              { href: "/bandana-bib-onluk", img: "/UserFiles/Fotograflar/thumbs/1131-bandana.jpg", title: "BANDANA BIB", desc: "Maksimum əmiciliyi təmin etmək üçün bir neçə qatdan hazırlanmışdır." },
              { href: "/oyun-halqasi", img: "/UserFiles/Fotograflar/thumbs/1132-bitie.jpg", title: "LOOPS", desc: "BIBS Loops bəzən uşağınızın oyun yoldaşı..." },
              { href: "/dinner-bib-onluk", img: "/UserFiles/Fotograflar/thumbs/1133-owerall-bib.jpg", title: "OVERALL BIB", desc: "Yemək önlüyümüz, klassik uşaq tulumlarından ilhamlanaraq hazırlanmışdır." },
            ].map((banner, idx) => (
              <div className="col-xs-6 col-sm-6 col-md-3 col-lg-3" key={idx}>
                <Link href={banner.href} className="banner02">
                  <div className="image">
                    <div className="lazy loading"><img src="https://www.bibsazerbaijan.com/themes/bibazerbaijan/images/banner02-placeholder.gif" data-src={banner.img} className="b-lazy" width="327" height="235" alt={banner.title} /></div>
                  </div>
                  <div className="detail hide">
                    <h3>{banner.title}</h3>
                    <div className="desc"><p>{banner.desc}</p></div>
                    <span className="more">Ürünleri İncele</span>
                  </div>
                </Link>
              </div>
            ))}
          </div>
        </div>
      </div>
      <Footer />
      <Script src="https://www.bibsazerbaijan.com/themes/bibazerbaijan/js/theme-home.min.js?v=53942" strategy="lazyOnload" />
    </>
  );
}
