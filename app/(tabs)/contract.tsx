import CustomHeader from "@/components/ui/CustomHeader";
import {
  addBoardToGame,
  getGames,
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
  TouchableOpacity,
  View,
} from "react-native";

const suits = [
  { label: "♣", color: "#22C55E" },
  { label: "♦", color: "#EF4444" },
  { label: "♥", color: "#EF4444" },
  { label: "♠", color: "#F3F4F6" },
  { label: "NT", color: "#3B82F6" },
];

export default function ContractScreen() {
  const { id } = useLocalSearchParams();
  const router = useRouter();

  const [game, setGame] = useState<any>(null);

  const [level, setLevel] = useState<number | null>(null);
  const [suit, setSuit] = useState<string | null>(null);
  const [team, setTeam] = useState<"NS" | "EW" | null>(null);
  const [doubled, setDoubled] = useState(false);
  const [redoubled, setRedoubled] = useState(false);

  useEffect(() => {
    const load = async () => {
      const games = await getGames();
      const found = games.find((g: any) => g.id === id);
      if (found) setGame(found);
    };
    load();
  }, [id]);

  if (!game) return null;

  const isValid = level !== null && suit && team;

  const handleConfirm = async () => {
    if (!isValid) return;

    const boardData = {
      boardNo: game.currentBidCount + 1,
      contract: { level, suit, team, doubled, redoubled },
      result: null,
      scoreSnapshot: null,
    };

    console.log("✅ Saving Contract:", boardData);

    await addBoardToGame(id as string, boardData);

    router.push(`/result?id=${id}&board=${boardData.boardNo}`);
  };

  return (
    <View style={styles.container}>
      <CustomHeader title="Contract" showBack />

      <ScrollView contentContainerStyle={styles.body}>
        <Text style={styles.title}>Set Contract</Text>

        <Section title="Level">
          {[1,2,3,4,5,6,7].map(n=>(
            <SelectBtn key={n}
              selected={level===n}
              onPress={()=>setLevel(n)}
              label={n}
            />
          ))}
        </Section>

        <Section title="Suit">
          {suits.map(s=>(
            <SelectBtn key={s.label}
              selected={suit===s.label}
              onPress={()=>setSuit(s.label)}
              label={s.label}
              color={s.color}
            />
          ))}
        </Section>

        <Section title="Declarer Team">
          {["NS","EW"].map(t=>(
            <SelectBtn key={t}
              selected={team===t}
              onPress={()=>setTeam(t as any)}
              label={t}
            />
          ))}
        </Section>

        <Section title="Modifier (Optional)">
          <SelectBtn
            selected={doubled}
            onPress={()=>{setDoubled(!doubled);setRedoubled(false)}}
            label="Double"
          />
          <SelectBtn
            selected={redoubled}
            onPress={()=>{setRedoubled(!redoubled);setDoubled(false)}}
            label="Redouble"
          />
        </Section>

        <TouchableOpacity
          style={[styles.confirmBtn,!isValid&&{opacity:0.4}]}
          disabled={!isValid}
          onPress={handleConfirm}
        >
          <Text style={styles.confirmText}>Confirm Contract</Text>
        </TouchableOpacity>

        <TouchableOpacity
          style={styles.secondaryBtn}
          onPress={()=>router.push(`/scoreboard?id=${id}`)}
        >
          <Text style={styles.confirmText}>View Scoreboard</Text>
        </TouchableOpacity>
      </ScrollView>
    </View>
  );
}

function Section({title,children}:any){
  return(
    <>
      <Text style={styles.section}>{title}</Text>
      <View style={styles.row}>{children}</View>
    </>
  );
}

function SelectBtn({selected,onPress,label,color}:any){
  return(
    <TouchableOpacity
      style={[styles.selectBtn,selected&&styles.selected]}
      onPress={onPress}
    >
      <Text style={[styles.selectText,color&&{color}]}>
        {label}
      </Text>
    </TouchableOpacity>
  );
}

const styles=StyleSheet.create({
  container:{flex:1,backgroundColor:"#0B1120"},
  body:{padding:20,paddingBottom:50},
  title:{fontSize:22,fontWeight:"700",color:"#fff",marginBottom:20},
  section:{color:"#9CA3AF",marginTop:10,marginBottom:8},
  row:{flexDirection:"row",flexWrap:"wrap"},
  selectBtn:{
    backgroundColor:"#111827",
    padding:12,borderRadius:10,
    marginRight:10,marginBottom:10,
    minWidth:55,alignItems:"center"
  },
  selected:{borderWidth:1,borderColor:"#2563EB"},
  selectText:{color:"#fff",fontWeight:"600"},
  confirmBtn:{
    backgroundColor:"#2563EB",
    padding:15,borderRadius:10,
    alignItems:"center",marginTop:15
  },
  secondaryBtn:{
    backgroundColor:"#374151",
    padding:15,borderRadius:10,
    alignItems:"center",marginTop:10
  },
  confirmText:{color:"#fff",fontWeight:"600"}
});