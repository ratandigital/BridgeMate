import RecentGamesList from "@/components/game/RecentGamesList";
import CustomHeader from "@/components/ui/CustomHeader";
import {
  getGames,
  saveGame,
  updateGame,
} from "@/services/gameStorage";
import {
  useLocalSearchParams,
  useRouter,
} from "expo-router";
import { useEffect, useState } from "react";
import {
  ScrollView,
  StyleSheet,
  Text,
  TextInput,
  TouchableOpacity,
  View,
} from "react-native";

export default function NewGame() {
  const router = useRouter();
  const { id } = useLocalSearchParams();
  const isEditMode = !!id;

  const [step, setStep] = useState(1);

  const [gameName, setGameName] = useState("");
  const [bidLimit, setBidLimit] =
    useState<number | null>(null);

  const [players, setPlayers] = useState({
    north: "",
    south: "",
    east: "",
    west: "",
  });

  useEffect(() => {
    if (!id) return;

    const loadGame = async () => {
      const games = await getGames();
      const found = games.find((g: any) => g.id === id);

      if (found) {
        setGameName(found.name);
        setBidLimit(found.bidLimit);
        setPlayers(found.players);
        setStep(3);
      }
    };

    loadGame();
  }, [id]);

  const next = () => setStep((prev) => prev + 1);
  const back = () => setStep((prev) => prev - 1);

  const handleSaveGame = async () => {
    if (!bidLimit) return;

    const gameData = {
      id: id ?? Date.now().toString(),
      name: gameName,
      type: "Rubber",

      players,
      teams: {
        NS: [players.north, players.south],
        EW: [players.east, players.west],
      },

      bidLimit: bidLimit,
      currentBidCount: 0,
      status: "active",

      boards: [],

      rubberState: {
        NS: { below: 0, above: 0, gamesWon: 0 },
        EW: { below: 0, above: 0, gamesWon: 0 },
      },

      createdAt: new Date().toISOString(),
    };

    if (isEditMode) {
      await updateGame(gameData);
    } else {
      await saveGame(gameData);
    }

    router.push(`/contract?id=${gameData.id}`);
  };

  return (
    <View style={styles.container}>
      <CustomHeader />

      <ScrollView contentContainerStyle={styles.body}>
        <Text style={styles.stepIndicator}>
          Step {step} of 3
        </Text>

        {/* STEP 1 */}
        {step === 1 && (
          <>
            <Text style={styles.title}>
              Enter Game Name
            </Text>

            <TextInput
              placeholder="Friday Match"
              placeholderTextColor="#64748B"
              value={gameName}
              onChangeText={setGameName}
              style={styles.input}
            />

            <PrimaryButton
              title="Next"
              onPress={next}
              disabled={!gameName}
            />

            {!isEditMode && <RecentGamesList />}
          </>
        )}

        {/* STEP 2 */}
        {step === 2 && (
          <>
            <Text style={styles.title}>
              Select Total Boards
            </Text>

            {[8, 12, 16, 24].map((num) => (
              <TouchableOpacity
                key={num}
                style={[
                  styles.selectCard,
                  bidLimit === num &&
                    styles.selectedCard,
                ]}
                onPress={() =>
                  setBidLimit(num)
                }
              >
                <Text style={styles.selectText}>
                  {num} Boards
                </Text>
              </TouchableOpacity>
            ))}

            <NavButtons
              back={back}
              next={next}
              disabled={!bidLimit}
            />
          </>
        )}

        {/* STEP 3 */}
        {step === 3 && (
          <>
            <Text style={styles.title}>
              Assign Seats
            </Text>

            {(
              ["north", "south", "east", "west"] as const
            ).map((seat) => (
              <TextInput
                key={seat}
                placeholder={seat.toUpperCase()}
                placeholderTextColor="#64748B"
                value={players[seat]}
                onChangeText={(text) =>
                  setPlayers({
                    ...players,
                    [seat]: text,
                  })
                }
                style={styles.input}
              />
            ))}

            <PrimaryButton
              title={
                isEditMode
                  ? "Update & Continue"
                  : "Save & Start"
              }
              onPress={handleSaveGame}
              disabled={
                !players.north ||
                !players.south ||
                !players.east ||
                !players.west
              }
            />
          </>
        )}
      </ScrollView>
    </View>
  );
}

function PrimaryButton({
  title,
  onPress,
  disabled,
}: any) {
  return (
    <TouchableOpacity
      style={[
        styles.primaryBtn,
        disabled && { opacity: 0.4 },
      ]}
      onPress={onPress}
      disabled={disabled}
    >
      <Text style={styles.primaryText}>
        {title}
      </Text>
    </TouchableOpacity>
  );
}

function NavButtons({
  back,
  next,
  disabled,
}: any) {
  return (
    <>
      <TouchableOpacity
        style={styles.secondaryBtn}
        onPress={back}
      >
        <Text style={styles.secondaryText}>
          Back
        </Text>
      </TouchableOpacity>

      <PrimaryButton
        title="Next"
        onPress={next}
        disabled={disabled}
      />
    </>
  );
}

const styles = StyleSheet.create({
  container: { flex: 1, backgroundColor: "#0B1120" },
  body: { padding: 20, paddingBottom: 50 },
  stepIndicator: {
    color: "#64748B",
    marginBottom: 15,
  },
  title: {
    fontSize: 22,
    fontWeight: "700",
    color: "#FFFFFF",
    marginBottom: 20,
  },
  input: {
    backgroundColor: "#111827",
    color: "#fff",
    padding: 16,
    borderRadius: 12,
    marginBottom: 15,
  },
  selectCard: {
    backgroundColor: "#111827",
    padding: 18,
    borderRadius: 12,
    marginBottom: 15,
  },
  selectedCard: {
    borderWidth: 1,
    borderColor: "#2563EB",
  },
  selectText: { color: "#E5E7EB", fontSize: 16 },
  primaryBtn: {
    backgroundColor: "#2563EB",
    paddingVertical: 16,
    borderRadius: 12,
    alignItems: "center",
    marginTop: 10,
  },
  primaryText: { color: "#fff", fontWeight: "600" },
  secondaryBtn: { alignItems: "center", marginTop: 10 },
  secondaryText: { color: "#94A3B8" },
});