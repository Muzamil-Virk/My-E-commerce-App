import { Image, StyleSheet, Text, TouchableOpacity, View } from "react-native";
import React from "react";
import { hp, wp } from "../../enusm/styleGuide";
import { useNavigation } from "@react-navigation/native";

const Headerss = ({ isTrue }) => {
  const navigation = useNavigation();
  return (
    <View style={styles.container}>
      <TouchableOpacity
        onPress={() => navigation.goBack()}
        style={styles.iconViwe}
      >
        {isTrue ? (
          <Image
            source={require("../../assets/backIcon.png")}
            style={styles.icon}
          />
        ) : (
          <Image
            source={require("../../assets/headerIcon.png")}
            style={styles.icon}
          />
        )}
      </TouchableOpacity>

      {isTrue && <Text style={styles.text}>My Cart</Text>}

      <View>
        <Image
          source={require("../../assets/headerDp.png")}
          style={styles.dp}
        />
      </View>
    </View>
  );
};

export default Headerss;

const styles = StyleSheet.create({
  container: {
    justifyContent: "space-between",
    flexDirection: "row",
    alignItems: "center",
  },
  icon: {
    width: wp(6),
    height: hp(4),
    resizeMode: "center",
  },
  iconViwe: {
    width: wp(12),
    height: hp(6),
    justifyContent: "center",
    alignItems: "center",
    backgroundColor: "#FFFFFF",
    borderRadius: 22,
  },
  text: {
    fontSize: hp(3),
    fontWeight: "400",
    marginLeft: wp(7),
  },
  dp: {
    width: wp(12),
    height: hp(6),
    resizeMode: "center",
  },
});
