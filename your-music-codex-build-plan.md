# Your Music Codex Build Plan

## Project Overview

**Project Name:** Your Music  
**Project Type:** Musician community platform  
**Goal:** Build a modern web application where musicians can create profiles, form bands, share music and videos, post updates, participate in forums, list show dates, and connect with fans.

Your Music should feel like a community-driven platform for musicians, bands, and fans. The application should support user-generated content, media uploads, community discussion, and future expansion into messaging and fan engagement features.

---

## Core Tech Stack

### Framework

- Use **Next.js 16.x**
- Use the **App Router** architecture
- Use Server Components by default
- Use Client Components only when interactivity is required
- Use TypeScript throughout the project

### Language

- Use **TypeScript**
- Prefer strong typing for database models, form schemas, API responses, and component props
- Avoid using `any` unless absolutely necessary

### Styling

- Use **Tailwind CSS version 4**
- Use a global `globals.css` file for theme tokens
- Support both **light mode** and **dark mode**
- Use semantic design tokens such as:
  - `background`
  - `foreground`
  - `card`
  - `card-foreground`
  - `primary`
  - `primary-foreground`
  - `secondary`
  - `muted`
  - `accent`
  - `border`
  - `input`
  - `ring`

### Icons

- Use **Lucide React** for icons
- Keep icons simple, consistent, and accessible
- Use icon sizing through Tailwind classes such as `size-4`, `size-5`, and `size-6`

---

## Authentication & User Management

### Authentication Provider

Use **better-auth** for authentication.

Required auth features:

- Sign up
- Sign in
- Sign out
- Session handling
- Server-side session checks
- Client-side auth state where needed
- Middleware/proxy route protection
- Role-based access control

### User Roles

Create a role system that supports at least:

- `USER`
- `MUSICIAN`
- `BAND_ADMIN`
- `MODERATOR`
- `ADMIN`

Roles should be used for:

- Admin dashboard access
- Forum moderation
- Band page management
- Content moderation
- Future platform management features

### Additional User Fields

Extend the user model with additional fields for the musician-focused platform.

Suggested user fields:

- `displayName`
- `username`
- `slug`
- `bio`
- `role`
- `avatarUrl`
- `headerImageUrl`
- `location`
- `websiteUrl`
- `youtubeUrl`
- `instagramUrl`
- `tiktokUrl`
- `spotifyUrl`
- `soundcloudUrl`
- `createdAt`
- `updatedAt`

Important:

- Do not allow regular users to set their own admin role during signup
- Admin role changes should happen through protected admin tools or trusted server actions only

---

## Database & ORM

### Database

Use **Neon Postgres** as the database.

### ORM

Use **Prisma v7**.

Required Prisma setup:

- Configure Prisma for Next.js 16.x
- Use a reusable Prisma client instance
- Configure the database connection through environment variables
- Create migrations for all schema changes
- Add seed data for development

### Core Models

Create database models for the following areas:

- Users
- Musician profiles
- Band pages
- Band members
- Forums
- Forum categories
- Threads
- Posts/replies
- Media uploads
- Music tracks
- Videos
- Events/show dates
- Comments
- Likes/reactions
- Follows
- Messages/conversations, if included in the first build phase

---

## Suggested Prisma Model Structure

### User

Represents authenticated users.

Fields should include:

- id
- name
- email
- emailVerified
- image
- username
- displayName
- slug
- bio
- role
- avatarUrl
- headerImageUrl
- location
- website/social links
- timestamps

### MusicianProfile

Represents a musician-specific public profile.

Fields should include:

- id
- userId
- stageName
- genres
- instruments
- influences
- bio
- location
- availableForCollaboration
- profile visibility
- timestamps

### Band

Represents a band page.

Fields should include:

- id
- name
- slug
- bio
- genre
- location
- avatarUrl
- headerImageUrl
- website/social links
- ownerId
- timestamps

### BandMember

Connects users to bands.

Fields should include:

- id
- bandId
- userId
- roleInBand
- isAdmin
- joinedAt

### ForumCategory

Represents top-level forum categories.

Fields should include:

- id
- name
- slug
- description
- sortOrder
- createdAt
- updatedAt

### Forum

Represents individual forums inside categories.

Fields should include:

