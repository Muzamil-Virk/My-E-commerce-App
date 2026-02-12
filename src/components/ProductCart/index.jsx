import { Image, StyleSheet, Text, TouchableOpacity, View } from 'react-native';
import React, { useState } from 'react';
import { hp, wp } from '../../enusm/styleGuide';
import FontAwesome from 'react-native-vector-icons/FontAwesome';
import { useNavigation } from '@react-navigation/native';

const ProductCart = ({ item }) => {
  const [isLiked, setIsLiked] = useState(false);
  const navigation = useNavigation();
  return (
    <TouchableOpacity
      onPress={() => {
        navigation.navigate('PRODUCT_DETAILS', { item });
      }}
      style={styles.container}
    >
      <Image style={styles.happyGirl} source={{ uri: item.image }} />

      <View style={{ paddingHorizontal: wp(3) }}>
        <Text style={styles.titlt}>{item.title}</Text>
        <Text style={styles.price}>${item.price}</Text>
      </View>

      <TouchableOpacity
        onPress={() => setIsLiked(!isLiked)}
        style={styles.likedHeart}
      >
        {isLiked ? (
          <FontAwesome name="heart" size={20} color="#E55B5B" />
        ) : (
          <FontAwesome name="heart-o" size={20} color="#E55B5B" />
        )}
      </TouchableOpacity>
    </TouchableOpacity>
  );
};

export default ProductCart;

const styles = StyleSheet.create({
  container: {
    flex: 1,
    position: 'relative',
  },
  happyGirl: {
    width: wp(40.5),
    height: hp(32),

    borderRadius: wp(5.3),
    top: hp(3),
    alignSelf: 'center',
  },
  titlt: {
    fontSize: wp(4.8),
    color: '#444444',
    fontWeight: '500',
    marginTop: hp(4),
  },
  price: {
    fontSize: wp(4.8),
    color: '#9C9C9C',
    fontWeight: '500',
  },
  likedHeart: {
    width: wp(10),
    height: hp(5),
    backgroundColor: '#FFFFFF',
    borderRadius: wp(18),
    justifyContent: 'center',
    alignItems: 'center',
    position: 'absolute',
    top: hp(5),
    right: wp(3.9),
  },
});
