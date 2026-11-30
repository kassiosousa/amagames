# Spec 008 — Regras do Grupo do WhatsApp

**Status:** implementada
**Data:** 2026-11-30

## Contexto e problema
A associação precisa de um endereço público com as regras do grupo de WhatsApp, para enviar a quem entra no grupo e para a moderação citar quando necessário.

## Usuários
- **Participantes e novos membros** do grupo, na maioria pelo celular.
- **Moderação e diretoria**, que compartilham o link.

## Requisitos funcionais
- **RF-01** A página fica em `/#/regras-grupo-whatsapp`, com o título "Regras do Grupo do WhatsApp".
- **RF-02** Mostra as 6 regras numeradas, nesta ordem, com os itens em lista e o texto enviado pela associação, sem reescrita: Foco no desenvolvimento de jogos; Política e religião; Proibido conteúdo adulto; Sem flood ou spam; Respeito sempre; Moderação e desconforto.
- **RF-03** Abaixo das regras aparecem as frases "Ao participar do grupo, você concorda com estas regras." e "Dúvidas? Fale com a diretoria. 🙂".
- **RF-04** A página é acessível pelo menu principal (rótulo "Regras") e pelo rodapé ("Regras do grupo do WhatsApp").
- **RF-05** O texto fica em `src/data.js` (`groupRules`); a página só o exibe.

## Requisitos não funcionais
- **RNF-01** Em 360 px não há rolagem horizontal; o texto tem largura de leitura confortável no desktop.
- **RNF-02** Visual da identidade do site, com títulos de seção semânticos.
- **RNF-03** Com o item novo, o menu não quebra em duas linhas: a versão horizontal aparece a partir de 1280 px; abaixo disso, o botão "Menu".

## Cenários de aceite
- **CA-01 (RF-01 a RF-03)** Dado `/#/regras-grupo-whatsapp`, então aparecem o título, as 6 regras na ordem, com todos os itens, e as duas frases finais.
- **CA-02 (RF-04)** Dado o menu e o rodapé, quando clico no link, então a página abre.
- **CA-03 (RNF-01, RNF-03)** Dado 360 px, 1024 px e 1280 px, então não há rolagem horizontal nem menu quebrado.

## Fora de escopo
Link de convite do grupo, aceite registrado, formulário de denúncia e contatos da moderação.

## Pontos em aberto
Nenhum.
