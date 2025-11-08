import { Game } from '@/types/game';
import * as fs from 'fs';
import * as path from 'path';

const DATA_DIR = path.join(process.cwd(), 'data');
const GAMES_FILE = path.join(DATA_DIR, 'games.json');

// Garante que o diretório de dados existe
function ensureDataDir() {
  if (!fs.existsSync(DATA_DIR)) {
    fs.mkdirSync(DATA_DIR, { recursive: true });
  }
}

// Carrega todos os jogos do arquivo
function loadGames(): Record<string, Game> {
  ensureDataDir();

  if (!fs.existsSync(GAMES_FILE)) {
    return {};
  }

  try {
    const data = fs.readFileSync(GAMES_FILE, 'utf-8');
    return JSON.parse(data);
  } catch (error) {
    console.error('Error loading games:', error);
    return {};
  }
}

// Salva todos os jogos no arquivo
function saveGames(games: Record<string, Game>) {
  ensureDataDir();
  fs.writeFileSync(GAMES_FILE, JSON.stringify(games, null, 2), 'utf-8');
}

export function createGame(game: Game): void {
  const games = loadGames();
  games[game.id] = game;
  saveGames(games);
}

export function getGame(gameId: string): Game | null {
  const games = loadGames();
  return games[gameId] || null;
}

export function updateGame(gameId: string, updates: Partial<Game>): Game | null {
  const games = loadGames();
  const game = games[gameId];

  if (!game) {
    return null;
  }

  games[gameId] = { ...game, ...updates };
  saveGames(games);

  return games[gameId];
}

export function deleteGame(gameId: string): boolean {
  const games = loadGames();

  if (!games[gameId]) {
    return false;
  }

  delete games[gameId];
  saveGames(games);

  return true;
}

export function gameExists(gameId: string): boolean {
  const games = loadGames();
  return !!games[gameId];
}
