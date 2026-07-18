import React from "react";
import {
  View,
  Text,
  StyleSheet,
  ScrollView,
} from "react-native";
import { SafeAreaView } from "react-native-safe-area-context";

export default function TermsAndConditions() {
  return (
    <SafeAreaView
      style={styles.container}
      edges={["top", "bottom"]}
    >
      <ScrollView
        contentContainerStyle={styles.scrollContent}
        showsVerticalScrollIndicator={false}
      >

        <Text style={styles.lastUpdated}>
          Last updated: August 2024
        </Text>


        <Text style={styles.heading}>
          1. Acceptance of Terms
        </Text>

        <Text style={styles.paragraph}>
          By accessing and using this application, you accept
          and agree to be bound by the terms and provision of
          this agreement.
        </Text>


        <Text style={styles.heading}>
          2. Privacy Policy
        </Text>

        <Text style={styles.paragraph}>
          We respect your privacy and are committed to
          protecting it. Our Privacy Policy governs the
          processing of all personal data collected from you
          in connection with your use of the application.
        </Text>


        <Text style={styles.heading}>
          3. User Responsibilities
        </Text>

        <Text style={styles.paragraph}>
          You are responsible for maintaining the
          confidentiality of your account and password and
          for restricting access to your device.
        </Text>


        <Text style={styles.heading}>
          4. Modifications to the Service
        </Text>

        <Text style={styles.paragraph}>
          We reserve the right at any time and from time to
          time to modify or discontinue the Service with or
          without notice.
        </Text>


        <Text style={styles.heading}>
          5. Contact Information
        </Text>

        <Text style={styles.paragraph}>
          If you have any questions about these Terms,
          please contact us at support@example.com.
        </Text>


        <View style={{ height: 40 }} />

      </ScrollView>
    </SafeAreaView>
  );
}


const styles = StyleSheet.create({

  container:{
    flex:1,
    backgroundColor:"#fff",
  },


  scrollContent:{
    padding:20,
  },


  lastUpdated:{
    fontSize:14,
    color:"#888",
    marginBottom:20,
  },


  heading:{
    fontSize:18,
    fontWeight:"700",
    color:"#333",
    marginTop:15,
    marginBottom:10,
  },


  paragraph:{
    fontSize:15,
    color:"#555",
    lineHeight:22,
    marginBottom:10,
  },

});