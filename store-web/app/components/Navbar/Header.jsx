'use client';

import Link from 'next/link';
import { useParams, usePathname, useRouter } from 'next/navigation';

export default function Header() {
  const params = useParams();
  const pathname = usePathname();
  const router = useRouter();
  const currentLocale = params.locale || 'az';

  const languages = [
    { code: 'az', label: 'AZ' },
    { code: 'tr', label: 'TR' },
    { code: 'en', label: 'EN' },
    { code: 'ru', label: 'RU' }
  ];

  const currencies = [
    { code: 'AZN', label: 'Azerbaycan Manatı' },
    { code: 'TRY', label: 'Türk Lirası' },
    { code: 'USD', label: 'ABŞ Dolları' },
    { code: 'RUB', label: 'Rusiya Rublu' }
  ];

  const handleLanguageChange = (newLocale) => {
    // Replace the locale part of the pathname
    const segments = pathname.split('/');
    segments[1] = newLocale;
    const newPath = segments.join('/');
    router.push(newPath);
  };

  const getCurrentLanguageLabel = () => {
    return languages.find(l => l.code === currentLocale)?.label || 'AZ';
  };

  return (
    <>
      <div className="top-wrapper">
        <div className="container">
          <div className="top-inner">
            <ul className="side-nav">
            </ul>
            <p>BIBS Denmark Aps Azerbaijan Official Distributor</p>
          </div>
        </div>
      </div>
      <header suppressHydrationWarning>
        <div className="container">
          <div className="header-inner">
            <div className="main-nav-wrapper">
              <div className="main-nav-toggle">
                <div className="icon">
                  <svg className="open"><use xlinkHref="#header-menu"></use></svg>
                  <svg className="close"><use xlinkHref="#close"></use></svg>
                </div>
              </div>
              <div className="location dropdown item">
                <div className="dropdown-toggle" type="button" data-toggle="dropdown" suppressHydrationWarning>
                  <span className="lang">{getCurrentLanguageLabel()}</span> / <span className="currency">Azerbaycan Manatı</span> 
                </div>
                <div className="dropdown-menu">
                  <p>Dil</p>
                  <ul className="lang">
                    {languages.map((lang) => (
                      <li key={lang.code} onClick={() => handleLanguageChange(lang.code)} style={{ cursor: 'pointer' }}>
                        <label className="DilDegistir" data-lang={lang.code}>{lang.label}</label>
                      </li>
                    ))}
                  </ul>
                  <p>Valyuta seçin</p>
                  <ul className="currency">
                    {currencies.map((curr) => (
                      <li key={curr.code} style={{ cursor: 'pointer' }}>
                        <label className="ParaBirimiDegistir" data-currency={curr.code}>{curr.label}</label>
                      </li>
                    ))}
                  </ul>
                </div>
              </div>
            </div>
            <div className="logo">
              <Link href={`/${currentLocale}`}><img src="https://www.bibsazerbaijan.com/UserFiles/Fotograflar/33-bibs-logo-png.png" width="240" height="80" alt="BIBS AZERBAIJAN" /></Link>
            </div>
            <div className="user-nav-wrapper">
              <div className="search dropdown item">
                <div className="dropdown-toggle" type="button" data-toggle="dropdown">
                  <div className="icon"><svg><use xlinkHref="#search"></use></svg></div>
                </div>
                <div className="dropdown-menu">
                  <div className="container">
                    <form id="AramaForm" action={`/${currentLocale}/arama`}>
                      <input type="text" name="Keyword" className="form-control" id="Kelime" defaultValue="" tabIndex="1" autoComplete="off" placeholder="Nə axtarırsınız?" />
                      <button id="SearchFormButton"><svg><use xlinkHref="#search"></use></svg></button>
                      <button type="button" className="dropdown-close"><svg><use xlinkHref="#close"></use></svg></button>
                    </form>
                  </div>
                </div>
                <div className="dropdown-shadow"></div>
              </div>
              <Link href={`/${currentLocale}/giris`} className="account item">
                <div className="icon"><svg><use xlinkHref="#user"></use></svg></div>
              </Link>
              <div className="cart dropdown item">
                <div className="dropdown-toggle" type="button" data-toggle="dropdown">
                  <div className="icon">
                    <svg><use xlinkHref="#cart"></use></svg>
                    <div className="amount">0</div>
                  </div>
                </div>
                <div className="dropdown-menu">
                </div>
              </div>
            </div>
          </div>
        </div>
        <nav className="main-nav">
          <div className="container">
            <ul className="top-nav">
              <li>
                <Link href={`/${currentLocale}/emzik`}>ƏMZİK</Link>
                <i className="fa fa-angle-right" aria-hidden="true"></i>
                <div className="sub-nav">
                  <ul className="list">
                    <li>
                      <Link href={`/${currentLocale}/colour`}>COLOUR</Link>
                      <i className="fa fa-angle-right" aria-hidden="true"></i>
                      <ul>
                        <li><Link href={`/${currentLocale}/colour-olcu-1-0`}>COLOUR (0-6 ay)</Link></li>
                        <li><Link href={`/${currentLocale}/colour-olcu-2`}>COLOUR (6-18 ay)</Link></li>
                        <li><Link href={`/${currentLocale}/colour-olcu-3`}>COLOUR (18 ay + )</Link></li>
                        <li><Link href={`/${currentLocale}/colour-anamomik-olcu-1`}>COLOUR Anatomik (0-6 ay)</Link></li>
                        <li><Link href={`/${currentLocale}/colour-anatomik-olcu-2`}>COLOUR Anatomik (6-18 ay)</Link></li>
                        <li><Link href={`/${currentLocale}/colour-simmetrik-olcu-1`}>COLOUR Simmetrik (0-6 ay)</Link></li>
                        <li><Link href={`/${currentLocale}/colour-simmetrik-olcu-2`}>COLOUR Simmetrik (6-18 ay)</Link></li>
                      </ul>
                    </li>
                    <li>
                      <Link href={`/${currentLocale}/de-lux`}>DE LUX</Link>
                      <i className="fa fa-angle-right" aria-hidden="true"></i>
                      <ul>
                        <li><Link href={`/${currentLocale}/de-lux-lateks-olcu-1`}>DE LUX Lateks (0-6 ay)</Link></li>
                        <li><Link href={`/${currentLocale}/de-lux-lateks-olcu-2`}>DE LUX Lateks (6-18 ay)</Link></li>
                        <li><Link href={`/${currentLocale}/de-lux-silikon`}>DE LUX - SİLİKON (0-3 il)</Link></li>
                      </ul>
                    </li>
                    <li>
                      <Link href={`/${currentLocale}/boheme`}>BOHEME</Link>
                      <i className="fa fa-angle-right" aria-hidden="true"></i>
                      <ul>
                        <li><Link href={`/${currentLocale}/boheme-olcu-1`}>BOHEME (0-6 ay)</Link></li>
                        <li><Link href={`/${currentLocale}/boheme-olcu-2`}>BOHEME (6-18 ay)</Link></li>
                      </ul>
                    </li>
                    <li>
                      <Link href={`/${currentLocale}/supreme`}>SUPREME</Link>
                      <i className="fa fa-angle-right" aria-hidden="true"></i>
                      <ul>
                        <li><Link href={`/${currentLocale}/supreme-olcu-1`}>SUPREME (0-6 ay)</Link></li>
                        <li><Link href={`/${currentLocale}/supreme-olcu-2`}>SUPREME (6-18 ay)</Link></li>
                      </ul>
                    </li>
                    <li>
                      <Link href={`/${currentLocale}/studio`}>STUDIO</Link>
                      <i className="fa fa-angle-right" aria-hidden="true"></i>
                      <ul>
                        <li><Link href={`/${currentLocale}/studio-0-6-ay`}>STUDIO (0-6 ay)</Link></li>
                        <li><Link href={`/${currentLocale}/studio-6-18-ay`}>STUDIO (6-18 ay)</Link></li>
                      </ul>
                    </li>
                    <li>
                      <Link href={`/${currentLocale}/liberty-olcu-1`}>BIBS X LIBERTY</Link>
                      <i className="fa fa-angle-right" aria-hidden="true"></i>
                      <ul>
                        <li><Link href={`/${currentLocale}/liberty-olcu-1`}>BIBS X LIBERTY COLOUR (0-6 ay)</Link></li>
                        <li><Link href={`/${currentLocale}/liberty-olcu-2`}>BIBS X LIBERTY COLOUR (6-18 ay)</Link></li>
                        <li><Link href={`/${currentLocale}/liberty-de-lux-silikon`}>BIBS X LIBERTY DE LUX - SİLİKON (0-3 il)</Link></li>
                      </ul>
                    </li>
                  </ul>
                </div>
              </li>
              <li>
                <Link href={`/${currentLocale}/qidalanma`}>QİDALANMA</Link>
                <i className="fa fa-angle-right" aria-hidden="true"></i>
                <div className="sub-nav">
                  <ul className="list">
                    <li>
                      <Link href={`/${currentLocale}/qidalanma-susesi-ve-aksesuarlari`}>QİDALANMA ŞÜŞƏSİ VƏ AKSESUARLARI</Link>
                    </li>
                    <li>
                      <Link href={`/${currentLocale}/onluk`}>ÖNLÜK</Link>
                      <i className="fa fa-angle-right" aria-hidden="true"></i>
                      <ul>
                        <li><Link href={`/${currentLocale}/bandana-bib-onluk`}>BANDANA BIB - ÖNLÜK</Link></li>
                        <li><Link href={`/${currentLocale}/dinner-bib-onluk`}>DINNER BIB - ÖNLÜK</Link></li>
                      </ul>
                    </li>
                    <li>
                      <Link href={`/${currentLocale}/yemek-destleri`}>YEMƏK DƏSTLƏRİ</Link>
                      <i className="fa fa-angle-right" aria-hidden="true"></i>
                      <ul>
                        <li><Link href={`/${currentLocale}/bardaq-desti`}>BARDAQ DƏSTİ</Link></li>
                        <li><Link href={`/${currentLocale}/qasiq-desti`}>QAŞIQ DƏSTİ</Link></li>
                        <li><Link href={`/${currentLocale}/yemek-destleri-bosqab-desti`}>BOŞQAB DƏSTİ</Link></li>
                      </ul>
                    </li>
                  </ul>
                </div>
              </li>
              <li>
                <Link href={`/${currentLocale}/aksesuar`}>AKSESUAR</Link>
                <i className="fa fa-angle-right" aria-hidden="true"></i>
                <div className="sub-nav">
                  <ul className="list">
                    <li>
                      <Link href={`/${currentLocale}/emzik-asqisi`}>ƏMZİK ASQISI</Link>
                    </li>
                    <li>
                      <Link href={`/${currentLocale}/emzik-qutusu`}>ƏMZİK QUTUSU</Link>
                      <i className="fa fa-angle-right" aria-hidden="true"></i>
                      <ul>
                        <li><Link href={`/${currentLocale}/paci-box-0`}>PACI BOX</Link></li>
                        <li><Link href={`/${currentLocale}/paci-pod`}>PACI POD</Link></li>
                      </ul>
                    </li>
                    <li>
                      <Link href={`/${currentLocale}/dis-qasiyici`}>DİŞ QAŞIYICI</Link>
                    </li>
                  </ul>
                </div>
              </li>
              <li>
                <Link href={`/${currentLocale}/oyun`}>OYUN</Link>
                <i className="fa fa-angle-right" aria-hidden="true"></i>
                <div className="sub-nav">
                  <ul className="list">
                    <li>
                      <Link href={`/${currentLocale}/oyun-qullesi`}>OYUN QÜLLƏSİ</Link>
                    </li>
                    <li>
                      <Link href={`/${currentLocale}/oyun-halqasi`}>OYUN HALQASI</Link>
                    </li>
                    <li>
                      <Link href={`/${currentLocale}/dis-qasiyici-0`}>DİŞ QAŞIYICI</Link>
                    </li>
                  </ul>
                </div>
              </li>
              <li>
                <Link href={`/${currentLocale}/yuxu`}>YUXU</Link>
                <i className="fa fa-angle-right" aria-hidden="true"></i>
                <div className="sub-nav">
                  <ul className="list">
                    <li>
                      <Link href={`/${currentLocale}/yuxu-yoldasi`}>YUXU YOLDAŞI</Link>
                    </li>
                    <li>
                      <Link href={`/${currentLocale}/muslin-ortuk`}>MÜSLİN ÖRTÜK</Link>
                    </li>
                  </ul>
                </div>
              </li>
              <li>
                <Link href={`/${currentLocale}/bloq`}>BLOQ</Link>
              </li>
              <li>
                <Link href={`/${currentLocale}/iletisim`}>ƏLAQƏ</Link>
              </li>
            </ul>
          </div>
        </nav>
      </header>
    </>
  );
}
