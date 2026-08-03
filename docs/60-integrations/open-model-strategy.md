# open-model-strategy

## valid direction

- Hugging Face models such as Qwen are a valid option

## important distinction

- open model weights can be free
- inference and hosting are usually not free

## possible paths

### self-host small model

- good for low-cost text tasks
- good for product Q&A
- good for simple intent classification

### hosted inference

- good for fast experimentation
- still usage-based at scale

### hybrid strategy

- cheaper model for common product questions
- stronger model for screenshot or hard cases

## best fit for Bibs

- support open-model architecture
- do not lock to OpenAI
- use smaller or self-hosted models for common tasks when possible
- use stronger paid models only when needed

## screenshot note

- screenshot matching is heavier than text-only chat
- image understanding usually needs more compute
- this part is less likely to stay fully free in production
