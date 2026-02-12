import {
  Image,
  ScrollView,
  StyleSheet,
  Text,
  TouchableOpacity,
  View,
} from 'react-native';
import React, { useContext, useState } from 'react';
import LinearGradient from 'react-native-linear-gradient';
import Headerss from '../Headerss';
import { hp, wp } from '../../enusm/styleGuide';
import { useNavigation, useRoute } from '@react-navigation/native';
import { CartContext } from '../../context/CartContext';

const imageUrl =
  'https://res.cloudinary.com/dlc5c1ycl/image/upload/v1710567613/vulb5bckiruhpzt2v8ec.png';

const ProductsDetails = () => {
  const [selectedSize, setSelectedSize] = useState("");
  const sizes = ['S', 'M', 'L', 'XL'];
  const colorsArray = [
    '#91A1B0',
    '#B11D1D',
    '#1F44A3',
    '#9F632A',
    '#1D752B',
    '#000000',
  ];
  const navigation = useNavigation();
  const { addToCart } = useContext(CartContext);
  const [selectedColor, setSelectedColor] = useState('#91A1B0');
  const route = useRoute();
  const item = route.params.item;
  const handleAddToCart = item => {
    item.size = selectedSize;
    item.color = selectedColor;
    addToCart(item);
    navigation.navigate('Cart');
  };
  return (
    <ScrollView>
      <LinearGradient
        colors={['#fae7ebff', '#f3ebedff']}
        style={styles.container}
      >
        <View style={{ padding: 25 }}>
          <Headerss  />
        </View>
        <Image source={{ uri: item.image }} style={styles.imageCover} />
        <View style={styles.contentContainer}>
          <Text style={styles.title}>{item.title}</Text>
          <Text style={styles.price}>${item.price}</Text>
        </View>

        <Text style={styles.sizeText}>Size</Text>
        <View style={styles.sizeContainer}>
          {sizes.map(size => (
            <TouchableOpacity
              key={size}
              onPress={() => setSelectedSize(size)}
              style={[
                styles.box,
                // { backgroundColor: selectedSize === size ? 'red' : 'white' },
              ]}
            >
              <Text
                style={{
                  color: selectedSize === size ? '#E55B5B' : '#444444',
                  fontWeight: '500',
                  fontSize: wp(4.2),
                }}
              >
                {size}
              </Text>
            </TouchableOpacity>
          ))}
        </View>
        <Text style={styles.sizeText}>Colors</Text>
        <View style={styles.colorContainer}>
          {colorsArray.map((color, index) => {
            return (
              <TouchableOpacity
                key={index}
                onPress={() => setSelectedColor(color)}
              >
                <View
                  style={[
                    styles.borderColorCircle,
                    selectedColor === color && {
                      borderColor: color,
                      borderWidth: wp(0.55),
                      borderRadius: wp(6.7),
                    },
                  ]}
                >
                  <View
                    style={[styles.colorCircle, { backgroundColor: color }]}
                  ></View>
                </View>
              </TouchableOpacity>
            );
          })}
        </View>

        <View>
          <TouchableOpacity
            style={styles.button}
            onPress={() => {
              handleAddToCart(item);
            }}
          >
            <Text style={styles.buttonText}>Add to Cart</Text>
          </TouchableOpacity>
        </View>
      </LinearGradient>
    </ScrollView>
  );
};

export default ProductsDetails;

const styles = StyleSheet.create({
  container: {
    flex: 1,
  },
  imageCover: {
    width: wp(90),
    height: hp(50),
    alignSelf: 'center',
    resizeMode: 'contain',
  },

  contentContainer: {
    flexDirection: 'row',
    width: wp(85),
    justifyContent: 'space-between',
    alignSelf: 'center',
    marginTop: wp(4),
  },

  title: {
    fontWeight: '600',
    fontSize: wp(4.8),
    lineHeight: wp(4.8),
    color: '#444444',
  },
  price: {
    fontWeight: '500',
    fontSize: wp(4.8),
    color: '#4D4C4C',
  },
  sizeText: {
    fontWeight: '500',
    fontSize: wp(4.8),
    marginLeft: wp(7),
    color: '#444444',
    top: hp(3.5),
  },
  sizeContainer: {
    flexDirection: 'row',
    justifyContent: 'space-around',
    marginTop: hp(5),
    width: wp(45),
    marginLeft: wp(8),
  },
  box: {
    width: wp(8),
    height: hp(4),
    backgroundColor: '#FFFFFF',
    borderRadius: 20,
    alignItems: 'center',
    justifyContent: 'center',
  },

  touchStyle: {
    width: wp(8),
    height: hp(4),
    backgroundColor: '#FFFFFF',
    borderRadius: 20,
    alignItems: 'center',
    justifyContent: 'center',
  },
  colorContainer: {
    flexDirection: 'row',
    justifyContent: 'space-around',
    marginTop: hp(5),
    width: wp(70),
    marginLeft: wp(6.5),
  },
  borderColorCircle: {
    width: wp(10),
    height: wp(10),
    borderRadius: wp(5),
    marginHorizontal: wp(1),
    padding: wp(0.8),
  },
  colorCircle: {
    flex: 1,
    borderRadius: wp(19),
  },

  button: {
    backgroundColor: '#E96E6E',
    height: hp(6.5),
    width: wp(90),
    alignSelf: 'center',
    alignItems: 'center',
    justifyContent: 'center',
    borderRadius: wp(5.5),
    marginTop: hp(3.5),
    marginBottom: hp(8),
  },
  buttonText: {
    fontSize: wp(6),
    color: '#FFFFFF',
    fontWeight: '600',
  },
});
