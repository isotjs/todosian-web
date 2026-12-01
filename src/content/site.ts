export const SITE_URL = "https://todosian.ismailtiryaki.dev";
export const REPO_URL = "https://github.com/isotjs/todosian-app";
export const RELEASES_URL = "https://github.com/isotjs/todosian-app/releases/latest";
export const FDROID_URL = "https://f-droid.org/packages/com.isotjs.todosian";
export const OPENAPK_URL =
  "https://www.openapk.net/todosian-obsidian-markdown-todos/com.isotjs.todosian/";

export type Feature = {
  icon: string;
  title: string;
  description: string;
};

export const FEATURES: Feature[] = [
  {
    icon: "folder_open",
    title: "Folder-based setup",
    description:
      "Pick a folder with the Android Storage Access Framework. Permissions persist, so you set it once.",
  },
  {
    icon: "description",
    title: "Markdown files as categories",
    description:
      "Each .md file becomes a category. Your todo lists stay plain text, readable anywhere.",
  },
  {
    icon: "check_box",
    title: "Todos and subtasks",
    description:
      "Add, edit, toggle, and delete todos. Indented lines stay attached as notes or subtasks.",
  },
  {
    icon: "event_repeat",
    title: "Obsidian Tasks metadata",
    description:
      "Optional support for dates, priority, and recurrence. The Tasks plugin format stays intact.",
  },
  {
    icon: "today",
    title: "Daily Focus",
    description:
      "See what's due or scheduled today, what's overdue, or both, in a single view.",
  },
  {
    icon: "notifications_active",
    title: "Due reminders",
    description:
      "One daily reminder for tasks due soon, at a time you choose. No network needed.",
  },
  {
    icon: "widgets",
    title: "Home screen widgets",
    description:
      "A todo list with inline toggling and a quick-add button, right on your home screen.",
  },
  {
    icon: "palette",
    title: "Material 3 with dynamic color",
    description:
      "System, light, or dark theme, plus dynamic color on Android 12+. It matches your wallpaper.",
  },
  {
    icon: "sort",
    title: "Sorting and grouping",
    description:
      "Order categories and todos by name, priority, created date, or due date.",
  },
];

export type Step = {
  title: string;
  description: string;
};

export const STEPS: Step[] = [
  {
    title: "Sync your vault",
    description:
      "Copy or sync your Obsidian todo folder to your phone. Syncthing works well.",
  },
  {
    title: "Pick the folder",
    description:
      "Open Todosian and select that folder when prompted. Permissions persist.",
  },
  {
    title: "Manage your todos",
    description:
      "Tap a category to edit its todos. Changes are written straight back to the file.",
  },
];

export const MARKDOWN_PLAIN = "- [ ] Do something\n- [x] Done task";

export const MARKDOWN_TASKS =
  "- [ ] Write README 📅 2026-02-22 🔼 🔁 every week\n- [x] Ship build ✅ 2026-02-20";

export const SCREENSHOTS = [
  { src: "/screenshots/1.jpeg", alt: "Todosian category list" },
  { src: "/screenshots/2.jpeg", alt: "Todosian todo editor" },
  { src: "/screenshots/3.jpeg", alt: "Todosian Daily Focus" },
  { src: "/screenshots/4.jpeg", alt: "Todosian settings and theme" },
];
