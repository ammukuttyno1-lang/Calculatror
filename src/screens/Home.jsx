// import { NavigationContainer } from "@react-navigation/native";
// import { View,Text,StyleSheet,Image,TouchableOpacity } from "react-native";
// const Home=({navigation})=>{
//     return(
//         <View style={styles.cointainer}>
                        
// <TouchableOpacity onPress={()=>navigation.navigate("Nivigation")}>


//                   <Text style={styles.Text}>open calculator</Text>

// </TouchableOpacity>
           
//         </View>
//     )
// }
// export default Home
// const styles=StyleSheet.create(
//     {
//         cointainer:{
//             backgroundColor:"red",
//             flex:1,
//             justifyContent:"center"

//         },
//         Text:{
//             color:"#fff",
//             fontSize:20,
//             fontWeight:500
//         }
//     }
// )

import { View, Text, StyleSheet, TouchableOpacity } from "react-native";

const Home = ({ navigation }) => {
  return (
    <View style={styles.container}>
      
      {/* Title */}
      <Text style={styles.title}>My Calculator App</Text>

      {/* Button */}
      <TouchableOpacity
        style={styles.button}
        onPress={() => navigation.navigate("Nivigation")}
      >
        <Text style={styles.buttonText}>Start Calculation</Text>
      </TouchableOpacity>

    </View>
  );
};

export default Home;

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: "#1e1e2f",
    justifyContent: "center",
    alignItems: "center",
  },

  title: {
    fontSize: 28,
    color: "#fff",
    marginBottom: 40,
    fontWeight: "bold",
  },

  button: {
    backgroundColor: "#ff7a00",
    paddingVertical: 15,
    paddingHorizontal: 30,
    borderRadius: 25,
    elevation: 5,
  },

  buttonText: {
    color: "#fff",
    fontSize: 18,
    fontWeight: "600",
  },
});

