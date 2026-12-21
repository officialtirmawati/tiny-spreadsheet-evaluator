# Tiny Spreadsheet Evaluator

A compact spreadsheet formula evaluator in TypeScript, built as a make.fun bounty entry. It reads input from `MAKEFUN_INPUT_DIR` (default `/input`) and writes results to `MAKEFUN_OUTPUT_DIR` (default `/output`), handling cell references, formulas, and spreadsheet-style error values such as `#VALUE!`, `#REF!`, and `#DIV/0!`.

## Run

```bash
node main.ts
```

Requires Node 22.
