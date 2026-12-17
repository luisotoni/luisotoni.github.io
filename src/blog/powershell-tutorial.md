---
layout: layouts/post.njk
langKey: pt
active: blog
root: "../"
path: blog/powershell-tutorial.html
title: "PowerShell para Administradores: Do Básico ao Avançado - Luís Otoni"
headline: "PowerShell para Administradores: Do Básico ao Avançado"
description: "Tutorial completo de PowerShell focado em administração de sistemas Microsoft. Scripts práticos, exemplos reais e melhores práticas."
excerpt: "Tutorial completo de PowerShell focado em administração de sistemas Microsoft. Scripts práticos e exemplos reais."
keywords: "PowerShell, Scripting, Windows Administration, Azure PowerShell, Microsoft 365 PowerShell, Automation"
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
      "headline": "PowerShell para Administradores: Do Básico ao Avançado",
      "description": "Tutorial completo de PowerShell focado em administração de sistemas Microsoft. Scripts práticos, exemplos reais e melhores práticas.",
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
          "@id": "https://luisotoni.github.io/blog/powershell-tutorial.html"
      },
      "inLanguage": "pt-BR"
  }
  </script>
---
PowerShell é a ferramenta mais poderosa no arsenal de um administrador Microsoft. Desde automação de tarefas simples até gerenciamento complexo de Azure e Microsoft 365, dominar PowerShell multiplica sua produtividade. Neste tutorial completo, vou guiá-lo do básico ao avançado com exemplos práticos.

## 1. Fundamentos do PowerShell

### O Que é PowerShell?

PowerShell é uma linguagem de scripting e shell de linha de comando desenvolvida pela Microsoft. Diferente de shells tradicionais que trabalham com texto, PowerShell trabalha com **objetos**, o que a torna muito mais poderosa.

### Versões do PowerShell

- **Windows PowerShell 5.1:** Incluído no Windows, usa .NET Framework
- **PowerShell 7+:** Cross-platform (Windows, Linux, macOS), usa .NET Core

**Recomendação:** Use PowerShell 7 para novos scripts. Instale via `winget install Microsoft.PowerShell`

### Primeiros Comandos

PowerShell usa o padrão **Verb-Noun** para comandos (chamados cmdlets):

```powershell
# Listar processos
Get-Process

# Listar serviços
Get-Service

# Obter ajuda sobre um comando
Get-Help Get-Process -Full

# Descobrir comandos disponíveis
Get-Command -Verb Get -Noun *Service*
```

### Pipeline - O Poder do PowerShell

O pipeline (`|`) passa objetos de um comando para outro:

```powershell
# Listar processos consumindo mais de 100MB de memória
Get-Process | Where-Object {$_.WorkingSet64 -gt 100MB}

# Parar serviços que começam com "Print"
Get-Service -Name Print* | Stop-Service

# Exportar usuários do AD para CSV
Get-ADUser -Filter * | Select-Object Name, Email | Export-Csv users.csv
```

## 2. Variáveis e Tipos de Dados

### Declarando Variáveis

```powershell
# Variáveis simples
$nome = "Luís Otoni"
$idade = 35
$ativo = $true

# Arrays
$servidores = @("Server01", "Server02", "Server03")

# Hashtables (dicionários)
$usuario = @{
    Nome = "João Silva"
    Email = "joao@empresa.com"
    Departamento = "TI"
}

# Acessando valores
$usuario.Nome
$servidores[0]
```

### Tipos Especiais

```powershell
# Strings multilinha (here-string)
$script = @"
Este é um texto
com múltiplas linhas
e preserva a formatação
"@

# Datas
$hoje = Get-Date
$amanha = $hoje.AddDays(1)
$formatado = $hoje.ToString("dd/MM/yyyy")
```

## 3. Estruturas de Controle

### Condicionais

