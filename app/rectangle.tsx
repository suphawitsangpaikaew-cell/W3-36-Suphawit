import {View, Text, Button, StyleSheet , TextInput} from "react-native";
import {useState} from "react";
export default function Rectangle(){
     // พท.สี่เหลี่ยม = กว้าง * ยาว
        //       60  = 68 * 10
        // Output    = Tnput

        const[area, setArea] = useState(0) // area = 20 x, setArea(20) /
        const[width, setWidth] = useState(0)
        const[length, setLength] = useState(0)

        function RectangleCal(){
            var result = width * length
            setArea(result)
        }
    return(
       <View style={styles.box}>
            <Text style={styles.textTitle}>คำนวณพื้นที่สี่เหลี่ยม</Text>
            {/* <Button title="ไปหน้าที่ 2222" /> */}
            <Text>ความกว้าง คือ {width} ชม.</Text>
            <Text>ความยาว คือ {length} ชม.</Text>
            <Text>พื่นที่สี่เหลี่ยม คือ {area} ตร. ชม.</Text>

            <TextInput style={styles.textTnput}
             placeholder="กรอกความกว้าง" 
             placeholderTextColor="gray" 
             value={width.toString()}
             onChangeText={(w) => setWidth(Number(w))}
             />

            <TextInput style={styles.textTnput}
            placeholder="กรอกความกว้าง"
            placeholderTextColor="gray" 
            value={length.toString()}
             onChangeText={(l) => setWidth(Number(l))}
            />
            <Button title=" คำนวณ" onPress={() => RectangleCal()} />
        </View>
        )
        
    
}

const styles = StyleSheet.create({
  box:{
      flex: 1,
      backgroundColor: "black",
      justifyContent: "center",
      alignItems:"center",
      gap: 20
  },
  textTitle:{
      fontSize:22,
      fontWeight:"700",
      color:"red"
  },
  textTnput:{
        borderWidth: 1,
        borderColor: "red",
        width: "88%",
        borderRadius: 20
  }
})