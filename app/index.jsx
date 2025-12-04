import globalStyle from "@/constants/globalStyle";
import { Colors } from "@/constants/theme";
import AntDesign from '@expo/vector-icons/AntDesign';
import Feather from "@expo/vector-icons/Feather";
import { useRouter } from "expo-router";
import { Pressable, StyleSheet, Text, TextInput, TouchableOpacity, View } from "react-native";



export default function RouteMap() {

  const router = useRouter()

  const handleSumbit = () => {
      if (!current || current.trim().length === 0) {
        console.log("Please enter current locaiton")
      }

      if (!destination || destination.trim().length === 0) {
        console.log("Please enter destination locaiton")
      }
  }

  return (
    <View style={globalStyle.container}>

        <Pressable style={{display: "flex", flexDirection: "row", justifyContent: "flex-end"}}>
          <Feather style={styles.settingsBtn} name="settings" size={24} color={Colors.light.background} />
        </Pressable>


        <View style={{marginTop: 50}}>
          <View style={{marginBottom: 10}}>
            <Text style={globalStyle.titleText}>
              Set Destination
            </Text>
            <Text style={globalStyle.subText}>
              Where should you wake up ?
            </Text>
          </View>

          <TextInput 
            placeholder="Where to ?"
            style={globalStyle.inputBox}
            placeholderTextColor={Colors.light.icon}
            onFocus={() => router.navigate("/SelectDestination")}
          />
        </View>

        <TouchableOpacity style={styles.sleepBtn} onPress={handleSumbit}>
          <AntDesign name="moon" size={24} color={Colors.light.background} />
          <Text style={{fontWeight: "500", color: Colors.light.background}}>Sleep</Text>
        </TouchableOpacity>
    </View>
  );
}

const styles = StyleSheet.create({
  settingsBtn: {
    backgroundColor: Colors.light.tint,
    padding: 15,
    borderRadius: 50
  },
  sleepBtn: {
    display: "flex", 
    flexDirection: "row",
    alignItems: "center",
    justifyContent: "center",
    gap: 10, 
    paddingInline: 10,
    paddingBlock: 12,
    borderRadius: 20, 
    width: 100, 
    backgroundColor: Colors.light.tint
  }
})
