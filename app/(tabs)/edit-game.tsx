import CustomHeader from "@/components/ui/CustomHeader";
import { getGames, updateGame } from "@/services/gameStorage";
import { useLocalSearchParams, useRouter } from "expo-router";
import { useEffect, useState } from "react";
import {
    ScrollView,
    StyleSheet,
    Text,
    TextInput,
    TouchableOpacity,
    View,
} from "react-native";

export default function EditGame() {
  const { id } = useLocalSearchParams();
  const router = useRouter();

  const [game, setGame] = useState<any>(null);

  useEffect(() => {
    const loadGame = async () => {
      const games = await getGames();
      const found = games.find((g: any) => g.id === id);
      if (found) setGame(found);
    };
    loadGame();
  }, [id]);

  if (!game) return null;

  const handleUpdate = async () => {
    await updateGame(game);
    router.back();
  };

  const isEditable = game.currentBidCount < game.bidLimit;

  return (
    <View style={styles.container}>
      <CustomHeader />

      <ScrollView contentContainerStyle={styles.body}>
        <Text style={styles.title}>Edit Game</Text>

        <TextInput
          value={game.name}
          onChangeText={(text) =>
            setGame({ ...game, name: text })
          }
          style={styles.input}
          editable={isEditable}
        />

        <Text style={styles.label}>NS Team</Text>
        <Text style={styles.team}>
          {game.teams?.NS?.join(" & ")}
        </Text>

        <Text style={styles.label}>EW Team</Text>
        <Text style={styles.team}>
          {game.teams?.EW?.join(" & ")}
        </Text>

        {isEditable ? (
          <TouchableOpacity
            style={styles.updateBtn}
            onPress={handleUpdate}
          >
            <Text style={styles.updateText}>
              Update Game
            </Text>
          </TouchableOpacity>
        ) : (
          <Text style={styles.locked}>
            Game Completed – Cannot Edit
          </Text>
        )}
      </ScrollView>
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: "#0B1120",
  },
  body: {
    padding: 20,
  },
  title: {
    fontSize: 22,
    fontWeight: "700",
    color: "#fff",
    marginBottom: 20,
  },
  input: {
    backgroundColor: "#111827",
    color: "#fff",
    padding: 16,
    borderRadius: 12,
    marginBottom: 20,
  },
  label: {
    color: "#9CA3AF",
    marginBottom: 5,
  },
  team: {
    color: "#E5E7EB",
    marginBottom: 15,
  },
  updateBtn: {
    backgroundColor: "#2563EB",
    padding: 16,
    borderRadius: 12,
    alignItems: "center",
  },
  updateText: {
    color: "#fff",
    fontWeight: "600",
  },
  locked: {
    color: "#EF4444",
    marginTop: 20,
    fontWeight: "600",
  },
});