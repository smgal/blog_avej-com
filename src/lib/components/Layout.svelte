<script>
  import { router } from "@/lib/router.svelte.js";
  import { siteConfig } from "@/lib/data/site-config.js";

  let { children } = $props();

  let isGamesActive = $derived(
    router.route === "/" || router.route.startsWith("/projects")
  );
  let isPostsActive = $derived(router.route.startsWith("/posts"));
  let isAboutActive = $derived(router.route.startsWith("/about"));
</script>

<div class="layout-container">
  <header class="site-header">
    <div class="header-inner">
      <a class="site-brand" href="#/">{siteConfig.siteName}</a>

      <nav class="site-nav" aria-label="주요 메뉴">
        <a
          href="#/projects"
          class={["nav-link", { active: isGamesActive }]}
          aria-current={router.route.startsWith("/projects") ? "page" : undefined}
        >
          게임
        </a>
        <span class="nav-sep" aria-hidden="true">·</span>
        <a
          href="#/posts"
          class={["nav-link", { active: isPostsActive }]}
          aria-current={isPostsActive ? "page" : undefined}
        >
          개발 일지
        </a>
        <span class="nav-sep" aria-hidden="true">·</span>
        <a
          href={siteConfig.githubUrl}
          target="_blank"
          rel="noopener noreferrer"
          class="nav-link"
        >
          GitHub
        </a>
      </nav>
    </div>
  </header>

  <main class="main-content">
    {@render children()}
  </main>

  <footer class="site-footer">
    <div class="footer-inner">
      <div class="footer-brand">
        <span>{siteConfig.siteName}</span>
        <span class="footer-sep" aria-hidden="true">·</span>
        <span>{siteConfig.author}</span>
      </div>
      <div class="footer-links">
        <a
          href="#/about"
          class={["footer-link", { active: isAboutActive }]}
          aria-current={isAboutActive ? "page" : undefined}
        >
          소개
        </a>
      </div>
    </div>
  </footer>
</div>

<style>
  .layout-container {
    display: flex;
    flex-direction: column;
    min-height: 100vh;
    max-width: var(--max-width);
    margin: 0 auto;
    padding: 0 2rem;
  }

  .site-header {
    border-bottom: 1px solid var(--border-color);
  }

  .header-inner {
    padding: 1.5rem 0 1.15rem;
    display: flex;
    justify-content: space-between;
    align-items: baseline;
    gap: 1.25rem;
    flex-wrap: wrap;
  }

  .site-brand {
    font-family: var(--font-serif);
    font-weight: 700;
    font-size: 1.15rem;
    letter-spacing: 0.12em;
    color: var(--fg-color);
  }

  .site-brand:hover {
    color: var(--accent-primary);
  }

  .site-nav {
    display: flex;
    align-items: center;
    gap: 0.65rem;
    font-size: 0.94rem;
  }

  .nav-sep {
    color: var(--border-strong);
    user-select: none;
  }

  .nav-link {
    color: var(--fg-muted);
    padding: 0.15rem 0;
  }

  .nav-link:hover {
    color: var(--fg-color);
  }

  .nav-link.active {
    color: var(--fg-color);
    font-weight: 600;
  }

  .main-content {
    flex: 1;
    width: 100%;
    padding: 2.25rem 0 3.5rem;
  }

  .site-footer {
    border-top: 1px solid var(--border-color);
    margin-top: auto;
  }

  .footer-inner {
    padding: 1.25rem 0 2rem;
    display: flex;
    justify-content: space-between;
    align-items: center;
    gap: 1rem;
    color: var(--fg-muted);
    font-size: 0.86rem;
  }

  .footer-brand {
    display: flex;
    align-items: center;
    gap: 0.5rem;
    letter-spacing: 0.04em;
  }

  .footer-sep {
    color: var(--border-strong);
  }

  .footer-link {
    color: var(--fg-muted);
  }

  .footer-link:hover,
  .footer-link.active {
    color: var(--accent-primary);
  }

  @media (max-width: 640px) {
    .layout-container {
      padding: 0 1.25rem;
    }

    .header-inner {
      padding: 1.2rem 0 1rem;
      gap: 0.75rem;
    }

    .main-content {
      padding: 1.75rem 0 2.75rem;
    }
  }
</style>
