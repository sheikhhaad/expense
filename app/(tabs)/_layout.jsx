import { Tabs, usePathname } from "expo-router";
import React from "react";

import DashboardHeader from "../../components/DashboardHeader";
import HistoryHeader from "../../components/HistoryHeader";
import TransactionHeader from "../../components/TransactionHeader";
import CustomTabBar from "../../components/CustomTabBar";
import ProfileHeader from "../../components/ProfileHeader";

export default function TabLayout() {
  const pathname = usePathname();
  const hideTabBar = pathname === "/newTransaction";

  return (
    <Tabs
      screenOptions={{
        tabBarStyle: hideTabBar ? { display: "none" } : {},
        headerShown: true,
      }}
      tabBar={(props) => (hideTabBar ? '' : <CustomTabBar {...props} />)}
    >
      <Tabs.Screen
        name="index"
        options={{
          title: "Home",
          header: () => <DashboardHeader />,
        }}
      />

      <Tabs.Screen
        name="history"
        options={{
          title: "History",
          header: () => <HistoryHeader />,
        }}
      />

      <Tabs.Screen
        name="newTransaction"
        options={{
          title: "",
          header: () => <TransactionHeader />,
        }}
      />

      <Tabs.Screen
        name="analytic"

        options={{
          title: "Analytics",
          headerShown:false
        }}
      />

      <Tabs.Screen
        name="profile"
        options={{
          title: "Profile",
          header: () => <ProfileHeader />,
        }}
      />
    </Tabs>
  );
}
