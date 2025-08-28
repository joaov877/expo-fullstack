import { Image, TouchableOpacity, View } from "react-native"
import { styles } from "./styles"

import { colors } from "@/app/styles/colors"
import { MaterialIcons } from "@expo/vector-icons"

import { Category } from "../components/category"

export default function Index(){

    return(
     <View style={styles.container}>
     <View style={styles.header}>
     <Image source={require("@/app/assets/logo.png")} style={styles
     .logo}/>
            

     <TouchableOpacity  activeOpacity={0.5}>
     <MaterialIcons name="add" size={32}  color={colors.green[300]} />
     </TouchableOpacity>

     </View>
         
         <Category name="Projetos" icon ="code"/>
         <Category name= "Site" icon = "language"/>
         <Category name= "Video" icon ="movie"/>
            
     </View>
    )

}
