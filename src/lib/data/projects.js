/**
 * 게임 데이터는 src/lib/data/games.js에서 단일 관리합니다.
 * 기존 import 호환을 위해 re-export만 유지합니다.
 */
export {
    games as projects,
    getGames as getProjects,
    getGame as getProject,
    getFeaturedGame,
    getOtherGames,
    getPrimaryAction,
} from './games.js';
