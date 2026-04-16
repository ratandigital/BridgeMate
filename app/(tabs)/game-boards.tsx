import CustomHeader from "@/components/ui/CustomHeader";
import { getGames } from "@/services/gameStorage";
import {
    useFocusEffect,
    useLocalSearchParams,
    useRouter,
} from "expo-router";
import { useCallback, useState } from "react";
import {
    ScrollView,
    StyleSheet,
    Text,
    TouchableOpacity,
    View,
} from "react-native";

export default function GameBoardsScreen() {
  const { id } = useLocalSearchParams();
  const router = useRouter();

  const [game, setGame] = useState<any>(null);

  const loadGame = async () => {
    const games = await getGames();
    const found = games.find((g: any) => g.id === id);
    if (found) setGame(found);
  };

  useFocusEffect(
    useCallback(() => {
      loadGame();
    }, [])
  );

  if (!game) return null;

  const NS = game.rubberState.NS;
  const EW = game.rubberState.EW;

  const nsTotal = NS.above + NS.below;
  const ewTotal = EW.above + EW.below;

  return (
    <View style={styles.container}>
      <CustomHeader />

      <ScrollView contentContainerStyle={styles.body}>
        <Text style={styles.title}>{game.name}</Text>

        {/* ✅ FINAL SCORE */}
        <View style={styles.scoreBox}>
          <Text style={styles.scoreText}>
            NS: {nsTotal}
          </Text>
          <Text style={styles.scoreText}>
            EW: {ewTotal}
          </Text>
        </View>

        {/* ✅ BOARDS LIST */}
        {game.boards && game.boards.length > 0 ? (
          game.boards.map((b: any) => (
            <View key={b.boardNo} style={styles.card}>
              <Text style={styles.boardTitle}>
                Board {b.boardNo}
              </Text>

              <Text style={styles.boardText}>
                {b.contract.level}
                {b.contract.suit} by{" "}
                {b.contract.team}
              </Text>

              {b.result ? (
                <>
                  <Text style={styles.boardText}>
                    Tricks: {b.result.tricksMade}
                  </Text>

                  <TouchableOpacity
                    style={styles.editBtn}
                    onPress={() =>
                      router.push(
                        `/result?id=${id}&board=${b.boardNo}`
                      )
                    }
                  >
                    <Text style={styles.btnText}>
                      Edit Result
                    </Text>
                  </TouchableOpacity>
                </>
              ) : (
                <TouchableOpacity
                  style={styles.primaryBtn}
                  onPress={() =>
                    router.push(
                      `/result?id=${id}&board=${b.boardNo}`
                    )
                  }
                >
                  <Text style={styles.btnText}>
                    Add Result
                  </Text>
                </TouchableOpacity>
              )}
            </View>
          ))
        ) : (
          <Text style={{ color: "#9CA3AF" }}>
            No Boards Yet
          </Text>
        )}

        {/* ✅ ADD NEW CONTRACT */}
        {game.status === "active" && (
          <TouchableOpacity
            style={styles.primaryBtn}
            onPress={() =>
              router.push(`/contract?id=${id}`)
            }
          >
            <Text style={styles.btnText}>
              Add New Contract
            </Text>
          </TouchableOpacity>
        )}
      </ScrollView>
    </View>
  );
}

const styles = StyleSheet.create({
  container: { flex: 1, backgroundColor: "#0B1120" },
  body: { padding: 20, paddingBottom: 50 },
  title: {
    fontSize: 22,
    fontWeight: "700",
    color: "#fff",
    marginBottom: 15,
  },
  scoreBox: {
    flexDirection: "row",
    justifyContent: "space-between",
    marginBottom: 20,
  },
  scoreText: {
    color: "#22C55E",
    fontSize: 18,
    fontWeight: "700",
  },
  card: {
    backgroundColor: "#111827",
    padding: 15,
    borderRadius: 12,
    marginBottom: 12,
  },
  boardTitle: {
    color: "#60A5FA",
    fontWeight: "600",
  },
  boardText: {
    color: "#E5E7EB",
    marginTop: 4,
  },
  primaryBtn: {
    backgroundColor: "#2563EB",
    padding: 10,
    borderRadius: 8,
    marginTop: 8,
    alignItems: "center",
  },
  editBtn: {
    backgroundColor: "#374151",
    padding: 10,
    borderRadius: 8,
    marginTop: 8,
    alignItems: "center",
  },
  btnText: { color: "#fff", fontWeight: "600" },
});