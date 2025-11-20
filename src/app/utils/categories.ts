import { MaterialIcons } from "@expo/vector-icons"


type category ={
  id: string 
  name: string
  icon: keyof typeof MaterialIcons.glyphMap
}


export const categories:category[]= [
    {id:"1",name:"Curso",icon:"code" },
    {id:"2",name:"projeto",icon:"folder" },
    {id:"3",name:"site",icon:"language" },
    {id:"4",name:"artigo",icon:"newspaper" },
    {id:"5",name:"vídeo",icon:"movie" },
    {id:"6",name:"documentação",icon:"content-paste" },
]