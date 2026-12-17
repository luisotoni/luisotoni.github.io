---
layout: layouts/post.njk
langKey: pt
active: blog
root: "../"
path: blog/conditional-access-2026-updates.html
title: "Conditional Access em 2026: O Que Mudou - Luís Otoni"
headline: "Conditional Access em 2026: O Que Mudou"
description: "Resumo das principais mudanças em Conditional Access anunciadas pela Microsoft em 2026 — segurança de agentes de IA, enforcement de exclusões, passkeys e mais, com fontes oficiais e checklist de ação."
excerpt: "Segurança de agentes de IA, enforcement de exclusões, passkeys e mais — as mudanças que a Microsoft anunciou em 2026 e o que revisar agora."
keywords: "Conditional Access, Microsoft Entra, Entra ID, Segurança, MFA, Passkeys, Zero Trust"
date: 2026-09-03
readTime: 9
categorySlug: security
tags: ["Conditional Access", "Microsoft Entra", "Segurança"]
icon: "🔒"
ctaIcon: "🔒"
ctaHeading: "Precisa Revisar suas Políticas de Conditional Access?"
ctaText: "Posso ajudar sua empresa a auditar e ajustar as políticas de acordo com essas mudanças, com segurança e sem travar usuários legítimos."
ctaButton: "Falar com Especialista"
jsonld: |
  <script type="application/ld+json">
  {
      "@context": "https://schema.org",
      "@type": "Article",
      "headline": "Conditional Access em 2026: O Que Mudou",
      "description": "Resumo das principais mudanças em Conditional Access anunciadas pela Microsoft em 2026 — segurança de agentes de IA, enforcement de exclusões, passkeys e mais, com fontes oficiais e checklist de ação.",
      "image": "https://luisotoni.github.io/images/og-image.jpg",
      "author": {
          "@type": "Person",
          "name": "Luís Otoni",
          "url": "https://luisotoni.github.io/about.html"
      },
      "publisher": {
          "@type": "Person",
          "name": "Luís Otoni"
      },
      "datePublished": "2026-09-03",
      "dateModified": "2026-09-03",
      "mainEntityOfPage": {
          "@type": "WebPage",
          "@id": "https://luisotoni.github.io/blog/conditional-access-2026-updates.html"
      },
      "inLanguage": "pt-BR"
  }
  </script>
---
A Microsoft mudou mais o Conditional Access em 2026 do que em qualquer ano recente — e boa parte dessas mudanças altera o comportamento de políticas que já estão em produção nos seus clientes, sem que ninguém precise tocar em nada. Reuni aqui as mudanças que realmente importam, o que cada uma implica na prática, e o que vale revisar agora.

## 1. Segurança para agentes de IA

O Conditional Access ganhou controles específicos para contas de **agentes de IA** (Copilot agents e cenários similares). Agora é possível incluir ou excluir agentes de forma granular nas políticas, aplicar regras baseadas no risco do agente, e exigir dispositivo compatível — inclusive em cenários com Windows 365 for Agents.

Isso veio acompanhado de novos planos de licença ("Conditional Access for agents" e "ID Protection for agents"), disponíveis via Microsoft Agent 365 e Microsoft 365 E7. O rollout começou no início de julho de 2026 e a previsão era concluir até o início de agosto.

**Implicação prática:** se a empresa já usa agentes de IA com contas próprias (não só usuários humanos passando por Copilot), essas contas provavelmente estão fora do escopo das políticas de Conditional Access atuais. Vale mapear quais agentes existem no tenant e decidir se entram nas mesmas políticas dos usuários ou em políticas dedicadas.

## 2. Enforcement mais rígido em políticas "Todos os recursos" com exclusões

Desde **15 de junho de 2026**, políticas de Conditional Access que miram "All resources" passaram a ser aplicadas também a sign-ins de client applications, mesmo quando existem exclusões de recurso configuradas na política.

**Implicação prática:** isso fecha uma brecha real. Antes, uma exclusão de recurso específica podia, sem intenção, deixar passar cenários de client app que deveriam estar cobertos pela política geral. Se você (ou algum cliente) tem políticas "All resources" combinadas com exclusões, o comportamento pode ter mudado silenciosamente em junho — vale testar de novo, não assumir que continua igual.

