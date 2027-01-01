/**
 * 사이트 기본 문구와 외부 링크 설정.
 * 게임 목록은 src/lib/data/games.js에서 단일 관리합니다.
 */
export const siteConfig = {
    siteName: 'AVEJ.COM',
    author: 'smgal',
    githubUrl: 'https://github.com/smgal',
    hero: {
        introText: [
            '레트로 게임의 추억을 잊지 못합니다.',
            '어릴 시절 밤을 새면서 했던 단색 모니터 속의 그 게임들...',
            '30년도 훨씬 지난 지금에야, 다시 그때의 그 느낌을 만들어 볼 여유가 생겼습니다.',
        ],
        links: [
            {
                name: 'GitHub',
                url: 'https://github.com/smgal',
                icon: '@smgal',
            },
        ],
    },
};
