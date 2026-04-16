import CustomHeader from "@/components/ui/CustomHeader";
import {
    getGames,
    updateGame,
} from "@/services/gameStorage";
import { calculateRubberScore } from "@/services/rubberScoring";
import {
    useFocusEffect,
    useLocalSearchParams,
    useRouter,
} from "expo-router";
import { useCallback, useState } from "react";
import {
    Alert,
    ScrollView,
    StyleSheet,
    Text,
    TouchableOpacity,
    View,
} from "react-native";

const vulnerabilities = ["None", "NS", "EW", "Both"];

export default function ResultScreen() {
  const { id, board } = useLocalSearchParams();
  const router = useRouter();

  const [game, setGame] = useState<any>(null);
  const [tricksMade, setTricksMade] = useState<number | null>(null);
  const [vulnerability, setVulnerability] = useState<string | null>(null);
  const [honours, setHonours] = useState<number>(0);

  const loadGame = async () => {
    const games = await getGames();
    const found = games.find((g: any) => g.id === id);
    if (found) setGame(found);
  };

  useFocusEffect(useCallback(()=>{loadGame()},[]));

  if (!game) return null;

  const boardNo = Number(board);
  const currentBoard = game.boards?.find(
    (b:any)=>b.boardNo===boardNo
  );

  if (!currentBoard) return null;

  const isValid = tricksMade!==null && vulnerability!==null;

  const handleSave = async () => {
    if (!isValid) return;

    if (currentBoard.result) {
      Alert.alert("Result already exists for this board.");
      return;
    }

    const scoring = calculateRubberScore(
      currentBoard.contract,
      { tricksMade: tricksMade!, vulnerability: vulnerability as any, honours },
      { ...game.rubberState }
    );

    const updatedBoards = game.boards.map((b:any)=>{
      if(b.boardNo===boardNo){
        return {
          ...b,
          result:{tricksMade,vulnerability,honours},
          scoreSnapshot: scoring.updatedRubberState
        }
      }
      return b;
    });

    const updatedGame={
      ...game,
      boards:updatedBoards,
      rubberState: scoring.updatedRubberState
    };

    await updateGame(updatedGame);

    console.log("✅ Updated Game After Scoring:",updatedGame);

    router.back();
  };

  return (
    <View style={styles.container}>
      <CustomHeader title="Board Result" showBack />

      <ScrollView contentContainerStyle={styles.body}>
        <Text style={styles.title}>
          Board {boardNo} Result
        </Text>

        <View style={styles.preview}>
          <Text style={styles.previewText}>
            {currentBoard.contract.level}
            {currentBoard.contract.suit} by{" "}
            {currentBoard.contract.team}
          </Text>
        </View>

        <Text style={styles.section}>Tricks Made</Text>
        <View style={styles.row}>
          {Array.from({length:14}).map((_,i)=>(
            <SelectBtn key={i}
              selected={tricksMade===i}
              onPress={()=>setTricksMade(i)}
              label={i}
            />
          ))}
        </View>

        <Text style={styles.section}>Vulnerability</Text>
        <View style={styles.row}>
          {vulnerabilities.map(v=>(
            <SelectBtn key={v}
              selected={vulnerability===v}
              onPress={()=>setVulnerability(v)}
              label={v}
            />
          ))}
        </View>

        <Text style={styles.section}>Honours</Text>
        <View style={styles.row}>
          {[0,100,150].map(h=>(
            <SelectBtn key={h}
              selected={honours===h}
              onPress={()=>setHonours(h)}
              label={h}
            />
          ))}
        </View>

        <TouchableOpacity
          style={[styles.confirmBtn,!isValid&&{opacity:0.4}]}
          disabled={!isValid}
          onPress={handleSave}
        >
          <Text style={styles.confirmText}>Save Result</Text>
        </TouchableOpacity>
      </ScrollView>
    </View>
  );
}

function SelectBtn({selected,onPress,label}:any){
  return(
    <TouchableOpacity
      style={[styles.selectBtn,selected&&styles.selected]}
      onPress={onPress}
    >
      <Text style={styles.selectText}>{label}</Text>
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
    padding:10,borderRadius:8,
    marginRight:8,marginBottom:8,
    minWidth:45,alignItems:"center"
  },
  selected:{borderWidth:1,borderColor:"#2563EB"},
  selectText:{color:"#fff",fontWeight:"600"},
  preview:{
    backgroundColor:"#111827",
    padding:15,borderRadius:12,
    marginBottom:10
  },
  previewText:{color:"#22C55E",fontWeight:"600"},
  confirmBtn:{
    backgroundColor:"#2563EB",
    padding:15,borderRadius:10,
    alignItems:"center",marginTop:15
  },
  confirmText:{color:"#fff",fontWeight:"600"}
});