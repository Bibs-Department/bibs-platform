# integrations

## Role

- isolate external systems from core app logic
- keep third-party code out of controllers and services
- reduce provider-specific coupling
- make provider replacement easier

## Used for

- Meta / Instagram API code
- Telegram alert logic
- OpenAI or other AI provider clients
- Cloudinary upload logic

## Rule

- services decide when to call outside systems
- integrations decide how to call outside systems
