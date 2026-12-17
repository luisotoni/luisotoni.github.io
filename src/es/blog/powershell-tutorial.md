---
layout: layouts/post.njk
langKey: es
active: blog
root: "../"
path: blog/powershell-tutorial.html
title: "PowerShell para Administradores: De Básico a Avanzado - Luís Otoni"
headline: "PowerShell para Administradores: De Básico a Avanzado"
description: "Tutorial completo de PowerShell para administradores de sistemas. De básico a avanzado, con ejemplos prácticos para Microsoft 365 y Azure."
excerpt: "Tutorial completo de PowerShell enfocado en administración de sistemas Microsoft. Scripts prácticos y ejemplos reales."
keywords: "PowerShell, Tutorial, Administración de Sistemas, Microsoft 365, Azure, Automatización"
date: 2025-11-01
readTime: 20
categorySlug: tutorial
tags: ["PowerShell", "Scripting", "Tutorial"]
icon: "📝"
jsonld: |
  <script type="application/ld+json">
  {
      "@context": "https://schema.org",
      "@type": "Article",
      "headline": "PowerShell para Administradores: De Básico a Avanzado",
      "description": "Tutorial completo de PowerShell para administradores de sistemas. De básico a avanzado, con ejemplos prácticos para Microsoft 365 y Azure.",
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
      "datePublished": "2025-11-01",
      "dateModified": "2025-11-01",
      "mainEntityOfPage": {
          "@type": "WebPage",
          "@id": "https://luisotoni.github.io/es/blog/powershell-tutorial.html"
      },
      "inLanguage": "es"
  }
  </script>
---
PowerShell es la herramienta más poderosa en el arsenal de un administrador Microsoft. Sea gestionando Active Directory, Microsoft 365, Azure o Windows Server, dominar PowerShell es la diferencia entre ejecutar tareas manualmente y automatizar su infraestructura.

## 1. Fundamentos de PowerShell

### ¿Por qué PowerShell?

- **Automatización:** Ejecute tareas repetitivas automáticamente
- **Consistencia:** Los scripts producen resultados predecibles
- **Escala:** Gestione miles de objetos con un comando
- **Integración:** Funciona con Azure, M365, AD, Exchange, y más

### Cmdlets: La Base de Todo

Los cmdlets siguen el patrón **Verbo-Sustantivo**:

```powershell
Get-Process      # Obtiene procesos
Set-Location     # Define ubicación
New-Item         # Crea nuevo item
Remove-Item      # Elimina item
```

## 2. Trabajando con Objetos

PowerShell trabaja con objetos, no texto. Esto cambia todo.

### Pipeline: El Poder del |

```powershell
# Listar servicios detenidos
Get-Service | Where-Object {$_.Status -eq 'Stopped'}

# Obtener los 5 procesos que más consumen memoria
Get-Process | Sort-Object WorkingSet64 -Descending | Select-Object -First 5
```

## 3. Variables y Tipos de Datos

```powershell
# String
$nombre = "Luís Otoni"

# Array
$servidores = @("Server01", "Server02", "Server03")

# Hashtable
$usuario = @{
    Nombre = "Juan"
    Email = "juan@empresa.com"
}
```

## 4. Scripts y Funciones

```powershell
function Get-DiskSpace {
    [CmdletBinding()]
    param(
        [string[]]$ComputerName = $env:COMPUTERNAME
    )

    foreach ($computer in $ComputerName) {
        Get-WmiObject Win32_LogicalDisk -ComputerName $computer -Filter "DriveType=3" |
        Select-Object @{N='Computer';E={$computer}},
                      DeviceID,
                      @{N='SizeGB';E={[math]::Round($_.Size/1GB,2)}},
                      @{N='FreeGB';E={[math]::Round($_.FreeSpace/1GB,2)}}
    }
}
```

## 5. PowerShell para Microsoft 365

```powershell
# Instalar módulos necesarios
Install-Module Microsoft.Graph -Scope CurrentUser

# Conectar a Microsoft Graph
Connect-MgGraph -Scopes "User.Read.All", "Group.ReadWrite.All"

# Listar todos los usuarios
Get-MgUser -All | Select-Object DisplayName, UserPrincipalName, AccountEnabled
```

## 6. PowerShell para Azure

```powershell
# Conectar
Connect-AzAccount

# Listar VMs
Get-AzVM | Select-Object Name, ResourceGroupName, Location

# Iniciar VM
Start-AzVM -ResourceGroupName "RG-Produccion" -Name "VM-Web01"
```

## Conclusión

PowerShell es una habilidad esencial para cualquier administrador de sistemas Microsoft. Comience automatizando tareas simples y evolucione gradualmente hacia scripts más complejos.
