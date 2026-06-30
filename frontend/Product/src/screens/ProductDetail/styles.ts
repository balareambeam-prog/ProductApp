import { StyleSheet } from "react-native";

export default StyleSheet.create({

container:{
    flex:1,
    backgroundColor:"#fff"
},

image:{
    width:"100%",
    height:350
},

content:{
    padding:20
},

row:{
    flexDirection:"row"
},

name:{
    fontSize:30,
    fontWeight:"bold"
},

price:{
    marginTop:10,
    color:"#2E7D32",
    fontSize:34,
    fontWeight:"bold"
},

stock:{
    marginTop:10,
    color:"#777",
    fontSize:18
},

item_code:{
    marginTop:10,
    fontSize:18
},

divider:{
    height:1,
    backgroundColor:"#E5E5E5",
    marginVertical:20
},

sectionTitle:{
    fontSize:22,
    fontWeight:"bold",
    marginBottom:15
},

description:{
    fontSize:17,
    lineHeight:28,
    color:"#666"
},

specRow:{
    flexDirection:"row",
    justifyContent:"space-between",
    paddingVertical:12,
    borderBottomWidth:1,
    borderBottomColor:"#EEE"
},

specTitle:{
    fontSize:17,
    color:"#444"
},

specValue:{
    fontSize:17,
    fontWeight:"600"
},

qtyRow:{
    flexDirection:"row",
    justifyContent:"space-between",
    alignItems:"center"
},

qtyContainer:{
    flexDirection:"row",
    alignItems:"center",
    borderWidth:1,
    borderColor:"#DDD",
    borderRadius:12,
    paddingHorizontal:15
},

qtyButton:{
    fontSize:30,
    width:40,
    textAlign:"center"
},

qty:{
    fontSize:20,
    width:40,
    textAlign:"center"
},

button:{
    marginTop:30,
    height:55,
    backgroundColor:"#007AFF",
    borderRadius:12,
    justifyContent:"center",
    alignItems:"center"
},

buttonText:{
    color:"#fff",
    fontWeight:"bold",
    fontSize:18
}

});