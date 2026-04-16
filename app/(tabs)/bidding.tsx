import CustomHeader from "@/components/ui/CustomHeader";
import { useState } from "react";
import {
    ScrollView,
    StyleSheet,
    Text,
    TouchableOpacity,
    View,
} from "react-native";

const players = ["North", "East", "South", "West"];
const suits = ["♣", "♦", "♥", "♠", "NT"];

export default function BiddingScreen() {
  const [dealerIndex] = useState(0); // North dealer
  const [turn, setTurn] = useState(0);
  const [highestBid, setHighestBid] = useState<any>(null);
  const [passes, setPasses] = useState(0);
  const [auctionEnded, setAuctionEnded] = useState(false);
  const [bids, setBids] = useState<any[]>([]);

  const currentPlayer = players[(dealerIndex + turn) % 4];

  const handleBid = (level: number, suit: string) => {
    if (auctionEnded) return;

    const bidValue = level * 10 + suits.indexOf(suit);

    if (highestBid && bidValue <= highestBid.value) {
      return; // invalid bid (must be higher)
    }

    const newBid = {
      player: currentPlayer,
      level,
      suit,
      value: bidValue,
    };

    setHighestBid(newBid);
    setBids([...bids, newBid]);
    setPasses(0);
    setTurn(turn + 1);
  };

  const handlePass = () => {
    if (auctionEnded) return;

    const newPassCount = passes + 1;

    setBids([...bids, { player: currentPlayer, pass: true }]);
    setPasses(newPassCount);
    setTurn(turn + 1);

    if (newPassCount === 3 && highestBid) {
      setAuctionEnded(true);
    }
  };

  return (
    <View style={styles.container}>
      <CustomHeader />

      <View style={styles.body}>
        <Text style={styles.title}>Auction Phase</Text>

        {!auctionEnded && (
          <Text style={styles.turnText}>
            Current Turn: {currentPlayer}
          </Text>
        )}

        {highestBid && (
          <Text style={styles.contractText}>
            Highest Bid: {highestBid.level}
            {highestBid.suit} by {highestBid.player}
          </Text>
        )}

        {!auctionEnded && (
          <>
            {/* LEVEL SELECT */}
            <View style={styles.levelRow}>
              {[1, 2, 3, 4, 5, 6, 7].map((lvl) => (
                <TouchableOpacity
                  key={lvl}
                  style={styles.levelBtn}
                  onPress={() => {}}
                >
                  <Text style={styles.btnText}>{lvl}</Text>
                </TouchableOpacity>
              ))}
            </View>

            {/* SUIT SELECT */}
            <View style={styles.suitRow}>
              {suits.map((suit) => (
                <TouchableOpacity
                  key={suit}
                  style={styles.suitBtn}
                  onPress={() => handleBid(1, suit)} // default level 1
                >
                  <Text style={styles.btnText}>{suit}</Text>
                </TouchableOpacity>
              ))}
            </View>

            <TouchableOpacity
              style={styles.passBtn}
              onPress={handlePass}
            >
              <Text style={styles.passText}>Pass</Text>
            </TouchableOpacity>
          </>
        )}

        {auctionEnded && (
          <View style={styles.resultBox}>
            <Text style={styles.resultText}>
              Contract: {highestBid.level}
              {highestBid.suit} by {highestBid.player}
            </Text>
          </View>
        )}

        {/* AUCTION HISTORY */}
        <ScrollView style={{ marginTop: 20 }}>
          {bids.map((bid, index) => (
            <Text key={index} style={styles.historyText}>
              {bid.player} →{" "}
              {bid.pass ? "Pass" : `${bid.level}${bid.suit}`}
            </Text>
          ))}
        </ScrollView>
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
    color: "#fff",
    marginBottom: 10,
  },
  turnText: {
    color: "#60A5FA",
    marginBottom: 10,
  },
  contractText: {
    color: "#FACC15",
    marginBottom: 15,
  },
  levelRow: {
    flexDirection: "row",
    justifyContent: "space-between",
    marginBottom: 10,
  },
  levelBtn: {
    backgroundColor: "#1F2937",
    padding: 10,
    borderRadius: 8,
  },
  suitRow: {
    flexDirection: "row",
    justifyContent: "space-between",
    marginBottom: 15,
  },
  suitBtn: {
    backgroundColor: "#2563EB",
    padding: 12,
    borderRadius: 8,
  },
  btnText: {
    color: "#fff",
    fontWeight: "600",
  },
  passBtn: {
    backgroundColor: "#374151",
    padding: 14,
    borderRadius: 10,
    alignItems: "center",
  },
  passText: {
    color: "#fff",
    fontWeight: "600",
  },
  resultBox: {
    backgroundColor: "#111827",
    padding: 20,
    borderRadius: 12,
  },
  resultText: {
    color: "#22C55E",
    fontSize: 16,
    fontWeight: "600",
  },
  historyText: {
    color: "#E5E7EB",
    marginBottom: 5,
  },
});