import React, { useState } from "react";
import {
  View,
  Text,
  StyleSheet,
  ScrollView,
  TouchableOpacity,
} from "react-native";
import { SafeAreaView } from "react-native-safe-area-context";
import { Ionicons } from "@expo/vector-icons";
import { useAuth } from "../context/AuthContext";
import Loading from "../components/Loading";


export default function AccountDetail() {

  const { user, loading } = useAuth();

  const [showPin, setShowPin] = useState(false);

  if (loading || !user) {
    return <Loading message="Loading account details..." />;
  }


  return (
    <SafeAreaView
      style={styles.container}
      edges={["top", "bottom"]}
    >

      <ScrollView
        showsVerticalScrollIndicator={false}
        contentContainerStyle={styles.scrollContent}
      >


        {/* Profile Header */}

        <View style={styles.profileCard}>

          <View style={styles.avatar}>
            <Text style={styles.avatarText}>
              {user?.fullName?.charAt(0)?.toUpperCase() || "U"}
            </Text>
          </View>


          <Text style={styles.name}>
            {user?.fullName || "User"}
          </Text>


          <Text style={styles.email}>
            {user?.email}
          </Text>


        </View>



        {/* Details */}

        <View style={styles.card}>


          <InfoItem
            icon="person-outline"
            title="Username"
            value={user?.fullName}
          />


          <InfoItem
            icon="mail-outline"
            title="Email"
            value={user?.email}
          />


          <InfoItem
            icon="call-outline"
            title="Phone Number"
            value={user?.phoneNumber || "Not Added"}
          />


          <InfoItem
            icon="calendar-outline"
            title="Member Since"
            value={
              user?.createdAt
              ? user.createdAt.split("T")[0]
              : "N/A"
            }
          />


          <View style={styles.pinRow}>

            <View style={styles.leftPin}>
              <Ionicons
                name="lock-closed-outline"
                size={22}
                color="#4F46E5"
              />

              <View>
                <Text style={styles.label}>
                  PIN
                </Text>

                <Text style={styles.value}>
                  {
                    showPin
                    ? user?.pin
                    : "••••"
                  }
                </Text>
              </View>

            </View>


            <TouchableOpacity
              onPress={() => setShowPin(!showPin)}
            >

              <Ionicons
                name={
                  showPin
                  ? "eye-off-outline"
                  : "eye-outline"
                }
                size={24}
                color="#555"
              />

            </TouchableOpacity>


          </View>


        </View>


      </ScrollView>


    </SafeAreaView>
  );
}





const InfoItem = ({icon,title,value}) => {

  return (

    <View style={styles.item}>

      <View style={styles.iconBox}>

        <Ionicons
          name={icon}
          size={22}
          color="#4F46E5"
        />

      </View>


      <View>

        <Text style={styles.label}>
          {title}
        </Text>


        <Text style={styles.value}>
          {value || "Not Available"}
        </Text>

      </View>


    </View>

  );

};





const styles = StyleSheet.create({

container:{
  flex:1,
  backgroundColor:"#F6F7FB",
},


scrollContent:{
  padding:20,
},



profileCard:{

backgroundColor:"#4F46E5",
borderRadius:20,
paddingVertical:30,
alignItems:"center",
marginBottom:20,

},


avatar:{

width:90,
height:90,
borderRadius:45,
backgroundColor:"#fff",

justifyContent:"center",
alignItems:"center",

marginBottom:15,

},


avatarText:{

fontSize:38,
fontWeight:"700",
color:"#4F46E5",

},



name:{
fontSize:22,
fontWeight:"700",
color:"#fff",
},


email:{
fontSize:14,
color:"#E0E7FF",
marginTop:5,
},





card:{

backgroundColor:"#fff",
borderRadius:18,
padding:18,

shadowColor:"#000",
shadowOpacity:0.08,
shadowRadius:8,
elevation:3,

},



item:{

flexDirection:"row",
alignItems:"center",
marginBottom:20,

},



iconBox:{

width:42,
height:42,
borderRadius:12,

backgroundColor:"#EEF2FF",

alignItems:"center",
justifyContent:"center",

marginRight:15,

},



label:{
fontSize:13,
color:"#888",
marginBottom:3,
},


value:{
fontSize:16,
fontWeight:"600",
color:"#222",
},



pinRow:{

flexDirection:"row",
alignItems:"center",
justifyContent:"space-between",

marginTop:5,

},


leftPin:{

flexDirection:"row",
alignItems:"center",

},


});