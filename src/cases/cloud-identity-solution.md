---
layout: layouts/case.njk
langKey: pt
root: "../"
path: cases/cloud-identity-solution.html
order: 6
categorySlug: security
icon: "🔑"
headline: "Gestão de Identidade Cloud Enterprise"
tagline: "Unificação de identidades com Microsoft Entra ID e segurança enterprise"
excerpt: "Implementação de gestão de identidade cloud com Microsoft Entra ID, SSO, MFA e Conditional Access para ambiente corporativo complexo."
title: "Gestão de Identidade Cloud Enterprise - Luís Otoni"
description: "Projeto de implementação de gestão de identidade cloud com Microsoft Entra ID, SSO, MFA e Conditional Access para ambiente corporativo complexo."
cardTags:
  - { text: "Entra ID", primary: true }
  - { text: "Identity" }
  - { text: "Security" }
techTags:
  - { text: "Microsoft Entra ID", primary: true }
  - { text: "Entra ID Governance", primary: true }
  - { text: "Conditional Access", primary: true }
  - { text: "Multi-Factor Authentication", primary: true }
  - { text: "Privileged Identity Management", primary: true }
  - { text: "Azure AD B2B", primary: true }
  - { text: "SAML / OAuth / OIDC" }
  - { text: "Passwordless Authentication" }
  - { text: "Seamless SSO" }
  - { text: "Identity Protection" }
  - { text: "Access Reviews" }
  - { text: "Entitlement Management" }
detailBoxes:
  - { icon: "🏢", label: "Cliente", value: "Grupo empresarial com 3 empresas e múltiplos domínios" }
  - { icon: "📅", label: "Duração", value: "5 meses (Planejamento + Implementação)" }
  - { icon: "👥", label: "Usuários", value: "2.500 usuários em 3 tenants Microsoft 365" }
  - { icon: "🔐", label: "SSO Apps", value: "45 aplicações integradas com Single Sign-On" }
challengeIntro: "O grupo empresarial enfrentava complexidade significativa na gestão de identidades cloud:"
challengeList:
  - "3 tenants Microsoft 365 independentes (resultado de aquisições)"
  - "Usuários com múltiplas contas em diferentes sistemas"
  - "Sem Single Sign-On - usuários decoravam 8+ senhas diferentes"
  - "Processo manual de onboarding/offboarding demorado"
  - "Acesso de parceiros externos sem controle adequado"
  - "Administradores com privilégios permanentes sem auditoria"
  - "Aplicações SaaS com autenticação própria"
  - "Sem MFA para acessos críticos"
solutionIntro: ""
phases:
  - title: "Fase 1: Discovery e Planejamento"
    items:
      - "Inventário completo dos 3 tenants Microsoft 365"
      - "Identificação de conflitos de UPN e email"
      - "Mapeamento de todas as aplicações e métodos de autenticação"
      - "Definição de arquitetura de identidade target"
      - "Plano de consolidação de tenants"
      - "Comunicação e change management para usuários"
  - title: "Fase 2: Configuração do Microsoft Entra ID"
    items:
      - "Configuração do tenant principal com custom domains"
      - "Definição de naming convention e UPN strategy"
      - "Configuração de licenciamento (Entra ID P2)"
      - "Setup de grupos administrativos e RBAC"
      - "Configuração de branding customizado"
      - "Preparação de break-glass accounts"
  - title: "Fase 3: Consolidação de Identidades Cloud"
    items:
      - "Configuração de Cross-Tenant Synchronization"
      - "Federação entre tenants com B2B Direct Connect"
      - "Setup de Seamless Single Sign-On entre ambientes"
      - "Configuração de External Identities"
      - "Unificação de grupos e permissões"
      - "Passwordless authentication (FIDO2, Windows Hello)"
  - title: "Fase 4: Segurança de Identidade"
    items:
      - "Roll-out de MFA para todos os usuários (Microsoft Authenticator)"
      - "Implementação de Conditional Access policies"
      - "Configuração de Identity Protection (risk-based policies)"
      - "Setup de Privileged Identity Management (PIM)"
      - "Bloqueio de legacy authentication"
      - "Configuração de self-service password reset (SSPR)"
  - title: "Fase 5: Integração de Aplicações"
    items:
      - "Integração de 45 aplicações com Entra ID SSO"
      - "Configuração de SAML para aplicações enterprise"
      - "Setup de OAuth/OIDC para aplicações modernas"
      - "Enterprise App Gallery para apps padrão"
      - "Federação com SaaS críticos (Salesforce, SAP, etc.)"
      - "App Governance para monitoramento"
  - title: "Fase 6: Colaboração Externa"
    items:
      - "Configuração de Azure AD B2B para parceiros"
      - "Setup de Entitlement Management com access packages"
      - "Políticas de convite e aprovação"
      - "Access Reviews automáticos para guests"
      - "Integração com parceiros críticos"
      - "Self-service para solicitação de acesso"
resultsStats:
  - { icon: "🔐", value: "100%", label: "Usuários com MFA ativo" }
  - { icon: "🔑", value: "45", label: "Aplicações com SSO integrado" }
  - { icon: "⏱️", value: "90%", label: "Redução no tempo de onboarding" }
  - { icon: "📞", value: "75%", label: "Redução em chamados de senha" }
resultsBenefits:
  - "Experiência unificada - uma identidade para tudo"
  - "Login sem senha no Windows com Windows Hello"
  - "Self-service password reset reduzindo help desk"
  - "Acesso just-in-time para administradores (PIM)"
  - "Detecção automática de sign-ins arriscados"
  - "Onboarding de novos funcionários em minutos"
  - "Offboarding automatizado com revogação imediata"
  - "Colaboração segura com parceiros externos"
  - "Auditoria completa de todos os acessos"
  - "Require MFA for all users: Proteção básica para todos"
  - "Block legacy auth: Eliminar protocolos inseguros"
  - "Require compliant device: Acesso a dados sensíveis apenas de devices gerenciados"
  - "Block high-risk sign-ins: Proteção contra credenciais comprometidas"
  - "Require approved app: Acesso mobile apenas via apps corporativos"
  - "Session controls: Timeout e frequência de re-autenticação"
testimonialQuote: "Unificar três empresas com sistemas de identidade diferentes parecia impossível. O projeto de identidade cloud transformou completamente nossa gestão de acessos. Nossos usuários adoraram o SSO - de 8 senhas diferentes para uma única experiência de login. E a segurança nunca foi tão robusta com MFA e acesso condicional."
testimonialAuthor: "Diretor de TI, Grupo Empresarial"
---
