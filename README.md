# Michael Ibekwe — Portfolio

A static portfolio site: plain HTML, CSS, and JavaScript. No build step, no dependencies.

## Files

```
index.html            the page
styles.css            all styling
script.js             interactions (scroll effects, filters, cursor, menu)
photo.jpeg            hero portrait (4:5, black and white)
logos/
  cocos-logo.jpeg     Coco's Cookies & Creamery
  miko-logo.jpeg      Miko Interior Furniture
  infiniti-logo.jpeg  Infiniti Wears and Make More
README.md
```

File names are case-sensitive on Vercel: `photo.jpeg` is not the same as `Photo.JPEG` or `photo.jpg`.
If an image is missing, the site shows initials in its place instead of a broken image.

### Optional: link CalConverter

In `index.html`, find `YOUR-CALCONVERTER-URL`, replace it with the live address
(for example `https://your-calconverter.vercel.app`), and delete the word `hidden` from that same line.

## Preview locally

Open `index.html` in a browser, or serve the folder (closer to how Vercel serves it):

```powershell
python -m http.server 8000
```

Then visit http://localhost:8000.

## 1. Upload to GitHub

**Option A — in the browser (no Git needed)**

1. Go to https://github.com/new.
2. Repository name: `portfolio`. Leave "Add a README" unticked. Click **Create repository**.
3. On the next page click **uploading an existing file**.
4. Drag in `index.html`, `styles.css`, `script.js`, `photo.jpeg`, `README.md`, and the whole `logos` folder.
5. Click **Commit changes**.

**Option B — with Git**

```powershell
git init
git add .
git commit -m "Portfolio site"
git branch -M main
git remote add origin https://github.com/YOUR-USERNAME/portfolio.git
git push -u origin main
```

## 2. Import into Vercel as a new project

This creates a separate project. Your existing **CalConverter** project is not touched.

1. Go to https://vercel.com/new.
2. Under **Import Git Repository**, find the `portfolio` repo and click **Import**.
   (If it isn't listed, click **Adjust GitHub App Permissions** and give Vercel access to the repo.)
3. **Project Name:** `portfolio`. Make sure you are creating a new project, not selecting CalConverter.
4. **Framework Preset:** Other. Leave Build Command and Output Directory empty, Root Directory `./`.
5. Click **Deploy**. Vercel serves `index.html` from the root.

Every push to `main` on GitHub redeploys the site automatically.

If the name `portfolio` gives you a URL like `portfolio-xxxx.vercel.app`, that's because `portfolio.vercel.app`
is taken by someone else. You can rename the domain in **Project → Settings → Domains**.
