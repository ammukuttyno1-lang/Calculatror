
// import { View,Text,StyleSheet,Image,TouchableOpacity } from "react-native";
// const Navi=()=>{
//   return(
//     <View style={styles.container}>

//       <Text style={styles.text}>hiii</Text>
//     </View>
//   )
// }
// export default Navi
// const styles=StyleSheet.create(
//   {
//     container:{
//       flex:1,
//       backgroundColor:"#30dd9b",
//       justifyContent:"center",
//     //   alignItems:"center"
//     },
//     text:{
//       fontSize:20,
//       color:"#ffff",
//       fontWeight:"900"

//     }
//   }
// )


import { View, Text, StyleSheet, TouchableOpacity } from "react-native";
import { useState } from "react";

const Navi = ({ navigation }) => {
  const [input, setInput] = useState("");

  const handlePress = (value) => {
    setInput(input + value);
  };

  const handleClear = () => {
    setInput("");
  };

  const handleEqual = () => {
    try {
      const result = eval(input).toString();
      setInput(result);
    } catch {
      setInput("Error");
    }
  };

  return (
    <View style={styles.container}>

      {/* 🔙 Go Back Button */}
      <TouchableOpacity onPress={() => navigation.goBack()} style={styles.backBtn}>
        <Text style={styles.backText}>← Back</Text>
      </TouchableOpacity>

      {/* Display */}
      <View style={styles.display}>
        <Text style={styles.displayText}>{input || "0"}</Text>
      </View>

      {/* Calculator Buttons */}
      <View style={styles.row}>
        <Btn title="7" onPress={handlePress} />
        <Btn title="8" onPress={handlePress} />
        <Btn title="9" onPress={handlePress} />
        <Btn title="/" onPress={handlePress} />
      </View>

      <View style={styles.row}>
        <Btn title="4" onPress={handlePress} />
        <Btn title="5" onPress={handlePress} />
        <Btn title="6" onPress={handlePress} />
        <Btn title="*" onPress={handlePress} />
      </View>

      <View style={styles.row}>
        <Btn title="1" onPress={handlePress} />
        <Btn title="2" onPress={handlePress} />
        <Btn title="3" onPress={handlePress} />
        <Btn title="-" onPress={handlePress} />
      </View>

      <View style={styles.row}>
        <Btn title="0" onPress={handlePress} />
        <Btn title="C" onPress={handleClear} />
        <Btn title="=" onPress={handleEqual} />
        <Btn title="+" onPress={handlePress} />
      </View>

    </View>
  );
};

const Btn = ({ title, onPress }) => (
  <TouchableOpacity style={styles.button} onPress={() => onPress(title)}>
    <Text style={styles.btnText}>{title}</Text>
  </TouchableOpacity>
);

export default Navi;

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: "#222",
    paddingTop: 50,
  },

  backBtn: {
    marginLeft: 15,
    marginBottom: 10,
  },

  backText: {
    color: "#fff",
    fontSize: 18,
  },

  display: {
    padding: 20,
    alignItems: "flex-end",
  },

  displayText: {
    color: "#fff",
    fontSize: 40,
  },

  row: {
    flexDirection: "row",
  },

  button: {
    flex: 1,
    padding: 20,
    backgroundColor: "#444",
    margin: 5,
    alignItems: "center",
    borderRadius: 10,
  },

  btnText: {
    color: "#fff",
    fontSize: 20,
  },
});