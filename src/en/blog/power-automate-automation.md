---
layout: layouts/post.njk
langKey: en
active: blog
root: "../"
path: blog/power-automate-automation.html
title: "Automating Processes with Power Automate - Luís Otoni"
headline: "Automating Processes with Power Automate"
description: "Learn how to create efficient automation flows with Power Automate to save time and reduce manual errors."
excerpt: "Learn to create efficient automation flows with Power Automate to save time and reduce manual errors."
keywords: "Power Automate, Automation, Microsoft Flow, Workflows, Power Platform"
date: 2025-11-15
readTime: 10
categorySlug: power-platform
tags: ["Power Automate", "Automation", "Tutorial"]
iconImage: "images/PowerAutomate_scalable.svg"
jsonld: |
  <script type="application/ld+json">
  {
      "@context": "https://schema.org",
      "@type": "Article",
      "headline": "Automating Processes with Power Automate",
      "description": "Learn how to create efficient automation flows with Power Automate to save time and reduce manual errors.",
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
      "datePublished": "2025-11-15",
      "dateModified": "2025-11-15",
      "mainEntityOfPage": {
          "@type": "WebPage",
          "@id": "https://luisotoni.github.io/en/blog/power-automate-automation.html"
      },
      "inLanguage": "en"
  }
  </script>
---
Power Automate is Microsoft's automation tool that allows you to create no-code (or low-code) workflows to automate repetitive processes. In this practical guide, I'll show you how to get started with automations and share real-world examples.

## What is Power Automate?

Power Automate (formerly Microsoft Flow) is an automation platform that allows you to connect apps and services to create automated workflows. Think of it as "if this, then that" at enterprise scale.

### Types of Flows

- **Cloud Flows:** Cloud-based automations triggered by events
- **Desktop Flows (RPA):** Desktop task automation with UI automation
- **Business Process Flows:** Visual guides for business processes

## Common Use Cases

Before diving into the "how", let's look at some practical examples where Power Automate shines:

### 1. Approvals

- Purchase requests
- Time-off requests
- Document approvals
- Budget releases

### 2. Notifications

- Alerts when new items are created
- Deadline notifications
- Daily email summaries
- Alerts for changes in important documents

### 3. Data Synchronization

- SharePoint ↔ SQL Database
- Excel ↔ Dataverse
- Forms ↔ SharePoint Lists
- Dynamics 365 ↔ Legacy systems

## Creating Your First Flow

Let's create a simple but useful flow: notify the team in Teams when a new file is added to a specific SharePoint folder.

### Step 1: Access Power Automate

Navigate to `make.powerautomate.com` and sign in with your Microsoft 365 account.

### Step 2: Create a New Flow

1. Click "Create" in the side menu
2. Select "Automated cloud flow"
3. Give it a descriptive name: "Notify team - new SharePoint file"
4. Search and select the trigger: "When a file is created (properties only)" from SharePoint

### Step 3: Configure the Trigger

- **Site Address:** Select your SharePoint site
- **Library Name:** Choose the document library
- **Folder:** Specify the folder (or leave empty for entire library)

### Step 4: Add Action

1. Click "New step"
2. Search for "Teams" and select "Post message in a chat or channel"
3. Configure:
   - **Post as:** Flow bot
   - **Post in:** Channel
   - **Team:** Select your team
   - **Channel:** Choose the channel
   - **Message:** Use dynamic content

Example message:

```
📄 New file in SharePoint!

Name: {Name}
Created by: {Created By DisplayName}
Link: {Link to item}

Click the link to view the file.
```

### Step 5: Test and Save

1. Click "Test" in the top right corner
2. Select "Manually"
3. Upload a test file to SharePoint
4. Verify the notification arrived in Teams
5. Save the flow

## Advanced Flows: Approvals

Now let's create something more robust: an expense approval system.

### Scenario

Employee fills Form → Manager receives approval request → If approved, data goes to SharePoint and email is sent to finance → If rejected, requester receives feedback.

### Trigger

- **Connector:** Microsoft Forms
- **Trigger:** "When a new response is submitted"

### Actions

1. **Get response details** (Forms)
   - Captures all form responses
2. **Start and wait for an approval** (Approvals)
   - Approval type: Approve/Reject - First to respond
   - Title: "Expense Approval - {Responder's Email}"
   - Assigned to: manager's email
   - Details: Include form values
3. **Condition**
   - If Outcome = Approve
4. **Yes branch:**
   - Create item (SharePoint)
   - Send email (Office 365 Outlook) to finance
   - Send email to requester confirming approval
5. **No branch:**
   - Send email to requester with rejection feedback

## Best Practices

### 1. Clear Naming

- Use descriptive names for flows
- Rename actions to indicate purpose
- Use prefixes for organization (e.g., "FIN - Expense Approval")

### 2. Error Handling

- Configure "Configure run after" to catch failures
- Add error notifications
- Use scope to group actions and facilitate error handling

### 3. Performance

- Use polling triggers carefully (they consume runs)
- Implement "Do until" with timeout
- Avoid nested loops when possible
- Use "Apply to each" sparingly

### 4. Security

- Use shared connections carefully
- Implement DLP policies
- Don't store credentials in flows
- Use service accounts for shared connections

### 5. Maintainability

- Document complex flows
- Use variables for reused values
- Modularize with child flows when appropriate
- Keep flows simple - divide complexity

## Desktop Flows (RPA)

For automations involving desktop applications or legacy systems without APIs, use Desktop Flows.

### Use Cases

- Data entry in legacy systems
- Data extraction from PDFs or screens
- Automation of repetitive Windows tasks
- Integration with applications without API

### Getting Started

1. Install Power Automate Desktop (free with Windows 11)
2. Record your actions using the recorder
3. Refine the generated script
4. Test in different scenarios
5. Publish and schedule execution

## Popular Connectors

Power Automate has 400+ connectors. Here are the most used:

### Microsoft

- SharePoint - Document and list management
- Outlook - Email automation
- Teams - Communication and collaboration
- Planner - Task management
- Dataverse - Structured database

### Third-party

- SQL Server - Database operations
- Salesforce - CRM integration
- Mailchimp - Email marketing
- Twitter - Social media automation
- Twilio - SMS automation

## Governance and CoE

In enterprise implementations, governance is crucial:

### Center of Excellence (CoE) Kit

- Install Microsoft's free CoE Starter Kit
- Monitor usage and adoption
- Identify orphaned or broken flows
- Establish standards and templates
- Train makers

### DLP Policies

- Group connectors by sensitivity
- Block inappropriate connections
- Implement approvals for premium connectors

## Conclusion

Power Automate is a powerful tool that democratizes automation. With it, anyone can eliminate repetitive tasks and focus on what really matters.

Start small: automate something you do every day. Learn from the experience and expand gradually. Before you know it, you'll have saved hours of manual work every week.

**Next steps:** Visit make.powerautomate.com and create your first flow today. Use the available templates as a starting point.