- id
- categoryId
- name
- slug
- description
- sortOrder
- thread count
- post count
- timestamps

### Thread

Represents forum discussion threads.

Fields should include:

- id
- forumId
- authorId
- title
- slug
- content
- isPinned
- isLocked
- viewCount
- timestamps

### Post

Represents replies inside threads.

Fields should include:

- id
- threadId
- authorId
- content
- timestamps

### MediaAsset

Represents uploaded files.

Fields should include:

- id
- userId
- bandId, optional
- type
- title
- description
- url
- fileKey
- mimeType
- size
- timestamps

### MusicTrack

Represents uploaded music.

Fields should include:

- id
- userId
- bandId, optional
- title
- slug
- description
- audioUrl
- coverImageUrl
- genre
- duration
- isPublic
- timestamps

### Video

Represents shared videos.

Fields should include:

- id
- userId
- bandId, optional
- title
- slug
- description
- videoUrl
- thumbnailUrl
- sourceType
- isPublic
- timestamps

### Event

Represents show dates and events.

Fields should include:

- id
- userId, optional
- bandId, optional
- title
- slug
- description
- venueName
- address
- city
- state
- startDate
- endDate
- ticketUrl
- isPublic
- timestamps

---

## Uploads

Use **UploadThing** for media uploads.

Required upload types:

- Profile images
- Header images
- Band images
- Music files
- Media assets
- Video thumbnails

Recommended upload routes:

- `profileImageUploader`
- `headerImageUploader`
- `bandImageUploader`
- `musicUploader`
- `mediaUploader`

Important upload behavior:

- Validate file type
- Validate file size
- Store uploaded file metadata in the database
- Restrict uploads to authenticated users
- Associate uploads with the correct user or band

---

## Forms & Validation

Use:

- **React Hook Form**
- **Zod**
- **@hookform/resolvers**

Create reusable form controls around this stack.

Reusable components should include:

- Text input
- Email input
- Password input
- Textarea
- Select
- Checkbox
- Switch
- File/image picker with preview
- Tiptap rich text editor field

Form standards:

- Use Zod schemas for all validation
- Use accessible labels
- Show field-level errors
- Use controlled form components where appropriate
- Keep form schemas close to their related feature
- Reuse form controls across profile, band, forum, post, and event forms

---

## Rich Text & Content

Use **Tiptap** for rich text editing.

Use Tiptap for:

- Forum threads
- Forum replies
- Band bios
- Musician bios
- Event descriptions
- Long-form posts or announcements

Rendering content:

- Store rich text content as HTML or structured JSON
- If rendering HTML, use `dangerouslySetInnerHTML` carefully
- Sanitize user-generated HTML before rendering
- Style rendered content with a reusable prose/content wrapper

Recommended display wrapper:

```tsx
<article className="prose max-w-none dark:prose-invert">
  <div dangerouslySetInnerHTML={{ __html: content }} />
</article>
```

Security note:

- Never render unsanitized user-generated HTML
- Add sanitization before saving or before rendering

---

## Main Application Features

### 1. Responsive Landing Page

Create a modern homepage for Your Music.

Sections:

- Hero section
- What Your Music is
- Features for musicians
- Features for bands
- Community/forum preview
- Music/media sharing section
- Call to action
- Footer

Tone:

- Creative
- Musician-friendly
- Community-focused
- Modern and polished

### 2. Authentication Pages

Build pages for:

- Sign in
- Sign up
- Sign out handling
- Auth error states

### 3. User Dashboard

Authenticated users should have a dashboard where they can:

- Edit profile
- Upload avatar/header image
- Manage music uploads
- Manage videos
- Manage events
- View bands they belong to
- View forum activity

### 4. Musician Profiles

Public profile pages should show:

- Avatar
- Header image
- Display name/stage name
- Bio
- Genres
- Instruments
- Location
- Social links
- Uploaded tracks
- Videos
- Events/show dates
- Bands

### 5. Band Pages

Band pages should show:

- Band name
- Header image
- Logo/avatar
- Bio
- Genre
- Location
- Members
- Music
- Videos
- Events
- Social links

Band admins should be able to:

- Edit band profile
- Add/remove members
- Manage band media
- Manage band events

### 6. Forums & Community

Build a forum system with:

