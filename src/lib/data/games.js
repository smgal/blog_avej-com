/**
 * @typedef {Object} GameImage
 * @property {string} src  공개 가능한 정적 자산 경로 (예: './images/lore2027.png')
 * @property {string} alt  이미지 대체 텍스트
 *
 * @typedef {Object} Game
 * @property {string}         id
 * @property {string}         title
 * @property {string}         summary
 * @property {GameImage|null} [image]
 * @property {string}         [playUrl]
 * @property {string}         [playLabel]
 * @property {string}         [projectUrl]
 */

/** 대표 게임으로 표시할 항목의 id */
export const featuredGameId = 'lore2027';

/**
 * 게임 목록 단일 소스.
 * 항목을 추가하면 홈 화면의 '다른 게임' 목록과 게임 페이지에 자동으로 표시됩니다.
 * 실제 캡처 이미지가 준비되면 public/images/에 넣고 image 필드를 채우면 됩니다.
 *
 * @type {Game[]}
 */
export const games = [
    {
        id: 'lore2027',
        title: '또 다른 지식의 성전',
        summary: '어릴 적 단색 모니터 속 고전 RPG의 감각을 브라우저에서 바로 즐길 수 있도록 만든 웹 게임입니다.',
        // image: { src: './images/lore2027.png', alt: '또 다른 지식의 성전 게임 화면' },
        image: null,
        playUrl: 'https://smgal.github.io/Lore2027/',
        playLabel: '브라우저에서 플레이',
        projectUrl: 'https://github.com/smgal/Lore2026',
    },
    {
        id: 'muarae2026',
        title: 'MuArae2026',
        summary: '2005년 Delphi/Pascal로 제작된 AVEJ 게임을 Rust + Bevy Engine으로 포팅하는 프로젝트입니다.',
        image: null,
        projectUrl: 'https://github.com/smgal/MuArae2026',
    },
    {
        id: 'hadar2026',
        title: 'Hadar2026',
        summary: "'또 다른 지식의 성전' 복각 프로젝트의 초기 웹 데모입니다.",
        image: null,
        playUrl: 'https://smgal.github.io/Hadar2026/',
        playLabel: '데모 실행',
        projectUrl: 'https://github.com/smgal/Hadar2026',
    },
];

/** @returns {Game[]} */
export function getGames() {
    return games;
}

/** @returns {Game | undefined} */
export function getFeaturedGame() {
    return games.find((game) => game.id === featuredGameId) ?? games[0];
}

/** @returns {Game[]} */
export function getOtherGames() {
    const featured = getFeaturedGame();
    if (!featured) return [];
    return games.filter((game) => game.id !== featured.id);
}

/**
 * @param {string} id
 * @returns {Game | undefined}
 */
export function getGame(id) {
    return games.find((game) => game.id === id);
}

/**
 * 게임 항목의 대표 링크(실행 링크 우선, 없으면 프로젝트 링크)를 반환합니다.
 *
 * @param {Game} game
 * @returns {{ url: string, label: string, kind: 'play' | 'project' } | null}
 */
export function getPrimaryAction(game) {
    if (game.playUrl) {
        return {
            url: game.playUrl,
            label: game.playLabel ?? '플레이',
            kind: 'play',
        };
    }
    if (game.projectUrl) {
        return {
            url: game.projectUrl,
            label: '프로젝트 보기',
            kind: 'project',
        };
    }
    return null;
}
