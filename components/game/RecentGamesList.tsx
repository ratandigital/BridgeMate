import { deleteGame, getGames } from "@/services/gameStorage";
import { useFocusEffect, useRouter } from "expo-router";
import { useCallback, useState } from "react";
import {
  Alert,
  StyleSheet,
  Text,
  TouchableOpacity,
  View,
} from "react-native";

export default function RecentGamesList() {
  const [games, setGames] = useState<any[]>([]);
  const router = useRouter();

  const load = async () => {
    const all = await getGames();
    if (!all) return;

    const sorted = all
      .sort(
        (a: any, b: any) =>
          new Date(b.createdAt).getTime() -
          new Date(a.createdAt).getTime()
      )
      .slice(0, 10);

    setGames(sorted);
  };

  useFocusEffect(useCallback(() => { load(); }, []));

  if (!games.length) return null;

  return (
    <View style={styles.container}>
      <Text style={styles.title}>Recent Games</Text>

      {games.map((game) => (
        <View key={game.id} style={styles.card}>
          <TouchableOpacity
            onPress={() =>
              router.push(`/game-boards?id=${game.id}`)
            }
          >
            <Text style={styles.name}>{game.name}</Text>
            <Text style={styles.meta}>
              {game.currentBidCount}/{game.bidLimit} Boards
            </Text>
          </TouchableOpacity>

          <View style={styles.actionRow}>
            {game.status === "active" && (
              <>
                <TouchableOpacity
                  style={styles.primaryBtn}
                  onPress={() =>
                    router.push(`/contract?id=${game.id}`)
                  }
                >
                  <Text style={styles.btnText}>New Contract</Text>
                </TouchableOpacity>

                <TouchableOpacity
                  style={styles.editBtn}
                  onPress={() =>
                    router.push(`/new-game?id=${game.id}`)
                  }
                >
                  <Text style={styles.btnText}>Update</Text>
                </TouchableOpacity>
              </>
            )}

            {game.status === "completed" && (
              <TouchableOpacity
                style={styles.deleteBtn}
                onPress={() => {
                  Alert.alert(
                    "Delete Game?",
                    "Confirm delete",
                    [
                      { text: "Cancel" },
                      {
                        text: "Delete",
                        style: "destructive",
                        onPress: async () => {
                          await deleteGame(game.id);
                          load();
                        },
                      },
                    ]
                  );
                }}
              >
                <Text style={styles.btnText}>Delete</Text>
              </TouchableOpacity>
            )}
          </View>
        </View>
      ))}
    </View>
  );
}

const styles = StyleSheet.create({
  container: { marginTop: 25 },
  title: { color: "#9CA3AF", marginBottom: 10 },
  card: {
    backgroundColor: "#111827",
    padding: 15,
    borderRadius: 12,
    marginBottom: 12,
  },
  name: { color: "#fff", fontWeight: "600" },
  meta: { color: "#94A3B8", marginTop: 4 },
  actionRow: { flexDirection: "row", marginTop: 10 },
  primaryBtn: {
    backgroundColor: "#2563EB",
    padding: 8,
    borderRadius: 8,
    marginRight: 8,
  },
  editBtn: {
    backgroundColor: "#374151",
    padding: 8,
    borderRadius: 8,
    marginRight: 8,
  },
  deleteBtn: {
    backgroundColor: "#7F1D1D",
    padding: 8,
    borderRadius: 8,
  },
  btnText: { color: "#fff", fontSize: 12, fontWeight: "600" },
});