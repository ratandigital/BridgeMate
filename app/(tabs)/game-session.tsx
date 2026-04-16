import CustomHeader from "@/components/ui/CustomHeader";
import { useState } from "react";
import {
    FlatList,
    StyleSheet,
    Text,
    TouchableOpacity,
    View,
} from "react-native";

export default function GameSession() {
  const [nsScore, setNsScore] = useState(0);
  const [ewScore, setEwScore] = useState(0);
  const [history, setHistory] = useState<any[]>([]);

  const addScore = (team: "NS" | "EW", points: number) => {
    if (team === "NS") {
      setNsScore(nsScore + points);
    } else {
      setEwScore(ewScore + points);
    }

    setHistory([
      {
        id: Date.now().toString(),
        team,
        points,
      },
      ...history,
    ]);
  };

  const resetGame = () => {
    setNsScore(0);
    setEwScore(0);
    setHistory([]);
  };

  return (
    <View style={styles.container}>
      <CustomHeader />

      <View style={styles.body}>
        <Text style={styles.title}>Live Score</Text>

        {/* SCORE BOARD */}
        <View style={styles.scoreBoard}>
          <TeamCard
            team="NS Team"
            score={nsScore}
            onAdd={() => addScore("NS", 10)}
            onMinus={() => addScore("NS", -10)}
          />

          <TeamCard
            team="EW Team"
            score={ewScore}
            onAdd={() => addScore("EW", 10)}
            onMinus={() => addScore("EW", -10)}
          />
        </View>

        {/* HISTORY */}
        <Text style={styles.historyTitle}>Score History</Text>

        <FlatList
          data={history}
          keyExtractor={(item) => item.id}
          renderItem={({ item }) => (
            <View style={styles.historyItem}>
              <Text style={styles.historyText}>
                {item.team} {item.points > 0 ? "+" : ""}
                {item.points}
              </Text>
            </View>
          )}
        />

        {/* RESET */}
        <TouchableOpacity style={styles.resetBtn} onPress={resetGame}>
          <Text style={styles.resetText}>Reset Game</Text>
        </TouchableOpacity>
      </View>
    </View>
  );
}

/* ---------- TEAM CARD COMPONENT ---------- */

function TeamCard({ team, score, onAdd, onMinus }: any) {
  return (
    <View style={styles.teamCard}>
      <Text style={styles.teamTitle}>{team}</Text>
      <Text style={styles.score}>{score}</Text>

      <View style={styles.buttonsRow}>
        <TouchableOpacity style={styles.minusBtn} onPress={onMinus}>
          <Text style={styles.btnText}>-10</Text>
        </TouchableOpacity>

        <TouchableOpacity style={styles.plusBtn} onPress={onAdd}>
          <Text style={styles.btnText}>+10</Text>
        </TouchableOpacity>
      </View>
    </View>
  );
}

/* ---------- STYLES ---------- */

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: "#0B1120",
  },
  body: {
    flex: 1,
    padding: 20,
  },
  title: {
    fontSize: 22,
    fontWeight: "700",
    color: "#FFFFFF",
    marginBottom: 20,
  },
  scoreBoard: {
    flexDirection: "row",
    justifyContent: "space-between",
    marginBottom: 30,
  },
  teamCard: {
    width: "48%",
    backgroundColor: "#111827",
    padding: 20,
    borderRadius: 16,
    alignItems: "center",
  },
  teamTitle: {
    color: "#9CA3AF",
    fontSize: 14,
  },
  score: {
    color: "#FFFFFF",
    fontSize: 32,
    fontWeight: "700",
    marginVertical: 10,
  },
  buttonsRow: {
    flexDirection: "row",
    gap: 10,
  },
  plusBtn: {
    backgroundColor: "#2563EB",
    paddingVertical: 8,
    paddingHorizontal: 15,
    borderRadius: 8,
  },
  minusBtn: {
    backgroundColor: "#374151",
    paddingVertical: 8,
    paddingHorizontal: 15,
    borderRadius: 8,
  },
  btnText: {
    color: "#fff",
    fontWeight: "600",
  },
  historyTitle: {
    color: "#FFFFFF",
    fontSize: 16,
    marginBottom: 10,
  },
  historyItem: {
    backgroundColor: "#111827",
    padding: 12,
    borderRadius: 10,
    marginBottom: 8,
  },
  historyText: {
    color: "#E5E7EB",
  },
  resetBtn: {
    marginTop: 15,
    alignItems: "center",
  },
  resetText: {
    color: "#EF4444",
    fontWeight: "600",
  },
});