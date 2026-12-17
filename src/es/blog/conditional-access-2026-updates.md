---
layout: layouts/post.njk
langKey: es
active: blog
root: "../"
path: blog/conditional-access-2026-updates.html
title: "Conditional Access en 2026: Qué Cambió - Luís Otoni"
headline: "Conditional Access en 2026: Qué Cambió"
description: "Resumen de los principales cambios en Conditional Access anunciados por Microsoft en 2026 — seguridad de agentes de IA, enforcement de exclusiones, passkeys y más, con fuentes oficiales y checklist de acción."
excerpt: "Seguridad de agentes de IA, enforcement de exclusiones, passkeys y más — los cambios que Microsoft anunció en 2026 y qué revisar ahora."
keywords: "Conditional Access, Microsoft Entra, Entra ID, Seguridad, MFA, Passkeys, Zero Trust"
date: 2026-09-03
readTime: 9
categorySlug: security
tags: ["Conditional Access", "Microsoft Entra", "Seguridad"]
icon: "🔒"
ctaIcon: "🔒"
ctaHeading: "¿Necesita Revisar sus Políticas de Conditional Access?"
ctaText: "Puedo ayudar a su empresa a auditar y ajustar las políticas de acuerdo con estos cambios, con seguridad y sin bloquear usuarios legítimos."
ctaButton: "Hablar con un Especialista"
jsonld: |
  <script type="application/ld+json">
  {
      "@context": "https://schema.org",
      "@type": "Article",
      "headline": "Conditional Access en 2026: Qué Cambió",
      "description": "Resumen de los principales cambios en Conditional Access anunciados por Microsoft en 2026 — seguridad de agentes de IA, enforcement de exclusiones, passkeys y más, con fuentes oficiales y checklist de acción.",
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
          "@id": "https://luisotoni.github.io/es/blog/conditional-access-2026-updates.html"
      },
      "inLanguage": "es"
  }
  </script>
---
Microsoft cambió más en Conditional Access en 2026 que en cualquier año reciente — y buena parte de esos cambios altera el comportamiento de políticas que ya están en producción en tus clientes, sin que nadie necesite tocar nada. Reuní aquí los cambios que realmente importan, qué implica cada uno en la práctica, y qué vale la pena revisar ahora.

## 1. Seguridad para agentes de IA

Conditional Access ganó controles específicos para cuentas de **agentes de IA** (Copilot agents y escenarios similares). Ahora es posible incluir o excluir agentes de forma granular en las políticas, aplicar reglas basadas en el riesgo del agente, y exigir dispositivo compatible — incluso en escenarios con Windows 365 for Agents.

Esto llegó acompañado de nuevos planes de licencia ("Conditional Access for agents" y "ID Protection for agents"), disponibles vía Microsoft Agent 365 y Microsoft 365 E7. El rollout comenzó a inicios de julio de 2026 y se esperaba que concluyera a inicios de agosto.

**Implicación práctica:** si la empresa ya usa agentes de IA con cuentas propias (no solo usuarios humanos interactuando con Copilot), esas cuentas probablemente están fuera del alcance de las políticas actuales de Conditional Access. Vale la pena mapear qué agentes existen en el tenant y decidir si entran en las mismas políticas que los usuarios o en políticas dedicadas.

## 2. Enforcement más estricto en políticas "Todos los recursos" con exclusiones

Desde el **15 de junio de 2026**, las políticas de Conditional Access que apuntan a "All resources" pasaron a aplicarse también a los sign-ins de client applications, incluso cuando existen exclusiones de recurso configuradas en la política.

**Implicación práctica:** esto cierra una brecha real. Antes, una exclusión de recurso específica podía, sin intención, dejar pasar escenarios de client app que deberían estar cubiertos por la política general. Si tú (o algún cliente) tienen políticas "All resources" combinadas con exclusiones, el comportamiento pudo haber cambiado silenciosamente en junio — vale la pena probar de nuevo, no asumir que sigue igual.

## 3. Conditional Access pasa a aplicar en el registro de credenciales