```powershell
# If/ElseIf/Else
$disco = Get-Volume -DriveLetter C
if ($disco.SizeRemaining -lt 10GB) {
    Write-Warning "Disco C com pouco espaço!"
} elseif ($disco.SizeRemaining -lt 50GB) {
    Write-Host "Disco C precisa de atenção"
} else {
    Write-Host "Disco C OK"
}

# Switch
$diaSemana = (Get-Date).DayOfWeek
switch ($diaSemana) {
    "Monday"    { Write-Host "Início da semana!" }
    "Friday"    { Write-Host "Sextou!" }
    default     { Write-Host "Dia normal" }
}
```

### Loops

```powershell
# ForEach
$servidores = @("Server01", "Server02", "Server03")
foreach ($servidor in $servidores) {
    Test-Connection -ComputerName $servidor -Count 1
}

# ForEach-Object (no pipeline)
Get-Service | ForEach-Object {
    Write-Host "Serviço: $($_.Name) - Status: $($_.Status)"
}

# For
for ($i = 1; $i -le 10; $i++) {
    Write-Host "Iteração $i"
}

# While
$contador = 0
while ($contador -lt 5) {
    Write-Host "Contador: $contador"
    $contador++
}
```

## 4. Funções e Scripts

### Criando Funções

```powershell
# Função básica
function Get-DiskSpace {
    Get-Volume | Select-Object DriveLetter,
        @{N='SizeGB';E={[math]::Round($_.Size/1GB,2)}},
        @{N='FreeGB';E={[math]::Round($_.SizeRemaining/1GB,2)}}
}

# Função com parâmetros
function Test-ServerConnection {
    param(
        [Parameter(Mandatory=$true)]
        [string]$ServerName,

        [int]$Port = 3389,

        [int]$Timeout = 3000
    )

    $tcpClient = New-Object System.Net.Sockets.TcpClient
    try {
        $result = $tcpClient.BeginConnect($ServerName, $Port, $null, $null)
        $wait = $result.AsyncWaitHandle.WaitOne($Timeout, $false)

        if ($wait) {
            $tcpClient.EndConnect($result)
            return $true
        } else {
            return $false
        }
    } catch {
        return $false
    } finally {
        $tcpClient.Close()
    }
}

# Usando a função
Test-ServerConnection -ServerName "server01.empresa.com" -Port 443
```

### Scripts com Parâmetros

```powershell
# No início do arquivo .ps1
param(
    [Parameter(Mandatory=$true)]
    [string]$InputFile,

    [string]$OutputFolder = "C:\Output",

    [switch]$Verbose
)

# Validação de parâmetros avançada
param(
    [Parameter(Mandatory=$true)]
    [ValidateScript({Test-Path $_})]
    [string]$FilePath,

    [ValidateSet("CSV", "JSON", "XML")]
    [string]$Format = "CSV",

    [ValidateRange(1, 100)]
    [int]$MaxItems = 50
)
```

## 5. Tratamento de Erros

### Try/Catch/Finally

```powershell
try {
    # Código que pode falhar
    $content = Get-Content -Path "C:\arquivo.txt" -ErrorAction Stop
    Write-Host "Arquivo lido com sucesso"
} catch [System.IO.FileNotFoundException] {
    Write-Warning "Arquivo não encontrado!"
} catch {
    Write-Error "Erro inesperado: $($_.Exception.Message)"
} finally {
    # Sempre executa, mesmo com erro
    Write-Host "Operação finalizada"
}
```

### ErrorAction e ErrorVariable

```powershell
# Continuar mesmo com erros
Get-ChildItem -Path "C:\Pasta" -ErrorAction SilentlyContinue

# Capturar erros em variável
Get-Service -Name "ServicoInexistente" -ErrorAction SilentlyContinue -ErrorVariable erros
if ($erros) {
    Write-Warning "Houve erros: $erros"
}
```

## 6. Trabalhando com Active Directory

### Módulo AD

```powershell
# Importar módulo (necessário RSAT instalado)
Import-Module ActiveDirectory

# Buscar usuários
Get-ADUser -Filter {Enabled -eq $true} -Properties Email, Department |
    Select-Object Name, SamAccountName, Email, Department

# Criar novo usuário
New-ADUser -Name "Maria Santos" `
    -SamAccountName "msantos" `
    -UserPrincipalName "msantos@empresa.com" `
    -GivenName "Maria" `
    -Surname "Santos" `
    -Department "RH" `
    -Enabled $true `
    -AccountPassword (ConvertTo-SecureString "SenhaTemp123!" -AsPlainText -Force)

