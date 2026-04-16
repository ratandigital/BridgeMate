import CustomHeader from "@/components/ui/CustomHeader";
import { StyleSheet, Text, TouchableOpacity, View } from "react-native";

export default function HomePage() {
  return (
    <View style={styles.container}>
      <CustomHeader />

      <View style={styles.body}>
        <View style={styles.hero}>
          <Text style={styles.title}>Smart Bridge Scoring</Text>
          <Text style={styles.subtitle}>
            Manage your bridge games, calculate scores
            and track performance with ease.
          </Text>
        </View>

        <View style={styles.actions}>
          <TouchableOpacity style={styles.primaryBtn}>
            <Text style={styles.primaryText}>Start New Game</Text>
          </TouchableOpacity>

          <TouchableOpacity style={styles.secondaryBtn}>
            <Text style={styles.secondaryText}>View Scoreboard</Text>
          </TouchableOpacity>
        </View>
      </View>
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: "#0B1120",
  },

  body: {
    flex: 1,
    paddingHorizontal: 24,
    justifyContent: "center", // ✅ vertical center
  },

  hero: {
    marginBottom: 40,
  },

  title: {
    fontSize: 28,
    fontWeight: "700",
    color: "#FFFFFF",
    marginBottom: 12,
  },

  subtitle: {
    fontSize: 15,
    lineHeight: 22,
    color: "#94A3B8",
  },

  actions: {
    gap: 16,
  },

  primaryBtn: {
    backgroundColor: "#2563EB",
    paddingVertical: 16,
    borderRadius: 14,
    alignItems: "center",
  },

  primaryText: {
    color: "#FFFFFF",
    fontSize: 16,
    fontWeight: "600",
  },

  secondaryBtn: {
    borderWidth: 1,
    borderColor: "#2563EB",
    paddingVertical: 16,
    borderRadius: 14,
    alignItems: "center",
  },

  secondaryText: {
    color: "#2563EB",
    fontSize: 16,
    fontWeight: "600",
  },
});