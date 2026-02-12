import { FlatList, StyleSheet, Text, TextInput, View } from 'react-native';
import React, { useState } from 'react';
import LinearGradient from 'react-native-linear-gradient';
import Headerss from '../../components/Headerss';
import { hp, wp } from '../../enusm/styleGuide';
import Fontisto from 'react-native-vector-icons/Fontisto';
import Category from '../../components/Category';
import ProductCart from '../../components/ProductCart';
import data from '../../data/data.json';

const categories = ['Trending Now', 'All', 'New', 'Mens', ' Womans'];
const homeScreen = () => {
  const [selector, setSelector] = useState('Trending Now');
  const [products, setProducts] = useState(data.products);
  return (
    <View>
      <LinearGradient
        colors={['#fae7ebff', '#f3ebedff']}
        style={styles.container}
      >
        <Headerss />
        <Text style={styles.matchText}>Match Your Style</Text>

        <View style={styles.inputcontainer}>
          <View style={styles.iconViwe}>
            <Fontisto name={'search'} size={22} color={'#C0C0C0'} />
          </View>
          <TextInput
            style={styles.textIput}
            placeholder="Search"
            placeholderTextColor={'#B6B6B6'}
          />
        </View>
        <View style={{ height: hp(8) }}>
          <FlatList
            data={categories}
            renderItem={({ item }) => (
              <Category
                item={item}
                selector={selector}
                setSelector={setSelector}
              />
            )}
            keyExtractor={item => item}
            horizontal={true}
            showsHorizontalScrollIndicator={false}
          />
        </View>

        <FlatList
          data={products}
          numColumns={2}
          showsVerticalScrollIndicator={false}
          keyExtractor={(item) => item.id}
          renderItem={({ item, index }) => <ProductCart item={item} />}
          contentContainerStyle={{ paddingBottom: hp(75) }}
        />
      </LinearGradient>
    </View>
  );
};

export default homeScreen;

const styles = StyleSheet.create({
  container: { padding: wp(6), paddingBottom: 15 },
  matchText: {
    fontSize: wp(5.5),
    fontWeight: '400',
    color: '#000000',
    marginTop: wp(6.5),
  },
  inputcontainer: {
    width: wp(90),
    height: hp(6),
    backgroundColor: '#FFFFFF',
    alignItems: 'center',
    flexDirection: 'row',
    borderRadius: 12,
    alignSelf: 'center',
    marginVertical: hp(3),
  },
  iconViwe: {
    marginHorizontal: wp(3),
  },
  textIput: { flex: 1 },
  contentContainer: {
    padding: wp(4),
    paddingBottom: hp(5),
  },
  row: {
    justifyContent: 'space-between',
    marginBottom: hp(2),
  },
});