# Adicionar usuário a grupo
Add-ADGroupMember -Identity "GrupoTI" -Members "msantos"

# Buscar computadores inativos (90+ dias)
$dataLimite = (Get-Date).AddDays(-90)
Get-ADComputer -Filter {LastLogonDate -lt $dataLimite} -Properties LastLogonDate |
    Select-Object Name, LastLogonDate
```

## 7. PowerShell para Azure

### Conectando ao Azure

```powershell
# Instalar módulo Azure
Install-Module -Name Az -Scope CurrentUser

# Conectar (abre browser para autenticação)
Connect-AzAccount

# Listar subscriptions
Get-AzSubscription

# Selecionar subscription
Set-AzContext -SubscriptionId "xxxx-xxxx-xxxx"
```

### Gerenciando Recursos Azure

```powershell
# Listar VMs
Get-AzVM | Select-Object Name, ResourceGroupName, Location

# Iniciar/Parar VMs
Start-AzVM -ResourceGroupName "RG-Producao" -Name "VM-WebServer01"
Stop-AzVM -ResourceGroupName "RG-Producao" -Name "VM-WebServer01" -Force

# Criar Resource Group
New-AzResourceGroup -Name "RG-Teste" -Location "brazilsouth"

# Obter métricas de VM
Get-AzMetric -ResourceId "/subscriptions/.../Microsoft.Compute/virtualMachines/VM01" `
    -MetricName "Percentage CPU" -TimeGrain 00:05:00
```

## 8. PowerShell para Microsoft 365

### Conectando aos Serviços

```powershell
# Instalar módulos necessários
Install-Module Microsoft.Graph -Scope CurrentUser
Install-Module ExchangeOnlineManagement -Scope CurrentUser

# Conectar ao Microsoft Graph
Connect-MgGraph -Scopes "User.Read.All", "Group.ReadWrite.All"

# Conectar ao Exchange Online
Connect-ExchangeOnline -UserPrincipalName admin@empresa.com
```

### Gerenciando Usuários M365

```powershell
# Listar todos os usuários
Get-MgUser -All | Select-Object DisplayName, UserPrincipalName, AccountEnabled

# Criar novo usuário
$passwordProfile = @{
    Password = "SenhaTemp123!"
    ForceChangePasswordNextSignIn = $true
}

New-MgUser -DisplayName "João Silva" `
    -UserPrincipalName "jsilva@empresa.onmicrosoft.com" `
    -MailNickname "jsilva" `
    -AccountEnabled `
    -PasswordProfile $passwordProfile

# Atribuir licença
$userId = (Get-MgUser -UserId "jsilva@empresa.onmicrosoft.com").Id
$skuId = (Get-MgSubscribedSku | Where-Object SkuPartNumber -eq "ENTERPRISEPACK").SkuId

Set-MgUserLicense -UserId $userId -AddLicenses @{SkuId = $skuId} -RemoveLicenses @()
```

### Gerenciando Exchange Online

```powershell
# Listar mailboxes
Get-EXOMailbox | Select-Object DisplayName, PrimarySmtpAddress, RecipientTypeDetails

# Criar shared mailbox
New-Mailbox -Shared -Name "Suporte TI" -PrimarySmtpAddress "suporte@empresa.com"

# Dar permissão Full Access
Add-MailboxPermission -Identity "suporte@empresa.com" `
    -User "jsilva@empresa.com" -AccessRights FullAccess

# Relatório de mailbox sizes
Get-EXOMailbox -ResultSize Unlimited |
    Get-EXOMailboxStatistics |
    Select-Object DisplayName, TotalItemSize, ItemCount |
    Sort-Object TotalItemSize -Descending |
    Export-Csv "MailboxSizes.csv"
