# documentation-split-strategy

## problem

- one very large markdown file wastes tokens
- unrelated topics stay mixed together
- retrieval becomes expensive
- updates become noisy
- precise querying becomes harder

## recommended strategy

- keep one small root index
- move topics into focused modular files
- keep current status and active decisions in the root index
- move the rest into topic-specific docs

## intended pattern

- one file = one narrow question or one narrow topic
- focused content only
- minimal repetition across files

## scalability rule

- archive outdated notes instead of keeping everything active
