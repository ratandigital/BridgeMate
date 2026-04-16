/* ✅ Rubber Bridge Scoring Engine */

type Team = "NS" | "EW";

interface Contract {
  level: number;
  suit: string; // ♣ ♦ ♥ ♠ NT
  team: Team;
  doubled: boolean;
  redoubled: boolean;
}

interface ResultInput {
  tricksMade: number;
  vulnerability: "None" | "NS" | "EW" | "Both";
  honours: number;
}

interface RubberState {
  NS: { below: number; above: number; gamesWon: number };
  EW: { below: number; above: number; gamesWon: number };
}

export function calculateRubberScore(
  contract: Contract,
  result: ResultInput,
  rubberState: RubberState
) {
  const { level, suit, team, doubled, redoubled } = contract;
  const { tricksMade, vulnerability, honours } = result;

  const opponent: Team = team === "NS" ? "EW" : "NS";

  const requiredTricks = level + 6;
  const trickDiff = tricksMade - requiredTricks;

  const isVulnerable =
    vulnerability === "Both" ||
    vulnerability === team;

  let belowScore = 0;
  let aboveScore = 0;

  /* ✅ Contract Made */
  if (trickDiff >= 0) {
    // ✅ Base contract points
    let perTrick = 0;

    if (suit === "♣" || suit === "♦") perTrick = 20;
    if (suit === "♥" || suit === "♠") perTrick = 30;
    if (suit === "NT") perTrick = 30;

    belowScore = level * perTrick;

    // NT first trick extra 10
    if (suit === "NT") belowScore += 10;

    // ✅ Double / Redouble
    if (redoubled) belowScore *= 4;
    else if (doubled) belowScore *= 2;

    // ✅ Overtricks
    if (trickDiff > 0) {
      if (!doubled && !redoubled) {
        aboveScore += trickDiff * perTrick;
      } else {
        const base = redoubled
          ? isVulnerable
            ? 400
            : 200
          : isVulnerable
          ? 200
          : 100;

        aboveScore += trickDiff * base;
      }
    }

    // ✅ Slam Bonus
    if (level === 6) {
      aboveScore += isVulnerable ? 750 : 500;
    }

    if (level === 7) {
      aboveScore += isVulnerable ? 1500 : 1000;
    }

    // ✅ Double bonus
    if (doubled) aboveScore += 50;
    if (redoubled) aboveScore += 100;

    // ✅ Honours
    aboveScore += honours;
  }

  /* ✅ Contract Down */
  else {
    const under = Math.abs(trickDiff);

    if (!doubled && !redoubled) {
      const penalty = isVulnerable ? 100 : 50;
      rubberState[opponent].above += under * penalty;
    } else {
      let penalty = 0;

      for (let i = 1; i <= under; i++) {
        if (!isVulnerable) {
          if (i === 1) penalty += 100;
          else if (i <= 3) penalty += 200;
          else penalty += 300;
        } else {
          if (i === 1) penalty += 200;
          else penalty += 300;
        }
      }

      if (redoubled) penalty *= 2;

      rubberState[opponent].above += penalty;
    }
  }

  /* ✅ Apply Below Line */
  if (belowScore > 0) {
    rubberState[team].below += belowScore;
    rubberState[team].above += aboveScore;
  }

  /* ✅ Game Detection */
  if (rubberState[team].below >= 100) {
    rubberState[team].gamesWon += 1;
    rubberState[team].below = 0;
  }

  /* ✅ Rubber Win */
  if (rubberState[team].gamesWon === 2) {
    const opponentGames =
      rubberState[opponent].gamesWon;

    rubberState[team].above +=
      opponentGames === 0 ? 700 : 500;
  }

  return {
    updatedRubberState: rubberState,
  };
}