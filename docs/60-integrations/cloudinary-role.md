# cloudinary-role

## intended role

- image upload/storage provider
- isolate upload provider logic from business logic

## expected use cases

- product image upload from admin panel
- customer screenshot/image storage for AI analysis

## current API surface

- `POST /api/uploads/product-image`
- `POST /api/uploads/customer-image`

## current code state

- Cloudinary integration file exists
- Cloudinary client is still placeholder
- upload controllers are still placeholders

## architecture rule

- upload provider logic should stay in `integrations/cloudinary`
- upload routes should not contain provider-specific logic

## related docs

- `upload-endpoints`
- `integrations`
