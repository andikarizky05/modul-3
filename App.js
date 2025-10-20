import { useRef, useState } from "react";
import { View, DrawerLayoutAndroid, Platform, Modal } from "react-native";
import { StatusBar } from "expo-status-bar";
import Header from "./components/header";
import Button from "./components/button";
import Separator from "./components/separator";
import List from "./screens/list";
import Article from "./screens/article";
// Functional Component
const App = () => {
  // State Declaration
  const [page, setPage] = useState("list");
  const [modalVisible, setModalVisible] = useState(false);
  const [selectedArticle, setSelectedArticle] = useState(null);
  // Ref Declaration
  const drawer = useRef(null);
  // Arrow Function inside Functional Component
  const changePage = (drawer, pageName) => {
    // Close Drawer
    drawer.current.closeDrawer();
    // Change state value
    setPage(pageName);
  };
  
  // Arrow Function to open modal
  const openModal = (article) => {
    setSelectedArticle(article);
    setModalVisible(true);
  };
  
  // Arrow Function to close modal
  const closeModal = () => {
    setModalVisible(false);
    setSelectedArticle(null);
  };
  
  // Arrow Function inside Functional Component
  const navigationView = () => (
    <View style={{ padding: 30, backgroundColor: "#222222", flex: 1 }}>
      <Button text="List" onPress={() => changePage(drawer, "list")} />
      <Separator height={30} />
      <Button text="Article" onPress={() => changePage(drawer, "article")} />
      <Separator height={30} />
      <Button text="Close" onPress={() => drawer.current.closeDrawer()} />
    </View>
  );
  return (
    <DrawerLayoutAndroid
      ref={drawer}
      drawerWidth={300}
      drawerPosition="left"
      renderNavigationView={navigationView}
    >
      <StatusBar style="light" backgroundColor="#AA0002" />
      <View style={{ flex: 1 }}>
        <Header drawer={drawer} />
        {page == "list" ? (
          <List onArticlePress={openModal} />
        ) : page == "article" ? (
          <Article />
        ) : null}
      </View>

      {/* Modal for Article Detail */}
      <Modal
        animationType="slide"
        transparent={false}
        visible={modalVisible}
        onRequestClose={closeModal}
      >
        <Article onClose={closeModal} articleData={selectedArticle} />
      </Modal>
    </DrawerLayoutAndroid>
  );
};
export default App;