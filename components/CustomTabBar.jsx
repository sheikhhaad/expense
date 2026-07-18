import React from "react";
import {
  View,
  TouchableOpacity,
  StyleSheet,
  Text,
  Platform,
} from "react-native";
import { useSafeAreaInsets } from "react-native-safe-area-context";
import { Ionicons } from "@expo/vector-icons";

const CustomTabBar = ({ state, descriptors, navigation }) => {
  const insets = useSafeAreaInsets();

  const getIconName = (routeName, focused) => {
    switch (routeName) {
      case "index":
        return focused ? "home" : "home-outline";
      case "history":
        return focused ? "time" : "time-outline";
      case "analytic":
        return focused ? "stats-chart" : "stats-chart-outline";
      case "profile":
        return focused ? "person" : "person-outline";
      default:
        return "help-circle-outline";
    }
  };

  return (
    <View style={[styles.tabBarContainer, { paddingBottom: insets.bottom }]}>
      {state.routes.map((route, index) => {
        const { options } = descriptors[route.key];
        const label = options.tabBarLabel ?? options.title ?? route.name;
        const isFocused = state.index === index;

        const onPress = () => {
          const event = navigation.emit({
            type: "tabPress",
            target: route.key,
            canPreventDefault: true,
          });

          if (!isFocused && !event.defaultPrevented) {
            navigation.navigate(route.name);
          }
        };

        // Center + Button
        if (route.name === "newTransaction") {
          return (
            <TouchableOpacity
              key={route.key}
              style={styles.centerButton}
              onPress={onPress}
              activeOpacity={0.85}
            >
              <View style={styles.plusIconContainer}>
                <Ionicons name="add" size={30} color="#4FACFE" />
              </View>
            </TouchableOpacity>
          );
        }

        // Regular Tabs with Icons
        const iconName = getIconName(route.name, isFocused);

        return (
          <TouchableOpacity
            key={route.key}
            style={styles.tabItem}
            onPress={onPress}
          >
            <Ionicons
              name={iconName}
              size={24}
              color={isFocused ? "#FFFFFF" : "#888"}
            />
            <Text style={[styles.tabLabel, isFocused && styles.tabLabelActive]}>
              {label === "index"
                ? "Home"
                : label === "history"
                  ? "History"
                  : label === "analytic"
                    ? "Analytics"
                    : label}
            </Text>
          </TouchableOpacity>
        );
      })}
    </View>
  );
};

const styles = StyleSheet.create({
  tabBarContainer: {
    flexDirection: "row",
    backgroundColor: "#143653ff",
    height: 75,
    alignItems: "center",
    justifyContent: "space-around",
    borderTopWidth: 0.5,
    borderTopColor: "#333",
    paddingHorizontal: 8,
    marginBottom: 20,
    marginHorizontal: 20,
    borderRadius: 50,
    ...Platform.select({
      ios: {
        shadowColor: "#000",
        shadowOffset: { width: 0, height: -3 },
        shadowOpacity: 0.25,
        shadowRadius: 10,
      },
      android: {
        elevation: 12,
      },
    }),
  },
  tabItem: {
    alignItems: "center",
    justifyContent: "center",
    flex: 1,
    paddingVertical: 6,
  },
  tabLabel: {
    fontSize: 11,
    color: "#888",
    fontWeight: "500",
    marginTop: 4,
  },
  tabLabelActive: {
    color: "#FFFFFF",
    fontWeight: "600",
  },
  centerButton: {
    alignItems: "center",
    justifyContent: "center",
    marginTop: -32,
  },
  plusIconContainer: {
    width: 68,
    height: 68,
    borderRadius: 34,
    backgroundColor: "#fafafaff",
    alignItems: "center",
    justifyContent: "center",
    shadowColor: "#007AFF",
    shadowOffset: { width: 0, height: 5 },
    shadowOpacity: 0.45,
    shadowRadius: 10,
    elevation: 12,
  },
  plusIcon: {
    fontSize: 42,
    color: "#fff",
    fontWeight: "300",
    marginTop: -6,
  },
});

export default CustomTabBar;
