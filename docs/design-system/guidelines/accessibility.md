# Acessibilidade

- Atender no mínimo WCAG 2.2 nível AA.
- Todo controle interativo deve possuir foco visível via `:focus-visible`.
- O anel de foco usa `2px` de largura e `2px` de offset.
- A interface não pode comunicar status somente por cor.
- Botões somente com ícone precisam de `aria-label` e tooltip acessível.
- Ícones acompanhados de texto visível usam `aria-hidden="true"`.
- `Escape` fecha modais, drawers e popovers.
- Mudanças comuns usam `aria-live="polite"`; erros críticos usam `role="alert"`.
- Gráficos devem oferecer uma alternativa textual ou tabular acessível.
- Respeitar `prefers-reduced-motion`.
