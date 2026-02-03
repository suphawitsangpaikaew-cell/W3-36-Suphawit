import { impactAsync } from "expo-haptics";
import { useRouter } from "expo-router";

import {View, Text, Button, StyleSheet} from "react-native";
export default function App(){

    const router =useRouter()
    return(
        <View style={styles.box}>
            <Text style={styles.textTitle}>HOME</Text>
            <Button title="ไปหน้าที่ 2" onPress={() => router.navigate('/rectangle')}/>
        </View>
    )
}

const styles = StyleSheet.create({
    box:{
      flex: 1,
      backgroundColor: "black",
      justifyContent: "center",
      alignItems:"center"
  },
  textTitle:{
      fontSize:22,
      fontWeight:"700",
      color:"White"
  } 
})
  

  