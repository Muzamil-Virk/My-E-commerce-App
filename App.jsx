import { View, Text } from 'react-native';
import React, { useContext } from 'react';
import { NavigationContainer } from '@react-navigation/native';
import { createBottomTabNavigator } from '@react-navigation/bottom-tabs';
import AntDesign from 'react-native-vector-icons/AntDesign';
import Entypo from 'react-native-vector-icons/Entypo';
import MaterialIcons from 'react-native-vector-icons/MaterialIcons';
import homeScreen from './src/screen/homeScreen';
import { createStackNavigator } from '@react-navigation/stack';
import ProductsDetails from './src/components/ProductsDetails';
import cartScreen from './src/screen/cartScreen';
import { CartContext, CartProvider } from './src/context/CartContext';
import { hp, wp } from './src/enusm/styleGuide';

const Tab = createBottomTabNavigator();
const Stack = createStackNavigator();

function Home() {
  return (
    <View style={{ flex: 1, justifyContent: 'center', alignItems: 'center' }}>
      <Text>Home</Text>
    </View>
  );
}

const MyStackHome = () => {
  return (
    <Stack.Navigator
      screenOptions={{ headerShown: false }}
      // initialRouteName=" PRODUCT_DETAILS"
    >
      <Stack.Screen name="home" component={homeScreen} />
      <Stack.Screen name="PRODUCT_DETAILS" component={ProductsDetails} />
    </Stack.Navigator>
  );
};

const App = () => {
  return (
    <CartProvider>
      <NavigationContainer>
        <Tab.Navigator
          screenOptions={({ route }) => ({
            headerShown: false,
            tabBarShowLabel: false,
            tabBarActiveTintColor: '#E55B5B',
            tabBarInactiveTintColor: '#C0C0C0',
          })}
        >
          <Tab.Screen
            name="HOME_STACK"
            component={MyStackHome}
            options={{
              tabBarIcon: ({ size, color }) => {
                return <Entypo name={'home'} size={size} color={color} />;
              },
            }}
          />
          {/* <Tab.Screen
          name="Reorder"
          component={Home}
          options={{
            tabBarIcon: ({ size, color }) => {
              return <Entypo name={"home"} size={size} color={color} />;
            },
          }}
        /> */}
          <Tab.Screen
            name="Cart"
            component={cartScreen}
            options={{
              tabBarIcon: ({ size, color }) => {
                const { carts } = useContext(CartContext);
                return (
                  <View style={{ position: 'relative' }}>
                    <MaterialIcons
                      name={'shopping-cart'}
                      size={size}
                      color={color}
                    />
                    <View
                      style={{
                        right: wp(-0.8),
                        bottom: hp(2.7),
                        height: hp(1.7),
                        width: wp(3.7),
                        borderRadius: wp(1.8),
                        backgroundColor: color,
                        alignItems: 'center',
                        justifyContent: 'center',
                        position: 'absolute',
                      }}
                    >
                      <Text
                        style={{
                          color: '#FFFFFF',
                          fontSize: wp(2.67),
                          fontWeight: '500',
                        }}
                      >
                        {carts?.length}
                      </Text>
                    </View>
                  </View>
                );
              },
            }}
          />
          {/* <Tab.Screen
          name="Profile"
          component={Home}
          options={{
            tabBarIcon: ({ size, color }) => {
              return <Entypo name={"home"} size={size} color={color} />;
            },
          }}
        /> */}
        </Tab.Navigator>
      </NavigationContainer>
    </CartProvider>
  );
};

export default App;
