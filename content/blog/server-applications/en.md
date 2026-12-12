---
title: "Server applications on Zrzur: forms, reviews and decisions"
summary: How server applications work on Zrzur: build a form, choose who may apply, review answers, accept or refuse with a reason, and give roles at once. Plus join requests and tickets.
date: 2026-12-12
tags: server join application, staff application form, Zrzur applications, Discord applications alternative, join requests
cover: /blog/server-applications/cover-en.jpg
---
Some doors should not open for everyone at once: your moderation team, a verified-members area, a partnership. Since Zrzur 26.4, servers can take applications. People fill in a form, your reviewers read the answers and decide, and accepting someone gives them roles straight away. This guide shows how server applications work, from the first form to the final decision.

## Turn applications on

Every feature like this starts switched off in a new server. Open **Server settings → Features** and turn on **Applications**. A new **Applications** page then appears in the server settings.

That page holds three things for the whole server:

- **Reviewers**: the roles whose members read and decide applications. People who can manage the server always can.
- **Log channel**: new applications and every decision are written here, so your team sees what happened.
- **Forms**: one form for each thing people can apply for, such as staff, a team or a partnership.

## Build a form

Press **New form**. Give it a **Title** and a **Description** that says what it is for and what you expect. Then add your **Questions**: text, choices, a checkbox, members, roles, channels, pictures or files. Drag them into the order you want.

Then decide:

- **Who can apply**: a minimum account age in days, a minimum number of days as a member, and, if you like, only members with one of certain roles. People who don't meet these see why before they start, so nobody fills in a form for nothing.
- **When accepted**: the roles the person gets. They are given at once, and the applicant gets a message.
- **Days before applying again after a refusal**, and **Waiting applications at most**, so a busy form does not flood your team.
- **Reviewers of this form**: besides the server's reviewers, a form can add roles of its own, for example your team captains for a team form.

Press **Try the form** to see it as an applicant does. A form can be **Open** or **Closed**; when it is closed, nobody can apply with it.

## Post the Apply button

People find a form through its **panel message**: a message with the form's title, description and an **Apply** button. Pick a channel, change the **Button label** if you like, and press **Post panel**. Posting it again moves it to the channel you choose.

Members can also apply from the server menu, under **Applications → Apply**.

## How it feels for the applicant

After sending, the applicant sees a short note: the application was sent, and they will get a message when it is decided. Under **Applications → My applications** in the server menu, they can follow every application they sent and **Withdraw** one that is still waiting.

## Review answers

Reviewers open **Applications → Review applications** from the server menu. The list can be filtered by **Waiting**, **Accepted**, **Refused** and **Withdrawn**. Each application shows:

- the answers, question by question;
- how old the person's account is and how long they have been a member;
- the roles they have now.

On servers at level 3, reviewers can also **vote** yes or no and leave **private notes**. Only reviewers see them; the applicant never does. It helps a team decide together instead of in a side chat.

## Accept or refuse, with a reason

- **Accept**: the form's roles are given and the applicant gets a message.
- **Refuse**: you can write a **reason**. The applicant gets a message with it, and must wait the days you set before applying again.

Every decision also lands in the log channel. A clear reason saves you the same question in your DMs later.

## Applications, join requests and welcome questions

Applications are for people who are already in your server. To decide who gets in at all, use **Server settings → Access → Who can join**: with join requests, people ask to join your private server and can't see anything inside until your team approves them. The same page holds the **Rules to accept** and **Welcome questions**; our guide to [setting up a community server](/blog/set-up-community-server) walks through them.

The two work well together. One idea: keep most channels for a **Member** or **Verified** role, and let newcomers apply for it with a short form. How to set those roles up is in [roles and permissions explained](/blog/roles-and-permissions).

## Tickets, for everything else

Not every request is an application. When someone needs help, a question answered or a problem sorted out, **tickets** fit better. Turn them on in **Server settings → Features**. A ticket is a private channel: only the member who opened it, the roles you pick and people who see every channel can read it. A ticket can start with a short form, and with ticket kinds each kind can go to roles of its own.

## What next

Set up the roles your forms will give with [roles and permissions explained](/blog/roles-and-permissions), and keep your server calm with [AutoMod, slow mode and pauses](/blog/moderate-your-server). Everything that came with applications is in [the Zrzur 26.4.0 release notes](/blog/zrzur-26-4-0). Ready to try? [Open Zrzur](https://app.zrzur.com) and build your first form.
