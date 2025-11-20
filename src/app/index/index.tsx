import { colors } from "@/app/styles/colors"
import { MaterialIcons } from "@expo/vector-icons"

import { Image, TouchableOpacity, View } from "react-native"
import { Categories } from "../components/Categories"

import { Link } from "../components/links"
import { styles } from "./styles"

export default function Index(){
  return(
    
    <View style={styles.container}>
      <View style={styles.header}>

        <Image source={require("@/app/assets/logo.png")} style={styles.logo}/>
        <TouchableOpacity activeOpacity={0.5}>
          <MaterialIcons name="add" size={32} color={colors.green[300]} />
        </TouchableOpacity>
      </View>

      <Categories />

       <Link
        name="links"
        url="https://rocketseat.com.br"
        onDetails={() => console.log("clicou!")}
       />
    </View>
    
  )
}



        
    
    


