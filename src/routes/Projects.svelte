<script>
    import {
        featuredGameId,
        getGames,
        getPrimaryAction,
    } from "@/lib/data/games.js";
    import BackLink from "@/lib/components/BackLink.svelte";

    const games = getGames();
</script>

<div class="page">
    <header class="page-header">
        <h1 class="page-title">게임</h1>
        <p class="page-desc">만들고 있는 게임과 웹 데모 목록입니다.</p>
    </header>

    <ul class="games-list">
        {#each games as game (game.id)}
            {@const primary = getPrimaryAction(game)}
            <li class="game-entry">
                <div class="entry-head">
                    <div class="title-group">
                        <h2 class="game-title">
                            <a href={`#/projects/${game.id}`}>{game.title}</a>
                        </h2>
                        {#if game.id === featuredGameId}
                            <span class="badge">대표작</span>
                        {/if}
                    </div>

                    <div class="entry-links">
                        {#if primary}
                            <a
                                href={primary.url}
                                target="_blank"
                                rel="noopener noreferrer"
                                class={[
                                    "entry-link",
                                    { "is-play": primary.kind === "play" },
                                ]}
                            >
                                {primary.label}
                            </a>
                        {/if}
                        {#if game.projectUrl && primary?.url !== game.projectUrl}
                            <a
                                href={game.projectUrl}
                                target="_blank"
                                rel="noopener noreferrer"
                                class="entry-link"
                            >
                                소스 코드
                            </a>
                        {/if}
                    </div>
                </div>

                <p class="game-summary">{game.summary}</p>

                {#if game.image?.src}
                    <figure class="game-media">
                        <img
                            src={game.image.src}
                            alt={game.image.alt || game.title}
                        />
                    </figure>
                {/if}
            </li>
        {/each}
    </ul>

    <div class="footer">
        <BackLink to="/" label="홈으로" />
    </div>
</div>

<style>
    .page {
        display: flex;
        flex-direction: column;
        gap: 2rem;
    }

    .page-header {
        display: flex;
        flex-direction: column;
        gap: 0.4rem;
        padding-bottom: 1rem;
        border-bottom: 1px solid var(--border-color);
    }

    .page-title {
        font-family: var(--font-serif);
        font-weight: 700;
        font-size: 1.65rem;
        margin: 0;
        color: var(--fg-color);
    }

    .page-desc {
        margin: 0;
        color: var(--fg-muted);
        font-size: 0.94rem;
    }

    .games-list {
        list-style: none;
        margin: 0;
        padding: 0;
        display: flex;
        flex-direction: column;
    }

    .game-entry {
        padding: 1.25rem 0;
        border-bottom: 1px solid var(--border-color);
        display: flex;
        flex-direction: column;
        gap: 0.55rem;
    }

    .game-entry:first-child {
        padding-top: 0;
    }

    .entry-head {
        display: flex;
        justify-content: space-between;
        align-items: baseline;
        gap: 1rem;
        flex-wrap: wrap;
    }

    .title-group {
        display: flex;
        align-items: baseline;
        gap: 0.65rem;
    }

    .game-title {
        font-family: var(--font-serif);
        font-weight: 700;
        font-size: 1.2rem;
        margin: 0;
    }

    .badge {
        font-size: 0.78rem;
        color: var(--accent-primary);
        border: 1px solid var(--accent-primary);
        padding: 0.05rem 0.45rem;
        border-radius: var(--radius);
    }

    .entry-links {
        display: flex;
        align-items: center;
        gap: 1rem;
    }

    .entry-link {
        font-size: 0.9rem;
        color: var(--fg-muted);
        border-bottom: 1px solid var(--border-strong);
        padding-bottom: 0.05rem;
    }

    .entry-link.is-play {
        color: var(--accent-primary);
        border-bottom-color: var(--accent-primary);
        font-weight: 600;
    }

    .entry-link:hover {
        color: var(--accent-primary-hover);
        border-bottom-color: var(--accent-primary-hover);
    }

    .game-summary {
        margin: 0;
        color: var(--accent-secondary);
        font-size: 0.95rem;
        max-width: 65ch;
    }

    .game-media {
        margin: 0.5rem 0 0;
        max-width: 560px;
        border: 1px solid var(--border-color);
        overflow: hidden;
    }

    .game-media img {
        display: block;
        width: 100%;
        height: auto;
        aspect-ratio: 16 / 9;
        object-fit: cover;
    }

    .footer {
        margin-top: 0.5rem;
    }
</style>
