<script>
    import { router } from "@/lib/router.svelte.js";
    import { getGame, getPrimaryAction } from "@/lib/data/games.js";
    import BackLink from "@/lib/components/BackLink.svelte";

    let id = $derived(router.route.split("/").filter(Boolean).pop());
    let game = $derived(getGame(id));
    let primary = $derived(game ? getPrimaryAction(game) : null);
</script>

<div class="page">
    {#if game}
        <header class="header">
            <h1 class="title">{game.title}</h1>
            <p class="summary">{game.summary}</p>
        </header>

        {#if game.image?.src}
            <figure class="media">
                <img src={game.image.src} alt={game.image.alt || game.title} />
            </figure>
        {/if}

        <div class="actions">
            {#if primary}
                <a
                    href={primary.url}
                    target="_blank"
                    rel="noopener noreferrer"
                    class={["action-primary", { "is-play": primary.kind === "play" }]}
                >
                    {primary.label}
                </a>
            {/if}
            {#if game.projectUrl && primary?.url !== game.projectUrl}
                <a
                    href={game.projectUrl}
                    target="_blank"
                    rel="noopener noreferrer"
                    class="action-secondary"
                >
                    소스 코드
                </a>
            {/if}
        </div>

        <div class="footer">
            <BackLink to="/projects" label="게임 목록으로" />
        </div>
    {:else}
        <div class="error-box">
            <h2>게임을 찾을 수 없습니다</h2>
            <p>요청한 항목이 존재하지 않습니다: {id}</p>
            <BackLink to="/projects" label="게임 목록으로" />
        </div>
    {/if}
</div>

<style>
    .page {
        display: flex;
        flex-direction: column;
        gap: 1.5rem;
        max-width: 720px;
    }

    .header {
        display: flex;
        flex-direction: column;
        gap: 0.5rem;
        padding-bottom: 1rem;
        border-bottom: 1px solid var(--border-color);
    }

    .title {
        font-family: var(--font-serif);
        font-weight: 700;
        font-size: 1.85rem;
        margin: 0;
        color: var(--fg-color);
    }

    .summary {
        margin: 0;
        font-size: 1rem;
        color: var(--accent-secondary);
        line-height: 1.7;
    }

    .media {
        margin: 0;
        border: 1px solid var(--border-color);
        overflow: hidden;
    }

    .media img {
        display: block;
        width: 100%;
        height: auto;
        aspect-ratio: 16 / 9;
        object-fit: cover;
    }

    .actions {
        display: flex;
        flex-wrap: wrap;
        align-items: center;
        gap: 1.25rem;
    }

    .action-primary {
        display: inline-flex;
        align-items: center;
        padding: 0.65rem 1.3rem;
        border: 1px solid var(--fg-color);
        color: var(--fg-color);
        border-radius: var(--radius);
        font-weight: 600;
        font-size: 0.94rem;
    }

    .action-primary.is-play {
        background-color: var(--accent-primary);
        border-color: var(--accent-primary);
        color: var(--accent-on-primary);
    }

    .action-primary.is-play:hover {
        background-color: var(--accent-primary-hover);
        border-color: var(--accent-primary-hover);
        color: var(--accent-on-primary);
    }

    .action-secondary {
        color: var(--fg-muted);
        font-size: 0.94rem;
        border-bottom: 1px solid var(--border-strong);
        padding-bottom: 0.1rem;
    }

    .action-secondary:hover {
        color: var(--fg-color);
        border-bottom-color: var(--fg-color);
    }

    .footer {
        margin-top: 0.75rem;
    }

    .error-box {
        border: 1px solid var(--border-color);
        background-color: var(--surface-color);
        padding: 1.5rem;
    }

    .error-box h2 {
        font-family: var(--font-serif);
        margin: 0 0 0.5rem;
        font-size: 1.25rem;
    }

    .error-box p {
        margin: 0 0 1rem;
        color: var(--fg-muted);
    }
</style>
