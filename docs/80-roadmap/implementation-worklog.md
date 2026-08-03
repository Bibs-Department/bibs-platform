# Implementation Worklog

Bu fayl layihədə görülən işləri, verilən qərarları və növbəti təsdiq tələb edən addımları itirməmək üçün saxlanılır.

## Review nəticəsi

- Admin auth hazır deyil: `login`, `me`, `logout` placeholder-dır.
- Həssas backend route-lar auth middleware olmadan açıqdır.
- CORS hazırda bütün origin-lərə credential ilə icazə verir.
- Instagram webhook POST signature verification etmir.
- Database connection yoxdursa server yenə `ok` kimi start olur.
- Order yaradılarkən `productId` və ya `slug` tapılmasa belə manual item kimi davam edə bilər.
- Axtarış query-ləri birbaşa `RegExp`-ə çevrilir.
- Upload endpoint-ləri placeholder cavab qaytarır.
- Telegram RU mətnlərində encoding problemi var.

## Prioritet addımlar

1. Admin auth strategiyasını seçmək və backend-də qoruma qatını əlavə etmək.
2. CORS origin allowlist-i env ilə idarə etmək.
3. Instagram webhook üçün Meta signature verification əlavə etmək.
4. Health/DB davranışını production üçün aydınlaşdırmaq.
5. Order product lookup qaydasını sərtləşdirmək.
6. Regex input-ları escape etmək və ya daha təhlükəsiz search yanaşmasına keçmək.
7. Upload endpoint-ləri real Cloudinary flow-a bağlamaq.
8. Telegram mətnlərini və encoding-i düzəltmək.
9. Kritik flow-lar üçün minimal testlər əlavə etmək.

## Qərarlar

- Hər əməliyyatdan əvvəl istifadəçidən təsdiq alınacaq.
- İş addımları və qərarlar bu faylda saxlanılacaq.
- Admin auth MVP üçün env-based username/password və signed `HttpOnly` cookie ilə qurulacaq.
- Auth dependency əlavə edilmədən Node `crypto` ilə session cookie imzalanacaq.
- Public qalacaq route-lar: health, public product list/detail/search, Instagram webhook verify/POST.
- Qorunacaq route-lar: orders, customers, conversations admin actions, handoffs, product write operations, uploads.
- Repo böyüdükcə sərhədləri qorumaq üçün shared root qat əlavə edildi.
- Backend type-based qovluqlardan feature/module-based struktura keçirildi.
- Frontend-də `pages/` routing wrapper kimi qalır, UI və shared komponentlər feature qovluqlarına çıxarılır.
- Frontend-backend enum contract-ları root `shared/contracts` qatı ilə paylaşılır.

## Görülən işlər

- Project review tamamlandı.
- `implementation-worklog.md` yaradıldı.
- Admin auth yanaşması seçildi və qeyd edildi.
- Meta webhook local tunnel ilə verify edildi.
- Admin auth backend implementasiyası əlavə edildi:
  - `auth.service.js` signed `HttpOnly` cookie yaradır və yoxlayır.
  - `auth.middleware.js` admin-only route-ları qoruyur.
  - `auth.controller.js` real login/me/logout davranışına keçirildi.
- Admin route protection əlavə edildi:
  - Customers, orders, handoffs, uploads qorundu.
  - Conversation admin route-ları qorundu, Instagram webhook public qaldı.
  - Product write route-ları qorundu, public catalog/search/detail açıq qaldı.
- Auth cookie verification sərtləşdirildi:
  - malformed cookie request-i qırmır, invalid session kimi qəbul olunur.
  - signature length yoxlaması `timingSafeEqual`-dan əvvəl edilir.
- Admin auth smoke test nəticələri:
  - `GET /api/health` -> `200`.
  - Cookiesiz `GET /api/customers` -> `401 Admin authentication required`.
  - `POST /api/auth/login` -> `200`, `HttpOnly` cookie verir.
  - Cookiesiz `GET /api/auth/me` -> `200`, `user: null`.
  - Bad cookie ilə `GET /api/auth/me` -> `200`, `user: null`.
  - Valid signed cookie ilə `GET /api/auth/me` -> `200`, admin user qaytarır.
