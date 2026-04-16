import { Ionicons } from "@expo/vector-icons";
import { BlurView } from "expo-blur";
import { LinearGradient } from "expo-linear-gradient";
import { usePathname, useRouter } from "expo-router";
import { useEffect, useRef, useState } from "react";
import {
  Animated,
  Dimensions,
  PanResponder,
  Pressable,
  StyleSheet,
  Text,
  TouchableOpacity,
  View,
} from "react-native";

const { width } = Dimensions.get("window");
const DRAWER_WIDTH = width * 0.8;

export default function CustomHeader({
  title = "BridgeMate",
  showBack = false,
}: {
  title?: string;
  showBack?: boolean;
}) {
  const [open, setOpen] = useState(false);
  const slideAnim = useRef(new Animated.Value(-DRAWER_WIDTH)).current;
  const router = useRouter();
  const pathname = usePathname();

  useEffect(() => {
    Animated.spring(slideAnim, {
      toValue: open ? 0 : -DRAWER_WIDTH,
      useNativeDriver: true,
    }).start();
  }, [open]);

  const panResponder = useRef(
    PanResponder.create({
      onMoveShouldSetPanResponder: (_, gesture) =>
        Math.abs(gesture.dx) > 20,
      onPanResponderMove: (_, gesture) => {
        if (gesture.dx < 0) {
          slideAnim.setValue(Math.max(gesture.dx, -DRAWER_WIDTH));
        }
      },
      onPanResponderRelease: (_, gesture) => {
        if (gesture.dx < -100) {
          setOpen(false);
        } else {
          Animated.spring(slideAnim, {
            toValue: 0,
            useNativeDriver: true,
          }).start();
        }
      },
    })
  ).current;

  return (
    <>
      {/* ✅ HEADER */}
      <View style={styles.container}>
        {showBack ? (
          <TouchableOpacity onPress={() => router.back()}>
            <Ionicons name="arrow-back" size={26} color="#fff" />
          </TouchableOpacity>
        ) : (
          <TouchableOpacity onPress={() => setOpen(true)}>
            <Ionicons name="menu" size={26} color="#fff" />
          </TouchableOpacity>
        )}

        <Text style={styles.title}>{title}</Text>

        <View style={{ width: 26 }} />
      </View>

      {/* ✅ OVERLAY */}
      {open && (
        <Pressable
          style={styles.overlay}
          onPress={() => setOpen(false)}
        >
          <BlurView
            intensity={40}
            tint="dark"
            style={StyleSheet.absoluteFill}
          />
        </Pressable>
      )}

      {/* ✅ DRAWER */}
      <Animated.View
        {...panResponder.panHandlers}
        style={[
          styles.drawer,
          { transform: [{ translateX: slideAnim }] },
        ]}
      >
        <BlurView intensity={70} tint="dark" style={styles.blurContainer}>
          <LinearGradient
            colors={["rgba(37,99,235,0.2)", "transparent"]}
            style={styles.gradient}
          />

          {/* PROFILE */}
          <View style={styles.profile}>
            <View style={styles.avatar}>
              <Text style={{ color: "#fff", fontWeight: "700" }}>
                BM
              </Text>
            </View>
            <Text style={styles.profileName}>
              Bridge Player
            </Text>
          </View>

          {/* ✅ MENU ITEMS */}
          <MenuItem
            icon="home-outline"
            title="Home"
            active={pathname === "/"}
            onPress={() => {
              router.push("/");
              setOpen(false);
            }}
          />

          <MenuItem
            icon="add-circle-outline"
            title="New Game"
            active={pathname.includes("new-game")}
            onPress={() => {
              router.push("/new-game");
              setOpen(false);
            }}
          />

          <MenuItem
            icon="stats-chart-outline"
            title="Scoreboard"
            active={pathname.includes("scoreboard")}
            onPress={() => {
              router.push("/scoreboard");
              setOpen(false);
            }}
          />

          <TouchableOpacity
            style={styles.closeBtn}
            onPress={() => setOpen(false)}
          >
            <Ionicons
              name="close-circle"
              size={28}
              color="#60A5FA"
            />
          </TouchableOpacity>
        </BlurView>
      </Animated.View>
    </>
  );
}

function MenuItem({ icon, title, onPress, active }: any) {
  return (
    <TouchableOpacity
      style={[styles.menuItem, active && styles.activeItem]}
      onPress={onPress}
    >
      <Ionicons
        name={icon}
        size={20}
        color={active ? "#2563EB" : "#E5E7EB"}
      />
      <Text
        style={[
          styles.menuText,
          { color: active ? "#2563EB" : "#E5E7EB" },
        ]}
      >
        {title}
      </Text>
    </TouchableOpacity>
  );
}

const styles = StyleSheet.create({
  container: {
    height: 90,
    paddingTop: 45,
    paddingHorizontal: 20,
    backgroundColor: "#0F172A",
    flexDirection: "row",
    alignItems: "center",
    justifyContent: "space-between",
    zIndex: 10,
  },
  title: {
    color: "#fff",
    fontSize: 18,
    fontWeight: "600",
  },
  overlay: {
    ...StyleSheet.absoluteFillObject,
    zIndex: 20,
  },
  drawer: {
    position: "absolute",
    top: 0,
    left: 0,
    width: DRAWER_WIDTH,
    height: "100%",
    zIndex: 30,
  },
  blurContainer: {
    flex: 1,
    paddingTop: 70,
    paddingHorizontal: 20,
    backgroundColor: "rgba(15,23,42,0.6)",
  },
  gradient: {
    position: "absolute",
    width: "100%",
    height: 150,
  },
  profile: { marginBottom: 40 },
  avatar: {
    width: 60,
    height: 60,
    borderRadius: 30,
    backgroundColor: "#2563EB",
    alignItems: "center",
    justifyContent: "center",
    marginBottom: 10,
  },
  profileName: {
    color: "#fff",
    fontSize: 16,
    fontWeight: "600",
  },
  menuItem: {
    flexDirection: "row",
    alignItems: "center",
    gap: 15,
    paddingVertical: 18,
  },
  activeItem: {
    backgroundColor: "rgba(37,99,235,0.1)",
    borderRadius: 10,
    paddingHorizontal: 10,
  },
  menuText: {
    fontSize: 16,
    fontWeight: "500",
  },
  closeBtn: {
    position: "absolute",
    bottom: 40,
    alignSelf: "center",
  },
});