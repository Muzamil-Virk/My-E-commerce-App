import { StyleSheet, Text, TouchableOpacity, View } from 'react-native';
import React from 'react';
import { hp, wp } from '../../enusm/styleGuide';

const Category = ({ item, selector, setSelector }) => {
  return (
    <View style={{}}>
      <TouchableOpacity onPress={() => setSelector(item)}>
        <Text
          style={[
            styles.categoryText,

            selector === item && {
              backgroundColor: '#E96E6E',
              color: '#FFFFFF',
            },
          ]}
        >
          {item}
        </Text>
      </TouchableOpacity>
    </View>
  );
};

export default Category;

const styles = StyleSheet.create({
  categoryText: {
    fontSize: wp(4),
    fontWeight: '600',
    color: '#938F8F',
    textAlign: 'center',
    paddingHorizontal: 20,
    paddingVertical: 10,
    marginHorizontal: wp(2),
    backgroundColor: '#DFDCDC',
    borderRadius: 16,
  },
});