## 3. Conditional Access passa a valer no registro de credenciais

A partir de **13 de julho de 2026**, políticas que miram a ação "Register security info" também se aplicam ao provisionamento do Windows Hello for Business e ao registro do macOS Platform Single Sign-on — cenários que antes ficavam fora do escopo dessas políticas.

**Implicação prática:** se você tem uma política restritiva em cima de "Register security info" (por exemplo, exigindo rede confiável ou dispositivo gerenciado), ela agora alcança mais cenários do que alcançava antes de julho. Vale validar que usuários legítimos não fiquem travados ao provisionar Windows Hello ou macOS SSO.

## 4. Passkeys como autenticação padrão

A Microsoft está empurrando **passkeys** como método de autenticação padrão ao longo de 2026, parte de uma leva maior de atualizações de segurança no Entra ID (que também inclui a substituição de Custom controls por External MFA).

**Implicação prática:** a recomendação oficial é auditar as políticas de Conditional Access existentes antes do rollout completo, especificamente pra garantir que endpoints de serviço de backend não fiquem bloqueados sem querer durante o enrollment de passkey — é um dos conflitos mais citados nos relatos de quem já passou por essa transição.

## 5. SSPR só vai aceitar métodos formalmente registrados

A partir de **9 de novembro de 2026**, o self-service password reset vai parar de aceitar telefone ou e-mail que estão apenas no diretório, mas nunca foram formalmente registrados pelo usuário como método de autenticação.

**Implicação prática:** essa é a mudança com maior potencial de gerar chamados de suporte em massa se não for comunicada a tempo. Vale rodar um relatório de quantos usuários dependem hoje de métodos não-registrados pra SSPR, e criar uma campanha de registro antes de novembro — não depois.

## 6. Nova página de License Usage

O admin center do Microsoft Entra ganhou uma página de visibilidade de uso de licença (Microsoft Entra ID P1, P2 e Suite), cruzando com métricas de uso real de features como Conditional Access e risk-based Conditional Access.

**Implicação prática:** é uma ferramenta útil pra justificar upgrade de licenciamento com dado real de uso, em vez de estimativa — vale usar isso na próxima conversa sobre orçamento de segurança.

## O Que Fazer Agora

- Mapear quais agentes de IA existem no tenant e decidir sua cobertura de política
- Revisar (e testar de novo) políticas "All resources" que têm exclusões de recurso
- Validar que políticas sobre "Register security info" não bloqueiam Windows Hello ou macOS SSO legítimos
- Auditar políticas de CA em busca de conflitos com o enrollment de passkey
- Levantar quantos usuários dependem de métodos não-registrados pra SSPR, antes de 9 de novembro
- Usar a página de License Usage pra embasar decisões de licenciamento

## Fontes Oficiais

- [What's New in Microsoft Entra: July 2026 — Microsoft Tech Community](https://techcommunity.microsoft.com/blog/microsoft-entra-blog/whats-new-in-microsoft-entra-july-2026/4534631)
- [Upcoming Conditional Access change: Improved enforcement for policies with resource exclusions — Microsoft Tech Community](https://techcommunity.microsoft.com/blog/microsoft-entra-blog/upcoming-conditional-access-change-improved-enforcement-for-policies-with-resour/4488925)
- [Microsoft Entra ID security updates: What organizations need to do now — Microsoft Tech Community](https://techcommunity.microsoft.com/blog/microsoft-entra-blog/microsoft-entra-id-security-updates-what-organizations-need-to-do-now/4522024)
- [Overview of Conditional Access Authentication Strengths — Microsoft Learn](https://learn.microsoft.com/en-us/entra/identity/authentication/concept-authentication-strengths)
- [Microsoft Entra releases and announcements — Microsoft Learn](https://learn.microsoft.com/en-us/entra/fundamentals/whats-new)

**Nota:** algumas datas acima (como a mudança de SSPR em novembro) são anúncios de mudanças futuras — confirme sempre o status atual na documentação oficial antes de agir em produção.
