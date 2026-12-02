# Admin guide

## Open the admin panel

Click the **©** sign at the bottom of any page, or go to `yourwebsite.com/admin`.

On the first login, use:

- **Email:** `info@adeebtechlab.com`
- **Password:** `tech123`

After signing in, open **Admin credentials** to choose a new email and password. The new password must have at least 8 characters. The updated credentials are kept in the current browser; clearing the site's browser storage restores the initial login. The public static site contains the initial login code, so this browser-side gate is not suitable for protecting confidential data. Use server-backed authentication if you need production-grade access control.

Changes save automatically **in the browser you're using**. Visitors see them only after you publish (see the last section).

## Add a project

1. **Projects › Add project.**
2. Fill in the required fields: **Project title**, **Page link** (filled in from the title), **Short summary** and **Main category**. Select an existing category or choose **Add category** to create one without leaving the project form.
3. Add what you have: client, status, date, cover image, logo, screenshots, description, challenge, what you built, key features (one per line), technologies (press Enter after each), live link and other links.
4. Select **Publish**, or **Save draft** to finish later. **Save and preview** opens the page as visitors will see it.

Tips:
- A wide screenshot (about 16:10) makes the best cover. Screenshots can also be saved in `public/projects/` and entered as a site path, such as `/projects/my-site.webp`.
- Technologies that match your technology stack show their logo. List real technologies (React, PHP, WordPress…), not the kind of project ("Website") or where it is published ("Chrome Extension"). Put app store and extension pages under **Other links**.
- **Featured** projects appear first and on the homepage.
- Turn on **In-house project** for our own websites and products, so visitors don't mistake them for client work. They get an "In-house" badge.

## Manage projects

On **Projects** you can:
- switch **Published / Draft**
- mark as **featured** (star)
- filter the list by project category
- **copy the link** to send to a client
- **preview**, **duplicate**, **edit** or **delete**
- change the order with the small arrows (clear filters first)

## Services and project categories

**Services** lists the web services shown in the Services section. Add, edit, reorder or delete services there. Project categories are separate: create one from **Add category** in the project editor. Categories are used to group and filter projects in the Work section and do not add or change services.

## Clients

**Clients** holds the businesses you've worked with. Add a logo, website and industry, and choose whether to show them on the website. You can link a client to a project in the project editor.

Only add a testimonial if the client actually said it and agreed to show it.

## Technology stack

**Technology stack** controls the "Technologies we use" section. Add a technology, choose its group and logo, reorder it, or hide it.

## Site content

**Site content** edits the company name and tagline, the hero heading, typing words and introduction, the WhatsApp number and default message, email, hours and offices, the CEO section, the process steps and the social links. Select **Save changes** at the bottom.

## Publish your changes

1. **Publish & backup › Download publish file.** You get `site-data.json`.
2. In the project folder, replace `src/data/site-data.json` with that file.
3. Redeploy the website. On Vercel, push to GitHub and it rebuilds automatically.

After that, every visitor sees your changes.

## Backups and other computers

- **Download backup** saves everything, including drafts. Do it before big changes.
- **Import from a file** loads a backup or a publish file into the browser, for example to continue editing on another computer.
- **Discard changes** returns this browser to the published version.

## Images and storage

Uploaded images are resized and saved in the browser, which holds about 5 MB. The storage bar on the dashboard shows how much is used. For many or large images, use **Or paste an image link** instead, with Cloudinary links or files placed in the project's `public/images/` folder (link them as `/images/file-name.jpg`).