- Qeyd: bəzi batch smoke test komandaları lokal PowerShell/curl redirect/cookie-jar davranışına görə timeout verdi, amma tək endpoint testləri sağlam keçdi.
- Shared API client əlavə edildi:
  - `shared/api/create-json-api-client.js`.
  - `admin-web/lib/api.js` və `store-web/lib/api.js` artıq eyni client factory-dən istifadə edir.
- Shared API contracts əlavə edildi:
  - `shared/contracts/api-contracts.js`.
  - Backend model və validator enum-ları bu shared contract-lardan istifadə edir.
- Backend feature/module refactor tamamlandı:
  - `backend-api/src/modules/auth`.
  - `backend-api/src/modules/products`.
  - `backend-api/src/modules/orders`.
  - `backend-api/src/modules/customers`.
  - `backend-api/src/modules/conversations`.
  - `backend-api/src/modules/handoffs`.
  - `backend-api/src/modules/health`.
  - `backend-api/src/modules/uploads`.
  - Common validator helper `backend-api/src/shared/validation.helpers.js`-ə köçürüldü.
- Frontend feature structure əlavə edildi:
  - `admin-web/features/auth`.
  - `admin-web/features/dashboard`.
  - `admin-web/features/orders`.
  - `admin-web/features/products`.
  - `admin-web/features/conversations`.
  - `admin-web/features/handoffs`.
  - `admin-web/features/shared`.
  - `store-web/features/layout`.
  - `store-web/features/products`.
  - `store-web/features/i18n`.
- Verification:
  - Backend app load yoxlaması keçdi.
  - `admin-web` production build keçdi.
  - `store-web` production build keçdi.

## Növbəti sual / təsdiq gözləyən məsələ

- Instagram webhook POST/message flow üçün local test payload hazırlayaq?
- Admin web login flow-u browser üzərindən smoke test edək?
- CORS allowlist və webhook signature verification növbəti security addımı kimi işlənməlidir.
## 2026-05-05 - Senior modular architecture refactor

- Backend module strukturuna clean architecture qatlari elave edildi:
  - `domain/`
  - `application/`
  - `infrastructure/`
  - `interface/`
- Products, orders, customers, conversations ve handoffs modullarina repository layer elave edildi.
- DB oxuma/yazma emeliyyatlari service fayllarindan repository fayllarina cixarildi.
- Service fayllari orchestration/business flow qati kimi saxlanildi.
- Product, order, customer, conversation ve handoff qaydalari domain fayllarina toplandi.
- `AppError` vahid error modeli elave edildi: `backend-api/src/shared/errors/app-error.js`.
- Route-lar `asyncHandler` ile wrap edildi: `backend-api/src/shared/http/async-handler.js`.
- Validator ve auth middleware error-lari `AppError` formatina kecirildi.
- Admin web feature API/hook qati elave edildi: auth, dashboard, products, orders, conversations, handoffs.
- Store web product feature API/hook qati elave edildi.
- Page/component seviyyesindeki direct API cagrilari feature `api.js` qatlarina yonlendirildi.
- `shared/api/create-json-api-client.js` single source olaraq saxlanildi; admin/store `lib/api.js` yalniz adapter rolundadir.

Verification:

- Backend app load: `node -e "require('./src/app')"` kecdi.
- `admin-web` production build kecdi.
- `store-web` production build kecdi.
- Backend module qovluq yoxlamasi: her modulda `domain/application/infrastructure/interface` struktur var.

## 2026-05-12 - AI Integration & Strategy Update

- Google Gemini 1.5 Flash layihəyə əsas AI provayderi kimi qoşuldu.
- `backend-api/src/integrations/ai/gemini.client.js` yaradıldı (native `fetch` istifadə edərək).
- AI provayder strategiyası yeniləndi (`docs/60-integrations/ai-provider-strategy.md`):
  - Gemini 1.5 Flash: Pulsuz, sürətli və Azərbaycan dili üçün ən uyğun seçimdir.
- Layihə araşdırması tamamlandı və mərkəzi analiz hesabatı yaradıldı.
