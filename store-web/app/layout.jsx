import "./styles/globals.css";
import Script from "next/script";
import SvgSprite from "./components/Shared/SvgSprite";

export const metadata = {
  title: "BIBS AZERBAIJAN",
  description: "Designed and made in Denmark. Best for your baby.",
};

export default function RootLayout({ children }) {
  return (
    <html lang="az" suppressHydrationWarning>
      <head>
        <script src="https://www.bibsazerbaijan.com/themes/cdn/v2/jquery-3.6.0/jquery-3.6.0.min.js"></script>
        <script src="https://www.bibsazerbaijan.com/themes/cdn/v2/scripts/kvkk.cookie.min.js?v=53942"></script>
        <link rel="stylesheet" href="https://www.bibsazerbaijan.com/themes/cdn/v2/fonts/playfair-display-v2/playfair-display.min.css" />
        <link rel="stylesheet" href="https://www.bibsazerbaijan.com/themes/cdn/v2/fonts/montserrat-v2/montserrat.min.css" />
        <link rel="stylesheet" href="https://www.bibsazerbaijan.com/themes/cdn/v2/fonts/font-awesome/font-awesome.min.css" />
        <link rel="stylesheet" href="https://www.bibsazerbaijan.com/themes/bibazerbaijan/css/css.demeti.min.css?v=53942" />
        <link rel="stylesheet" href="https://www.bibsazerbaijan.com/themes/bibazerbaijan/css/animations.min.css" />
        <script
          dangerouslySetInnerHTML={{
            __html: `
              var curl = 'index.html', uurl = 'https://www.bibsazerbaijan.com/UserFiles', ModulName = '', ccurl = '', cdn = 'https://www.bibsazerbaijan.com/themes/cdn', VarsayilanResim = 'https://www.bibsazerbaijan.com/UserFiles/Fotograflar/thumbs/no-image.png', ParaBirimi = 'AZN', 
              site = {"curl":"/","ModulName":null,"ccurl":"","cdn":"https:\/\/www.bibsazerbaijan.com\/themes\/cdn","VarsayilanResim":"https:\/\/www.bibsazerbaijan.com\/UserFiles\/Fotograflar\/thumbs\/no-image.png","GecerliDil":"az","VaryasyonlariListele":"0","ParaBirimi":"AZN","ParaBirimiSolIkon":"","ParaBirimiSagIkon":"MAN","StokTakibi":"1","domain":"bibsazerbaijan.com","StoksuzFiyat":0,"GecerliUlke":null,"GecerliIl":null,"GecerliIlce":null,"GecerliMahalle":null,"mobil":false,"teklif":0,"AnonimFiyatGosterme":0,"isUser":false,"VEtiket":[],"kurye":0,"lurl":"","GecerliBolge":null,"yuvarlama":0,"CerezMesaji":1,"cookies":{"google_ga":"cookies.marketing","google_ga4":"cookies.marketing","google_gtm":"cookies.marketing","criteo":"cookies.marketing","facebook_pixel":"cookies.marketing","google_adwords":"false"},"ayniSepet":false,"gucluSifre":0,"dhl":0,"google_ga":"","google_ga4":null,"google_gtm":null,"google_adwords":null,"firma":"BIBS AZERBAIJAN","firmaKisa":"BIBS ","adresHarita":0,"stoksuzUrunNoIndex":0,"onerilenVaryasyonNitelikUyumu":0,"theme":"bibazerbaijan"}, 
              uye = {"mail":null,"adsoyad":null,"grup_id":null,"telif":0,"unvan":null,"vergi_no":null,"vergi_dairesi":null,"tckn":null,"tip":null,"nakitpuan":0,"nakitpuan_string":null,"smsIzin":null,"mailIzin":null,"bulten":null,"telefon":null,"indirim":null}; 
              var dil = {"cerezmesajitext":null,"cerezmesajikabul":null,"cerez1":"Cookie \\u00fcst\\u00fcnl\\u00fckl\\u0259riniz"};
              var cookies = cookies || {};
            `,
          }}
        />
      </head>
      <body className="antialiased" suppressHydrationWarning>
        <SvgSprite />
        {children}
        <script src="https://www.bibsazerbaijan.com/themes/bibazerbaijan/js/js.demeti.min.js?v=53942"></script>
        <script src="https://www.bibsazerbaijan.com/themes/cdn/v2/scripts/conversion.min.js?v=53942"></script>
        <Script
          id="fb-pixel-init"
          strategy="lazyOnload"
          dangerouslySetInnerHTML={{
            __html: `
              (function() {
                var interval = setInterval(function() {
                  if (window.jQuery) {
                    clearInterval(interval);
                    $(function(){
                      if(typeof fbc_id !== 'undefined' && typeof fbq == "function"){
                        fbq('init', fbc_id);
                        fbq('track', 'PageView');
                      }
                    });
                  }
                }, 100);
              })();
            `,
          }}
        />
      </body>
    </html>
  );
}