A partir del **13 de julio de 2026**, las políticas que apuntan a la acción "Register security info" también se aplican al aprovisionamiento de Windows Hello for Business y al registro de macOS Platform Single Sign-on — escenarios que antes quedaban fuera del alcance de estas políticas.

**Implicación práctica:** si tienes una política restrictiva sobre "Register security info" (por ejemplo, exigiendo red confiable o dispositivo administrado), ahora alcanza más escenarios de los que alcanzaba antes de julio. Vale la pena validar que los usuarios legítimos no queden bloqueados al aprovisionar Windows Hello o macOS SSO.

## 4. Passkeys como autenticación predeterminada

Microsoft está impulsando **passkeys** como método de autenticación predeterminado a lo largo de 2026, parte de una ola más amplia de actualizaciones de seguridad en Entra ID (que también incluye reemplazar Custom controls por External MFA).

**Implicación práctica:** la recomendación oficial es auditar las políticas de Conditional Access existentes antes del rollout completo, específicamente para garantizar que los endpoints de servicio backend no queden bloqueados sin querer durante el enrollment de passkey — uno de los conflictos más citados por quienes ya pasaron por esta transición.

## 5. SSPR solo aceptará métodos formalmente registrados

A partir del **9 de noviembre de 2026**, el self-service password reset dejará de aceptar números de teléfono o correos que solo existen en el directorio, pero que el usuario nunca registró formalmente como método de autenticación.

**Implicación práctica:** este es el cambio con mayor potencial de generar una ola de tickets de soporte si no se comunica a tiempo. Vale la pena correr un reporte de cuántos usuarios dependen hoy de métodos no registrados para SSPR, y lanzar una campaña de registro antes de noviembre — no después.

## 6. Nueva página de License Usage

El admin center de Microsoft Entra ganó una página de visibilidad de uso de licencia (Microsoft Entra ID P1, P2 y Suite), cruzada con métricas de uso real de funciones como Conditional Access y risk-based Conditional Access.

**Implicación práctica:** es una herramienta útil para justificar un upgrade de licenciamiento con datos reales de uso, en lugar de estimaciones — vale la pena usarla en la próxima conversación sobre presupuesto de seguridad.

## Qué Hacer Ahora

- Mapear qué agentes de IA existen en el tenant y decidir su cobertura de política
- Revisar (y volver a probar) políticas "All resources" que tienen exclusiones de recurso
- Validar que las políticas sobre "Register security info" no bloqueen el aprovisionamiento legítimo de Windows Hello o macOS SSO
- Auditar las políticas de CA en busca de conflictos con el enrollment de passkey
- Identificar cuántos usuarios dependen de métodos no registrados para SSPR, antes del 9 de noviembre
- Usar la página de License Usage para respaldar decisiones de licenciamiento

## Fuentes Oficiales

- [What's New in Microsoft Entra: July 2026 — Microsoft Tech Community](https://techcommunity.microsoft.com/blog/microsoft-entra-blog/whats-new-in-microsoft-entra-july-2026/4534631)
- [Upcoming Conditional Access change: Improved enforcement for policies with resource exclusions — Microsoft Tech Community](https://techcommunity.microsoft.com/blog/microsoft-entra-blog/upcoming-conditional-access-change-improved-enforcement-for-policies-with-resour/4488925)
- [Microsoft Entra ID security updates: What organizations need to do now — Microsoft Tech Community](https://techcommunity.microsoft.com/blog/microsoft-entra-blog/microsoft-entra-id-security-updates-what-organizations-need-to-do-now/4522024)
- [Overview of Conditional Access Authentication Strengths — Microsoft Learn](https://learn.microsoft.com/en-us/entra/identity/authentication/concept-authentication-strengths)
- [Microsoft Entra releases and announcements — Microsoft Learn](https://learn.microsoft.com/en-us/entra/fundamentals/whats-new)

**Nota:** algunas fechas mencionadas arriba (como el cambio de SSPR en noviembre) son anuncios de cambios futuros — confirma siempre el estado actual en la documentación oficial antes de actuar en producción.
