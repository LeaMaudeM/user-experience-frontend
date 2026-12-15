# User Experience Frontend

*Part of the **Active Portfolio** project.*

## Project Description

This is the frontend of **Active Portfolio**, a web app for keeping track of your professional experience in one place. It's for students and job seekers who want an easy way to record what they've done and what they're good at, so it's ready when they need it for a resume or an interview.

Each entry holds a short description and your years of experience, plus optional lists of your **technical skills**, **soft skills**, **awards** and **hobbies**.

With this frontend you can:

- **Add** a new experience entry
- **See all** your entries at once, or **look up a single one** by its ID
- **Update** an entry's description
- **Delete** an entry
- Get **clear error pages**: one for mistakes on the user's side (like an ID that doesn't exist) and one for server problems

## Context

This was a solo assignment at John Abbott College (April 2026). This repository is the frontend piece of Active Portfolio. The experience entries are stored by Active Portfolio's REST API, which lives separately, and this app sends all its requests to it.

## Purpose

The goal was to build a complete React frontend for an existing API, with:

- Full **CRUD** (create, read, update, delete) through `fetch` calls
- **Routing** between pages
- **Error handling** at every level: user errors, server errors, and an error boundary so one broken component doesn't crash the whole app
- Code split into small, reusable **components**
- **Documentation** generated from the code

## How it's built

- **React + TypeScript**, built with **Vite**
- **React Router** for the pages (`/add`, `/all`, `/single`, `/update`, `/delete`, plus the error pages)
- **React-Bootstrap** for the forms and alerts
- An **ErrorBoundary** component, and separate **UserError** and **SystemError** pages
- **TypeDoc** documentation generated from JSDoc comments (in the `docs/` folder)
- **ESLint** for code quality
