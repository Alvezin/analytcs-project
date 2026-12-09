# Uso de componentes

## Separação

- Componentes genéricos ficam em `apps/frontend/src/components/ui/`.
- Componentes específicos de analytics ficam em `apps/frontend/src/components/analytics/`.
- A documentação e os tokens ficam em `docs/design-system/`.

## Estados obrigatórios

Componentes que dependem de dados devem considerar:

- carregando;
- vazio;
- erro;
- sucesso;
- desabilitado, quando aplicável.

## Testes

Componentes interativos devem ter testes de comportamento para teclado, eventos, estados e acessibilidade básica.
