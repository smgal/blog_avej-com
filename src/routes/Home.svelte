<script>
    import { siteConfig } from "@/lib/data/site-config.js";
    import {
        getFeaturedGame,
        getOtherGames,
        getPrimaryAction,
    } from "@/lib/data/games.js";

    const featured = getFeaturedGame();
    const otherGames = getOtherGames();
    const featuredPrimary = featured ? getPrimaryAction(featured) : null;
</script>

<div class="hub">
    <section class="intro" aria-label="소개">
        <div class="intro-lines">
            {#each siteConfig.hero.introText as line}
                <p>{line}</p>
            {/each}
        </div>
        {#if siteConfig.hero.links?.length}
            <div class="intro-links">
                {#each siteConfig.hero.links as link}
                    <a
                        href={link.url}
                        target="_blank"
                        rel="noopener noreferrer"
                        class="intro-link"
                    >
                        <span class="intro-link-name">{link.name}:</span>
                        <span class="intro-link-value">{link.icon}</span>
                    </a>
                {/each}
            </div>
        {/if}
    </section>

    <div class="hub-grid">
        {#if featured}
            <section class="featured" aria-labelledby="featured-game-title">
                <h1 id="featured-game-title" class="featured-title">
                    {featured.title}
                </h1>
                <p class="featured-summary">{featured.summary}</p>

                {#if featured.image?.src}
                    <figure class="featured-media">
                        <img
                            src={featured.image.src}
                            alt={featured.image.alt || featured.title}
                            class="featured-image"
                        />
                    </figure>
                {/if}

                <div class="featured-actions">
                    {#if featuredPrimary}
                        <a
                            href={featuredPrimary.url}
                            target="_blank"
                            rel="noopener noreferrer"
                            class="play-cta"
                        >
                            {featuredPrimary.label}
                        </a>
                    {/if}
                    {#if featured.projectUrl && featuredPrimary?.url !== featured.projectUrl}
                        <a
                            href={featured.projectUrl}
                            target="_blank"
                            rel="noopener noreferrer"
                            class="source-link"
                        >
                            소스 코드
                        </a>
                    {/if}
                </div>
            </section>
        {/if}

        <aside class="other-games" aria-labelledby="other-games-heading">
            <h2 id="other-games-heading" class="section-heading">다른 게임</h2>

            {#if otherGames.length > 0}
                <ul class="game-list">
                    {#each otherGames as game (game.id)}
                        {@const action = getPrimaryAction(game)}
                        <li class="game-item">
                            <div class="game-row">
                                <span class="game-title">{game.title}</span>
                                {#if action}
                                    <a
                                        href={action.url}
                                        target="_blank"
                                        rel="noopener noreferrer"
                                        class={[
                                            "game-action",
                                            { "is-play": action.kind === "play" },
                                        ]}
                                    >
                                        {action.label}
                                    </a>
                                {/if}
                            </div>
                            <p class="game-summary">{game.summary}</p>
                            {#if game.image?.src}
                                <figure class="game-thumb">
                                    <img
                                        src={game.image.src}
                                        alt={game.image.alt || game.title}
                                    />
                                </figure>
                            {/if}
                        </li>
                    {/each}
                </ul>
            {:else}
                <p class="empty-note">등록된 다른 게임이 아직 없습니다.</p>
            {/if}
        </aside>
    </div>
</div>

<style>
    .hub {
        display: flex;
        flex-direction: column;
        gap: 2.25rem;
    }

    .intro {
        display: flex;
        flex-direction: column;
        gap: 0.75rem;
        padding-bottom: 1.5rem;
        border-bottom: 1px solid var(--border-color);
    }

    .intro-lines {
        display: flex;
        flex-direction: column;
        gap: 0.25rem;
        color: var(--accent-secondary);
        font-size: 0.96rem;
        line-height: 1.65;
    }

    .intro-lines p {
        margin: 0;
    }

    .intro-links {
        display: flex;
        flex-wrap: wrap;
        gap: 1rem;
    }

    .intro-link {
        display: inline-flex;
        align-items: baseline;
        gap: 0.35rem;
        font-size: 0.9rem;
        color: var(--fg-muted);
    }

    .intro-link-name {
        font-weight: 600;
        color: var(--fg-color);
    }

    .intro-link-value {
        border-bottom: 1px solid var(--border-strong);
        padding-bottom: 0.05rem;
    }

    .intro-link:hover,
    .intro-link:hover .intro-link-name {
        color: var(--accent-primary);
    }

    .intro-link:hover .intro-link-value {
        border-bottom-color: var(--accent-primary);
    }

    .hub-grid {
        display: grid;
        grid-template-columns: minmax(0, 1.55fr) minmax(0, 1fr);
        gap: 2.75rem;
        align-items: start;
    }

    /* Featured Game */
    .featured {
        display: flex;
        flex-direction: column;
        gap: 1.15rem;
    }

    .featured-title {
        font-family: var(--font-serif);
        font-weight: 700;
        font-size: clamp(1.75rem, 3vw, 2.25rem);
        line-height: 1.28;
        letter-spacing: -0.02em;
        margin: 0;
        color: var(--fg-color);
    }

    .featured-summary {
        margin: 0;
        font-size: 1rem;
        color: var(--accent-secondary);
        line-height: 1.7;
        max-width: 56ch;
    }

    .featured-media {
        margin: 0.35rem 0 0;
        border: 1px solid var(--border-color);
        background-color: var(--surface-color);
        overflow: hidden;
    }

    .featured-image {
        display: block;
        width: 100%;
        height: auto;
        aspect-ratio: 16 / 9;
        object-fit: cover;
    }

    .featured-actions {
        display: flex;
        flex-wrap: wrap;
        align-items: center;
        gap: 1.25rem;
        margin-top: 0.5rem;
    }

    .play-cta {
        display: inline-flex;
        align-items: center;
        justify-content: center;
        padding: 0.72rem 1.45rem;
        background-color: var(--accent-primary);
        color: var(--accent-on-primary);
        border: 1px solid var(--accent-primary);
        border-radius: var(--radius);
        font-weight: 600;
        font-size: 0.96rem;
        letter-spacing: 0.01em;
    }

    .play-cta:hover {
        background-color: var(--accent-primary-hover);
        border-color: var(--accent-primary-hover);
        color: var(--accent-on-primary);
    }

    .source-link {
        color: var(--fg-muted);
        font-size: 0.94rem;
        border-bottom: 1px solid var(--border-strong);
        padding-bottom: 0.1rem;
    }

    .source-link:hover {
        color: var(--fg-color);
        border-bottom-color: var(--fg-color);
    }

    /* Other Games */
    .other-games {
        border-left: 1px solid var(--border-color);
        padding-left: 2.25rem;
        display: flex;
        flex-direction: column;
        gap: 1rem;
    }

    .section-heading {
        font-family: var(--font-serif);
        font-weight: 700;
        font-size: 1.08rem;
        margin: 0;
        padding-bottom: 0.65rem;
        border-bottom: 1px solid var(--border-color);
        color: var(--fg-color);
    }

    .game-list {
        list-style: none;
        margin: 0;
        padding: 0;
        display: flex;
        flex-direction: column;
    }

    .game-item {
        padding: 0.95rem 0;
        border-bottom: 1px solid var(--border-color);
        display: flex;
        flex-direction: column;
        gap: 0.35rem;
    }

    .game-item:first-child {
        padding-top: 0.25rem;
    }

    .game-item:last-child {
        border-bottom: none;
        padding-bottom: 0;
    }

    .game-row {
        display: flex;
        justify-content: space-between;
        align-items: baseline;
        gap: 1rem;
    }

    .game-title {
        font-family: var(--font-serif);
        font-weight: 700;
        font-size: 1.05rem;
        color: var(--fg-color);
    }

    .game-action {
        flex-shrink: 0;
        font-size: 0.88rem;
        color: var(--fg-muted);
        border-bottom: 1px solid var(--border-strong);
        padding-bottom: 0.05rem;
    }

    .game-action.is-play {
        color: var(--accent-primary);
        border-bottom-color: var(--accent-primary);
        font-weight: 600;
    }

    .game-action:hover {
        color: var(--accent-primary-hover);
        border-bottom-color: var(--accent-primary-hover);
    }

    .game-summary {
        margin: 0;
        font-size: 0.9rem;
        color: var(--fg-muted);
        line-height: 1.55;
    }

    .game-thumb {
        margin: 0.5rem 0 0;
        border: 1px solid var(--border-color);
        overflow: hidden;
    }

    .game-thumb img {
        display: block;
        width: 100%;
        height: auto;
        aspect-ratio: 16 / 9;
        object-fit: cover;
    }

    .empty-note {
        margin: 0;
        font-size: 0.9rem;
        color: var(--fg-muted);
    }

    @media (max-width: 768px) {
        .hub {
            gap: 1.75rem;
        }

        .hub-grid {
            grid-template-columns: 1fr;
            gap: 2.25rem;
        }

        .other-games {
            border-left: none;
            border-top: 1px solid var(--border-color);
            padding-left: 0;
            padding-top: 1.75rem;
        }
    }
</style>
