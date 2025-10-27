import { HStack, Pressable, Box } from "native-base";
import { Ionicons } from '@expo/vector-icons';
import { Platform } from 'react-native';

const Header = (props) => {
  const handleMenuPress = () => {
    if (Platform.OS === 'android' && props.drawer && props.drawer.current) {
      props.drawer.current.openDrawer();
    }
  };

  return (
    <HStack
      backgroundColor="#AA0002"
      justifyContent="space-between"
      px={4}
      py={3}
      pt={12}
      alignItems="center"
      safeAreaTop
    >
      <Pressable 
        onPress={handleMenuPress}
        p={2}
        _pressed={{
          opacity: 0.5
        }}
      >
        <Ionicons name="menu" size={28} color="white" />
      </Pressable>
      
      <HStack space={4} alignItems="center" justifyContent="center">
        <Pressable p={1} _pressed={{ opacity: 0.5 }}>
          <Ionicons name="logo-facebook" size={24} color="white" />
        </Pressable>
        <Pressable p={1} _pressed={{ opacity: 0.5 }}>
          <Ionicons name="logo-youtube" size={24} color="white" />
        </Pressable>
        <Pressable p={1} _pressed={{ opacity: 0.5 }}>
          <Ionicons name="logo-twitter" size={24} color="white" />
        </Pressable>
        <Pressable p={1} _pressed={{ opacity: 0.5 }}>
          <Ionicons name="search" size={24} color="white" />
        </Pressable>
      </HStack>
    </HStack>
  );
};

export default Header;