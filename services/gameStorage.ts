import AsyncStorage from "@react-native-async-storage/async-storage";

const GAMES_KEY = "BRIDGE_GAMES";

/* ✅ Get All Games */
export const getGames = async () => {
  const data = await AsyncStorage.getItem(GAMES_KEY);
  return data ? JSON.parse(data) : [];
};

/* ✅ Save New Game */
export const saveGame = async (game: any) => {
  const games = await getGames();
  const updated = [game, ...games];
  await AsyncStorage.setItem(GAMES_KEY, JSON.stringify(updated));
};

/* ✅ Update Game */
export const updateGame = async (updatedGame: any) => {
  const games = await getGames();
  const newGames = games.map((g: any) =>
    g.id === updatedGame.id ? updatedGame : g
  );
  await AsyncStorage.setItem(GAMES_KEY, JSON.stringify(newGames));
};

/* ✅ Delete Game */
export const deleteGame = async (id: string) => {
  const games = await getGames();
  const filtered = games.filter((g: any) => g.id !== id);
  await AsyncStorage.setItem(GAMES_KEY, JSON.stringify(filtered));
};

/* ✅ Add Board To Game */
export const addBoardToGame = async (
  gameId: string,
  boardData: any
) => {
  const games = await getGames();

  const updated = games.map((g: any) => {
    if (g.id === gameId) {
      const updatedBoards = [
        ...(g.boards || []),
        boardData,
      ];

      const newCount = g.currentBidCount + 1;

      return {
        ...g,
        boards: updatedBoards,
        currentBidCount: newCount,
        status:
          newCount >= g.bidLimit
            ? "completed"
            : "active",
      };
    }
    return g;
  });

  await AsyncStorage.setItem(
    GAMES_KEY,
    JSON.stringify(updated)
  );
};