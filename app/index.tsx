import AsyncStorage from '@react-native-async-storage/async-storage'
import { useState, useEffect } from "react";
import { StyleSheet,Text, TextInput, TouchableOpacity, View } from 'react-native';

export default  function Home() {
    const [text, setText] = useState("")
    const [fruit, setFruit]=useState("")

    //สั่งให้โหลดค่าตอนเปิดแอป
    useEffect(() => {
        loadFruit()
    }, [])

    //ฟังก์ชั่นบันทึก
    async function saveFruit(){
        await AsyncStorage.setItem("fruit", text)
        setFruit(text)
        setText("")
    }

    //ฟังก์ชันโหลดค่า
    async function loadFruit() {
        const data = await AsyncStorage.getItem("fruit")
        if(data !=""){
            setFruit(data!.toString())
    }
} 

    async function removeFruit() {
        await AsyncStorage.removeItem ("fruit")
        setFruit("")
    }

    return (
        <View style={myStyles.container}>
            {/* แสดงสื่งที่บันทึก */}
                <Text style ={{color:"#D25353"}}> Fruit🍒 : {fruit}</Text>
            
            {/* รับข้อความ */}
                <TextInput style={myStyles.input} value={text} onChangeText={setText}/>
            
            {/*ป่มบันทึก*/}
                <TouchableOpacity onPress={saveFruit}>
                     <Text style={{color:"#F26076"}}>บันทึก</Text>
                </TouchableOpacity>

            {/*ปุ่มลบ*/}
                <TouchableOpacity onPress={removeFruit}>
                  <Text>ลบ</Text>
                </TouchableOpacity>
        </View>
    )
}  

const myStyles = StyleSheet.create({
    container:{
        backgroundColor:"#FFD8DF",
        flex :1,
        justifyContent: "center",
        alignItems:"center"

    },
    input:{
        borderWidth:1,
        width:"80%"
    }
})