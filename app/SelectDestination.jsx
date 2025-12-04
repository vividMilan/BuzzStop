import globalStyle from "@/constants/globalStyle";
import { Colors } from "@/constants/theme";
import Entypo from '@expo/vector-icons/Entypo';
import { useRouter } from "expo-router";
import { useState } from "react";
import { Pressable, Text, TextInput, View } from "react-native";

export default function SelectDestination() {

    const [destination, setDestination] = useState("")

    const router = useRouter()

    return (
        <View style={globalStyle.container}>
            <TextInput 
                placeholder="Where to ?"
                value={destination}
                onChangeText={setDestination}
                style={globalStyle.inputBox}
                placeholderTextColor={Colors.light.icon}
            />
            <Pressable style={{display: "flex", flexDirection: "row", alignItems: "center", gap: 10}} onPress={() => router.navigate("./MapPicker")}>
                <Entypo style={{backgroundColor: Colors.light.tint, padding: 10, borderRadius: 50}} name="pin" size={12} color={Colors.light.background} />
                <Text>Set Destination on Map</Text>
            </Pressable>
        </View>
    )
}