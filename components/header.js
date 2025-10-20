import { View, TouchableOpacity, StyleSheet } from "react-native";
import { Ionicons } from '@expo/vector-icons';

const Header = ({ navigation }) => {
  return (
    <View style={styles.header}>
      <TouchableOpacity onPress={() => navigation.toggleDrawer()}>
        <Ionicons name="menu" size={24} color="white" />
      </TouchableOpacity>
      <View>
        <View style={styles.iconsView}>
          <Ionicons name="logo-facebook" size={20} color="white" style={styles.icons} />
          <Ionicons name="logo-youtube" size={20} color="white" style={styles.icons} />
          <Ionicons name="logo-twitter" size={20} color="white" style={styles.icons} />
          <Ionicons name="search" size={20} color="white" style={styles.icons} />
        </View>
      </View>
    </View>
  );
};

const styles = StyleSheet.create({
  header: {
    backgroundColor: "#AA0002",
    flexDirection: "row",
    justifyContent: "space-between",
    padding: 15,
    paddingTop: 40,
    alignItems: "center",
  },
  iconsView: {
    flexDirection: "row",
    alignItems: "center",
    justifyContent: "center",
  },
  icons: {
    marginLeft: 12,
  },
});

export default Header;