- Forum categories
- Forums
- Threads
- Replies
- Thread counts
- Reply counts
- Last activity
- Pinned threads
- Locked threads
- Moderation tools

Forum pages:

- `/forums`
- `/forums/[forumSlug]`
- `/forums/[forumSlug]/[threadSlug]`
- `/forums/new-thread`

### 7. Music Uploads

Allow musicians and bands to upload and share music.

Music features:

- Track title
- Description
- Genre
- Audio file
- Cover image
- Public/private status
- Basic music player UI

### 8. Video Sharing

Allow users and bands to share videos.

Video support can include:

- External video links, such as YouTube
- Uploaded thumbnails
- Video title and description
- Association with user or band

### 9. Events / Show Dates

Allow musicians and bands to create event listings.

Event fields:

- Title
- Description
- Venue name
- Address/location
- Date/time
- Ticket link
- Associated user or band

Public event pages should be easy to browse and share.

### 10. Fan Interaction

Initial fan interaction features:

- Follow musician
- Follow band
- Like/react to posts or tracks
- Comment on music or videos

Future fan features:

- Notifications
- Fan profile pages
- Saved/favorite tracks
- Private messaging

### 11. Messaging / Community Features

Messaging can be added as a later phase.

Possible messaging features:

- User-to-user messages
- Band inquiries
- Collaboration requests
- Conversation inbox
- Read/unread status

---

## Admin System

Create an admin dashboard for users with the `ADMIN` role.

Admin features:

- View users
- Update user roles
- Moderate profiles
- Moderate bands
- Moderate forum threads/posts
- Lock/unlock threads
- Pin/unpin threads
- Delete inappropriate content
- View uploaded media

Admin route examples:

- `/admin`
- `/admin/users`
- `/admin/forums`
- `/admin/media`
- `/admin/reports`

Admin requirements:

- Protect admin routes server-side
- Verify role before rendering admin content
- Never trust client-side role checks alone

---

## Suggested Route Structure

```txt
app/
  layout.tsx
  page.tsx
  globals.css

  (auth)/
    sign-in/
      page.tsx
    sign-up/
      page.tsx

  dashboard/
    page.tsx
    profile/
      page.tsx
    music/
      page.tsx
    videos/
      page.tsx
    events/
      page.tsx
    bands/
      page.tsx

  musicians/
    page.tsx
    [slug]/
      page.tsx

  bands/
    page.tsx
    new/
      page.tsx
    [slug]/
      page.tsx
    [slug]/edit/
      page.tsx

  forums/
    page.tsx
    [forumSlug]/
      page.tsx
    [forumSlug]/[threadSlug]/
      page.tsx

  music/
    page.tsx
    [slug]/
      page.tsx

  videos/
    page.tsx
    [slug]/
      page.tsx

  events/
    page.tsx
    [slug]/
      page.tsx

  admin/
    page.tsx
    users/
      page.tsx
    forums/
      page.tsx
    media/
      page.tsx

  api/
    uploadthing/
      route.ts
```

---

## Suggested Folder Structure

```txt
components/
  site/
    header.tsx
    footer.tsx
    mobile-nav.tsx
  dashboard/
    dashboard-shell.tsx
    dashboard-sidebar.tsx
  forms/
    form-field-control.tsx
    image-picker.tsx
    tiptap-field.tsx
  forums/
    forum-card.tsx
    thread-list.tsx
    post-card.tsx
  music/
    music-player.tsx
    track-card.tsx
  bands/
    band-card.tsx
    band-member-list.tsx
  profiles/
    profile-header.tsx
    social-links.tsx
  ui/
    shadcn components

lib/
  auth.ts
  db.ts
  permissions.ts
  slugify.ts
  uploadthing.ts
  utils.ts
  sanitize-html.ts

prisma/
  schema.prisma
  seed.ts

schemas/
  auth.schema.ts
  profile.schema.ts
  band.schema.ts
  forum.schema.ts
  music.schema.ts
  event.schema.ts

server/
  actions/
    profile.actions.ts
    band.actions.ts
    forum.actions.ts
    music.actions.ts
    event.actions.ts
    admin.actions.ts
```

---

## Development Phases

### Phase 1: Foundation

Build the foundation first.

Tasks:

- Set up Next.js 16.x with TypeScript
- Configure Tailwind CSS v4
- Add light/dark mode support
- Add Lucide icons
- Set up Prisma v7
- Connect to Neon Postgres
- Set up better-auth
- Create basic layout
- Create reusable header/footer
- Create route protection helpers

### Phase 2: Database Schema

Tasks:

- Create user role enum
- Extend user-related models
- Create profile models
- Create band models
- Create forum models
- Create media models
- Create music/video/event models
- Run migrations
- Add seed data

### Phase 3: Auth & Dashboard

Tasks:

- Build sign in page
- Build sign up page
- Build dashboard layout
- Add protected dashboard routes
- Add profile update form
- Add avatar/header image upload
- Add reusable form components

### Phase 4: Forums

Tasks:

- Build forums landing page
- Build forum detail page
- Build thread detail page
- Add create thread form
- Add reply form
- Add Tiptap editor
- Add pinned/locked thread support
- Add forum seed data

### Phase 5: Musician Profiles & Bands

Tasks:

- Build public musician profile pages
- Build edit musician profile form
- Build band creation form
- Build band profile pages
- Add band member management
- Add profile/band media sections

### Phase 6: Music, Video & Events

Tasks:

- Add UploadThing routes for music and media
- Build music upload form
- Build track listing UI
- Build basic audio player
- Build video sharing form
- Build event creation form
- Build public event pages

### Phase 7: Admin & Moderation

Tasks:

- Build admin dashboard
- Add user management
- Add role update tools
- Add forum moderation tools
- Add media moderation tools
- Add protected admin-only server actions

### Phase 8: Polish & Production Readiness

Tasks:

- Improve responsive design
- Add loading states
- Add empty states
- Add error states
- Add metadata/SEO
- Add accessibility improvements
- Add form success/error toasts
- Add basic tests where useful
- Review security for uploads and rendered HTML

---

## Codex Instructions

When using Codex to build this project, follow these rules:

1. Make one feature at a time.
2. Do not rewrite unrelated files unless required.
3. Preserve the existing project structure.
4. Use TypeScript and strong typing.
5. Use Server Components by default.
6. Use Client Components only for forms, editors, upload widgets, interactive menus, and browser-only behavior.
7. Use Tailwind CSS v4 classes.
8. Use existing shadcn/ui components where available.
9. Use React Hook Form, Zod, and `@hookform/resolvers` for forms.
10. Use better-auth for authentication and authorization.
11. Use Prisma v7 for database access.
12. Use UploadThing for uploads.
13. Protect server actions with session checks.
14. Protect admin actions with role checks.
15. Sanitize rich text content before rendering.
16. Keep components reusable and feature-focused.
17. Do not add unnecessary dependencies.
18. Explain any major architectural changes before applying them.

---

## First Codex Prompt To Use

Use this prompt to start the project build:

```txt
You are helping build Your Music, a musician community platform using Next.js 16.x App Router, TypeScript, Tailwind CSS v4, Lucide icons, better-auth, Neon Postgres, Prisma v7, UploadThing, React Hook Form, Zod, @hookform/resolvers, and Tiptap.

Follow the build plan in Your Music-codex-build-plan.md.

Start with Phase 1 only. Set up the project foundation without building advanced features yet. Create or update only the files needed for the foundation. Use Server Components by default, Client Components only when necessary, and keep the structure clean and scalable.

Before changing files, inspect the current project structure and summarize what already exists. Then implement the smallest safe set of changes for Phase 1.
```

---

## Recommended Feature Prompt Template

Use this prompt pattern for each feature:

```txt
Using the Your Music build plan, implement [FEATURE NAME].

Requirements:
- Use Next.js 16.x App Router
- Use TypeScript
- Use Tailwind CSS v4
- Use existing shadcn/ui components where available
- Use React Hook Form + Zod for forms
- Use Prisma v7 for database work
- Use better-auth session checks where needed
- Keep the implementation scoped to this feature
- Do not rewrite unrelated files
- Explain the files changed and why
```

---

## Notes For Future Expansion

Potential future features:

- Notifications
- Direct messaging
- Collaboration requests
- Fan subscriptions
- Music playlists
- Band auditions
- Venue pages
- Gig listings
- Musician availability calendar
- Search and filtering
- Tagging by genre, location, and instrument
- Public API for music/event data