```

## 9. Scripts Práticos do Dia a Dia

### Relatório de Espaço em Disco

```powershell
function Get-DiskReport {
    param(
        [string[]]$ComputerName = $env:COMPUTERNAME
    )

    foreach ($computer in $ComputerName) {
        try {
            Get-CimInstance -ClassName Win32_LogicalDisk -ComputerName $computer |
                Where-Object DriveType -eq 3 |
                Select-Object @{N='Computer';E={$computer}},
                    DeviceID,
                    @{N='SizeGB';E={[math]::Round($_.Size/1GB,2)}},
                    @{N='FreeGB';E={[math]::Round($_.FreeSpace/1GB,2)}},
                    @{N='PercentFree';E={[math]::Round(($_.FreeSpace/$_.Size)*100,1)}}
        } catch {
            Write-Warning "Não foi possível conectar a $computer"
        }
    }
}

# Uso
Get-DiskReport -ComputerName "Server01", "Server02" |
    Where-Object PercentFree -lt 20 |
    Format-Table
```

### Backup de Group Policy Objects

```powershell
function Backup-AllGPOs {
    param(
        [string]$BackupPath = "C:\GPOBackups"
    )

    $date = Get-Date -Format "yyyy-MM-dd"
    $backupFolder = Join-Path $BackupPath $date

    if (-not (Test-Path $backupFolder)) {
        New-Item -ItemType Directory -Path $backupFolder | Out-Null
    }

    Get-GPO -All | ForEach-Object {
        $gpoName = $_.DisplayName -replace '[\\/:*?"<>|]', '_'
        Backup-GPO -Guid $_.Id -Path $backupFolder -Comment "Backup $date"
        Write-Host "Backup concluído: $($_.DisplayName)"
    }

    Write-Host "`nBackups salvos em: $backupFolder"
}

Backup-AllGPOs
```

### Monitoramento de Serviços Críticos

```powershell
$servicosCriticos = @(
    "W3SVC",      # IIS
    "MSSQLSERVER", # SQL Server
    "Spooler"      # Print Spooler
)

$resultado = foreach ($servico in $servicosCriticos) {
    $svc = Get-Service -Name $servico -ErrorAction SilentlyContinue

    [PSCustomObject]@{
        Servico = $servico
        Status = if ($svc) { $svc.Status } else { "Não encontrado" }
        StartType = if ($svc) { $svc.StartType } else { "N/A" }
    }
}

$servicosParados = $resultado | Where-Object Status -ne "Running"

if ($servicosParados) {
    Write-Warning "Serviços com problemas detectados:"
    $servicosParados | Format-Table

    # Enviar email de alerta
    # Send-MailMessage ...
}
```

## 10. Melhores Práticas

### Estilo de Código

- Use nomes descritivos para variáveis e funções
- Comente código complexo
- Use `-WhatIf` para testar antes de executar mudanças
- Prefira cmdlets nativos a comandos externos
- Use `-ErrorAction Stop` com try/catch

### Segurança

- Nunca hardcode senhas em scripts
- Use `Get-Credential` ou Azure Key Vault
- Assine scripts com certificado de código
- Configure Execution Policy adequadamente

### Performance

- Use `-Filter` ao invés de `Where-Object` quando possível
- Evite loops quando pipeline resolve
- Use `[System.Collections.ArrayList]` para grandes coleções
- Considere jobs paralelos para tarefas independentes

## Recursos para Continuar Aprendendo

- **Microsoft Learn:** Cursos gratuitos de PowerShell
- **PowerShell Gallery:** Módulos e scripts da comunidade
- **GitHub:** Repositórios com scripts de exemplo
- **Get-Help:** Documentação integrada (use `Update-Help`)

## Conclusão

PowerShell é uma habilidade essencial para qualquer administrador Microsoft. Este tutorial cobriu os fundamentos, mas PowerShell é vasto - continue praticando, automatizando tarefas do dia a dia, e explorando novos módulos.

**Dica final:** Comece automatizando uma tarefa que você faz manualmente toda semana. O tempo investido em aprender retornará multiplicado em produtividade.
