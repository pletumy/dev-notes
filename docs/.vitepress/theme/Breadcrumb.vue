<script setup lang="ts">
import { computed } from "vue";
import { useData, withBase } from "vitepress";

interface Item {
  text: string;
  link?: string;
  items?: Item[];
}
interface Crumb {
  text: string;
  link?: string;
}

const { theme, page, frontmatter } = useData();

const norm = (p: string) =>
  p.replace(/index$/, "").replace(/\.html$/, "").replace(/\/$/, "");

// Tìm đường đi (các group cha) tới trang hiện tại trong sidebar
function findPath(items: Item[], target: string, trail: Item[] = []): Item[] | null {
  for (const it of items) {
    if (it.link && norm(it.link) === target) return [...trail, it];
    if (it.items) {
      const r = findPath(it.items, target, [...trail, it]);
      if (r) return r;
    }
  }
  return null;
}

const crumbs = computed<Crumb[]>(() => {
  const route = "/" + page.value.relativePath.replace(/\.md$/, "");
  const target = norm(route);
  if (!target) return [];

  const list: Crumb[] = [{ text: "Home", link: "/" }];

  // Mục nav tương ứng với section đầu tiên của URL
  const first = "/" + target.split("/").filter(Boolean)[0] + "/";
  const nav = (theme.value.nav ?? []).find((n: Item) => n.link === first);
  if (nav) list.push({ text: nav.text, link: nav.link });

  const path = findPath(theme.value.sidebar ?? [], target) ?? [];
  // Bỏ group gốc (trùng với nav), giữ các group con và trang hiện tại
  const rest = path.slice(1);
  for (const it of rest.slice(0, -1)) list.push({ text: it.text });

  const isSectionIndex = nav && nav.link === first && target === first.replace(/\/$/, "");
  if (!isSectionIndex) {
    const title = frontmatter.value.title || page.value.title || rest.at(-1)?.text;
    if (title) list.push({ text: title });
  } else {
    list.pop();
    list.push({ text: nav!.text });
  }
  return list;
});
</script>

<template>
  <nav v-if="crumbs.length > 1" class="breadcrumb" aria-label="Breadcrumb">
    <template v-for="(c, i) in crumbs" :key="i">
      <a v-if="c.link && i < crumbs.length - 1" :href="withBase(c.link)">{{ c.text }}</a>
      <span v-else :class="{ current: i === crumbs.length - 1 }">{{ c.text }}</span>
      <span v-if="i < crumbs.length - 1" class="sep">/</span>
    </template>
  </nav>
</template>
