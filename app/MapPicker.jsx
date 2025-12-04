import * as Location from 'expo-location';
import { useEffect, useState } from "react";
import { View } from "react-native";
import MapView from 'react-native-maps';

export default function MapPicker() {

    const [location, setLocation] = useState(null);

    useEffect(() => {
        async function getLocation() {
            let { status } = await Location.requestForegroundPermissionsAsync({})
            

            if (status !== "granted") {
                console.log("Permission to access location was denied");
                return;
            }

            let currentLocation = await Location.getCurrentPositionAsync({});
            setLocation(currentLocation);
            console.log(location)
        }

        getLocation();
    }, []);

    if (location) {
        return(
        <View style={{flex: 1}}>
            <MapView
                style={{flex: 1}}
                initialRegion={{
                    latitude: location.coords.latitude,
                    longitude: location.coords.longitude,
                    latitudeDelta: 0.0922,
                    longitudeDelta: 0.0421,
                }}
                showsUserLocation={true}
            />
        </View>
    )
    }

    
}