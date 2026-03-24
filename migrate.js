import fs from 'fs';
import path from 'path';

const pages = [
  "plan/seturitusyusi.html",
  "plan/kaisaikiroku.html",
  "state/members.html",
  "meeting/kenkyuhapyoukai.html",
  "meeting/kokusaikaigi.html",
  "doc/q_and_a.html",
  "demo/index.html",
  "demo/links.html",
  "museum/article/index.html",
  "museum/science/index.html"
];

const titles = {
  "plan/seturitusyusi.html": "設立趣旨",
  "plan/kaisaikiroku.html": "過去の主な活動",
  "state/members.html": "運営委員",
  "meeting/kenkyuhapyoukai.html": "音響学会研究発表会",
  "meeting/kokusaikaigi.html": "国際会議",
  "doc/q_and_a.html": "音響に関する質問と答え",
  "demo/index.html": "音教材とその実演",
  "demo/links.html": "関連リンク",
  "museum/article/index.html": "「音の博物館」連載",
  "museum/science/index.html": "サイエンススクエア"
};

for (const page of pages) {
  const legacyPath = path.join('legacy', page);
  if (!fs.existsSync(legacyPath)) continue;

  const content = fs.readFileSync(legacyPath, 'utf-8');
  const title = titles[page];
  
  // Extract body content
  const bodyMatch = content.match(/<body[^>]*>([\s\S]*?)<\/body>/i);
  let bodyContent = bodyMatch ? bodyMatch[1] : content;

  // Cleanup legacy footer and styling elements
  bodyContent = bodyContent.replace(/<div class="contentsbox03">[\s\S]*?<\/div>/ig, '');
  bodyContent = bodyContent.replace(/<p><a target="_top" href="index.html">Index<\/a>[\s\S]*?<\/SCRIPT>/ig, '');
  bodyContent = bodyContent.replace(/<div class="contentsbox0[12]">/ig, '<div>');
  
  const astroPath = path.join('new-site/src/pages', page.replace('.html', '.astro').replace('index.astro', 'index.astro'));
  fs.mkdirSync(path.dirname(astroPath), { recursive: true });
  
  // Calculate relative path to components
  const depth = page.split('/').length;
  // If the file is just demo/index.astro, depth is 2, so '../'.repeat(1) -> '../'
  // If the file is museum/article/index.astro, depth is 3, so '../'.repeat(2) -> '../../'
  const upCount = depth;
  const layoutPath = upCount > 0 ? '../'.repeat(upCount) + 'layouts/Layout.astro' : '../layouts/Layout.astro';

  const astroContent = `---
import Layout from '${layoutPath}';
---

<Layout title="${title} | 音響教育委員会">
    <nav class="breadcrumbs" aria-label="パンくずリスト">
        <ol>
            <li><a href="/">ホーム</a></li>
            <li><span aria-current="page">${title}</span></li>
        </ol>
    </nav>

    <article class="content-wrapper highlight" style="margin-bottom: 3rem;">
        <h1 class="section-title" style="border: none; margin-bottom: 1.5rem; font-size: 1.8rem;">${title}</h1>
        <div class="markdown-body">
            ${bodyContent}
        </div>
    </article>
</Layout>
`;

  fs.writeFileSync(astroPath, astroContent);
}

console.log("Migration complete!");
