import React from 'react';
import {
  SafeAreaView,
  View,
  Text,
  StyleSheet,
  ScrollView,
  TextInput,
  Image,
  TouchableOpacity,
} from 'react-native';

export default function App() {
  const restaurants = [
    {
      name: 'Momo House',
      food: 'Buff Momo',
      price: 'Rs. 180',
      rating: '⭐ 4.8',
      time: '20 min',
      image:
        'https://images.unsplash.com/photo-1515003197210-e0cd71810b5f',
    },
    {
      name: 'Newa Kitchen',
      food: 'Dal Bhat Set',
      price: 'Rs. 350',
      rating: '⭐ 4.7',
      time: '25 min',
      image:
        'https://images.unsplash.com/photo-1546069901-ba9599a7e63c',
    },
    {
      name: 'Himalayan Cafe',
      food: 'Chicken Chowmein',
      price: 'Rs. 250',
      rating: '⭐ 4.6',
      time: '15 min',
      image:
        'https://images.unsplash.com/photo-1585032226651-759b368d7246',
    },
    {
      name: 'Pizza Hub',
      food: 'Cheese Pizza',
      price: 'Rs. 550',
      rating: '⭐ 4.5',
      time: '30 min',
      image:
        'https://images.unsplash.com/photo-1513104890138-7c749659a591',
    },
    {
      name: 'Burger Point',
      food: 'Chicken Burger',
      price: 'Rs. 280',
      rating: '⭐ 4.4',
      time: '18 min',
      image:
        'https://images.unsplash.com/photo-1568901346375-23c9450c58cd',
    },
    {
      name: 'Thakali Express',
      food: 'Thakali Set',
      price: 'Rs. 420',
      rating: '⭐ 4.9',
      time: '22 min',
      image:
        'https://images.unsplash.com/photo-1504674900247-0877df9cc836',
    },
  ];

  return (
    <SafeAreaView style={styles.safeContainer}>
      <ScrollView
        style={styles.container}
        contentContainerStyle={{ paddingBottom: 30 }}
        showsVerticalScrollIndicator={false}
      >
        {/* Header */}
        <View style={styles.header}>
          <Text style={styles.logo}>🍽 NepalEats</Text>
          <Text style={styles.tagline}>
            Fast & Reliable Food Delivery Across Nepal
          </Text>
        </View>

        {/* Search Bar */}
        <TextInput
          style={styles.searchBar}
          placeholder="Search food or restaurant..."
        />

        {/* Categories */}
        <Text style={styles.sectionTitle}>Food Categories</Text>

        <ScrollView
          horizontal
          showsHorizontalScrollIndicator={false}
          style={styles.categoryContainer}
        >
          <View style={styles.category}>
            <Text>🍜 Momo</Text>
          </View>

          <View style={styles.category}>
            <Text>🍛 Dal Bhat</Text>
          </View>

          <View style={styles.category}>
            <Text>🍝 Chowmein</Text>
          </View>

          <View style={styles.category}>
            <Text>🍔 Burger</Text>
          </View>

          <View style={styles.category}>
            <Text>🍕 Pizza</Text>
          </View>

          <View style={styles.category}>
            <Text>🥗 Salad</Text>
          </View>
        </ScrollView>

        {/* Popular Restaurants */}
        <Text style={styles.sectionTitle}>Popular Restaurants</Text>

        {restaurants.map((item, index) => (
          <View key={index} style={styles.card}>
            <Image
              source={{ uri: item.image }}
              style={styles.image}
            />

            <View style={styles.cardContent}>
              <Text style={styles.restaurantName}>
                {item.name}
              </Text>

              <Text style={styles.foodName}>
                {item.food}
              </Text>

              <View style={styles.infoRow}>
                <Text>{item.rating}</Text>
                <Text>🚚 {item.time}</Text>
              </View>

              <Text style={styles.price}>
                {item.price}
              </Text>

              <TouchableOpacity style={styles.orderButton}>
                <Text style={styles.buttonText}>
                  Order Now
                </Text>
              </TouchableOpacity>
            </View>
          </View>
        ))}
      </ScrollView>
    </SafeAreaView>
  );
}

const styles = StyleSheet.create({
  safeContainer: {
    flex: 1,
    backgroundColor: '#F5F5F5',
  },

  container: {
    flex: 1,
  },

  header: {
    backgroundColor: '#E53935',
    paddingTop: 20,
    paddingBottom: 25,
    paddingHorizontal: 20,
  },

  logo: {
    color: '#FFFFFF',
    fontSize: 30,
    fontWeight: 'bold',
  },

  tagline: {
    color: '#FFFFFF',
    marginTop: 5,
    fontSize: 14,
  },

  searchBar: {
    backgroundColor: '#FFFFFF',
    margin: 15,
    padding: 12,
    borderRadius: 10,
    fontSize: 16,
  },

  sectionTitle: {
    fontSize: 22,
    fontWeight: 'bold',
    marginHorizontal: 15,
    marginBottom: 10,
  },

  categoryContainer: {
    marginBottom: 15,
  },

  category: {
    backgroundColor: '#FFFFFF',
    paddingHorizontal: 18,
    paddingVertical: 12,
    borderRadius: 10,
    marginLeft: 15,
    marginBottom: 10,
  },

  card: {
    backgroundColor: '#FFFFFF',
    borderRadius: 15,
    marginHorizontal: 15,
    marginBottom: 20,
    overflow: 'hidden',
    elevation: 4,
  },

  image: {
    width: '100%',
    height: 200,
  },

  cardContent: {
    padding: 15,
  },

  restaurantName: {
    fontSize: 22,
    fontWeight: 'bold',
  },

  foodName: {
    color: '#666',
    marginTop: 5,
    fontSize: 16,
  },

  infoRow: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    marginTop: 10,
  },

  price: {
    color: '#E53935',
    fontWeight: 'bold',
    fontSize: 18,
    marginTop: 10,
  },

  orderButton: {
    backgroundColor: '#E53935',
    marginTop: 15,
    padding: 12,
    borderRadius: 8,
  },

  buttonText: {
    color: '#FFFFFF',
    textAlign: 'center',
    fontWeight: 'bold',
    fontSize: 16,
  },
});