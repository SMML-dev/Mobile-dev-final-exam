import { View, Text, ScrollView, Image, TouchableOpacity, Dimensions, TextInput, ImageBackground, Alert } from 'react-native';
import { Stack, Link, router } from 'expo-router';
import { StatusBar } from 'expo-status-bar';
import { LinearGradient } from 'expo-linear-gradient';
import { FontAwesome } from '@expo/vector-icons';
import { useState } from 'react';
import { useCart } from '../../context/CartContext';

const { width } = Dimensions.get('window');

import { marketplaceService } from '../../services/marketplace';

const CATEGORIES = [
  { id: 'all', name: 'All', icon: 'th-large' },
  { id: 'seeds', name: 'Seeds', icon: 'leaf' },
  { id: 'fertilizer', name: 'Fertilizers', icon: 'flask' },
  { id: 'tools', name: 'Tools', icon: 'wrench' },
  { id: 'machinery', name: 'Machinery', icon: 'truck' },
];

export default function MarketplaceScreen() {
  const [searchQuery, setSearchQuery] = useState('');
  const [selectedCategory, setSelectedCategory] = useState('all');
  const { itemCount } = useCart();

  // Filter Logic
  const allProducts = marketplaceService.getAll();
  const filteredProducts = allProducts.filter(product => {
    const matchesCategory = selectedCategory === 'all' || product.category === selectedCategory;
    const matchesSearch = product.name.toLowerCase().includes(searchQuery.toLowerCase()) ||
      product.category.toLowerCase().includes(searchQuery.toLowerCase());
    return matchesCategory && matchesSearch;
  });

  const handleCartPress = () => {
    router.push('/cart');
  };

  const handleBannerPress = () => {
    setSelectedCategory('tools');
    Alert.alert('Sale Applied', 'Viewing discounted tools and equipment.');
  };

  return (
    <View className="flex-1 bg-black">
      <Stack.Screen options={{ headerShown: false }} />
      <StatusBar style="light" />

      {/* HEADER & SEARCH */}
      <View className="px-6 pt-16 pb-6 bg-black z-10">
        <View className="flex-row justify-between items-center mb-6">
          <Text className="text-white text-3xl font-bold">Marketplace</Text>
          <TouchableOpacity
            onPress={handleCartPress}
            className="bg-white/10 p-3 rounded-full border border-white/10 active:bg-lime-500/20 relative"
          >
            <FontAwesome name="shopping-cart" size={20} color="white" />
            {itemCount > 0 && (
              <View className="absolute top-0 right-0 bg-red-500 w-4 h-4 rounded-full items-center justify-center border border-black">
                <Text className="text-white text-[10px] font-bold">{itemCount}</Text>
              </View>
            )}
          </TouchableOpacity>
        </View>

        {/* Search Bar */}
        <View className="flex-row items-center bg-white/10 rounded-2xl px-4 py-3 border border-white/10">
          <FontAwesome name="search" size={18} color="#9ca3af" />
          <TextInput
            placeholder="Search seeds, tools, equipment..."
            placeholderTextColor="#9ca3af"
            className="flex-1 ml-3 text-white font-medium"
            value={searchQuery}
            onChangeText={setSearchQuery}
          />
          {searchQuery.length > 0 && (
            <TouchableOpacity onPress={() => setSearchQuery('')}>
              <FontAwesome name="times-circle" size={16} color="#6b7280" />
            </TouchableOpacity>
          )}
        </View>
      </View>

      <ScrollView className="flex-1" showsVerticalScrollIndicator={false}>

        {/* CATEGORIES */}
        <ScrollView horizontal showsHorizontalScrollIndicator={false} className="px-6 mb-8">
          {CATEGORIES.map((cat) => (
            <TouchableOpacity
              key={cat.id}
              onPress={() => setSelectedCategory(cat.id)}
              className="mr-4 items-center gap-2"
            >
              <View className={`w-16 h-16 rounded-2xl items-center justify-center border ${selectedCategory === cat.id ? 'bg-lime-500 border-lime-500' : 'bg-white/5 border-white/10'}`}>
                <FontAwesome name={cat.icon as any} size={24} color={selectedCategory === cat.id ? 'black' : '#84cc16'} />
              </View>
              <Text className={`text-xs font-medium ${selectedCategory === cat.id ? 'text-lime-500' : 'text-gray-400'}`}>{cat.name}</Text>
            </TouchableOpacity>
          ))}
        </ScrollView>

        {/* FEATURED PROMO */}
        <TouchableOpacity activeOpacity={0.9} onPress={handleBannerPress} className="px-6 mb-8">
          <View className="h-48 rounded-3xl overflow-hidden relative">
            <ImageBackground
              source={{ uri: 'https://images.unsplash.com/photo-1595333333458-7c87c8052d9b?q=80&w=1000&auto=format&fit=crop' }}
              className="w-full h-full"
              resizeMode="cover"
            >
              <LinearGradient
                colors={['rgba(0,0,0,0.1)', 'rgba(0,0,0,0.8)']}
                className="absolute inset-0 justify-end p-6"
              >
                <View className="bg-amber-500/90 self-start px-3 py-1 rounded-full mb-2">
                  <Text className="text-black font-bold text-xs uppercase">Sale</Text>
                </View>
                <Text className="text-white text-2xl font-bold mb-1">Harvest Season Sale</Text>
                <Text className="text-gray-200 text-sm">Tap to view tools up to 30% off</Text>
              </LinearGradient>
            </ImageBackground>
          </View>
        </TouchableOpacity>

        {/* PRODUCT GRID */}
        <View className="px-6 mb-24">
          <View className="flex-row justify-between items-center mb-4">
            <Text className="text-white text-xl font-bold">
              {selectedCategory === 'all' ? 'Popular Products' : `${CATEGORIES.find(c => c.id === selectedCategory)?.name}`}
            </Text>
            <TouchableOpacity onPress={() => router.push('/market/trending')}>
              <Text className="text-lime-400 font-bold text-sm">See All</Text>
            </TouchableOpacity>
          </View>

          {filteredProducts.length === 0 ? (
            <View className="items-center justify-center py-10">
              <FontAwesome name="search" size={40} color="#334155" />
              <Text className="text-gray-500 mt-4">No products found.</Text>
              <TouchableOpacity onPress={() => { setSelectedCategory('all'); setSearchQuery(''); }}>
                <Text className="text-lime-500 font-bold mt-2">Clear filters</Text>
              </TouchableOpacity>
            </View>
          ) : (
            <View className="flex-row flex-wrap justify-between gap-y-6">
              {filteredProducts.map((product) => (
                <ProductCard key={product.id} product={product} />
              ))}
            </View>
          )}
        </View>

      </ScrollView>
    </View>
  );
}

function ProductCard({ product }: { product: any }) {
  const cardWidth = (width - 48 - 14) / 2; // (Screen - Padding - Gap) / 2

  return (
    <Link href={`/product/${product.id}`} asChild>
      <TouchableOpacity
        style={{ width: cardWidth }}
        className="bg-white/5 border border-white/10 rounded-2xl overflow-hidden active:scale-[0.98] transition-all"
      >
        <View className="h-32 w-full relative">
          <Image source={{ uri: product.image }} className="w-full h-full" resizeMode="cover" />
          <View className="absolute top-2 right-2 bg-black/60 px-2 py-1 rounded-lg backdrop-blur-sm">
            <View className="flex-row items-center space-x-1">
              <FontAwesome name="star" size={10} color="#fbbf24" />
              <Text className="text-white text-xs font-bold">{product.rating}</Text>
            </View>
          </View>
        </View>

        <View className="p-3">
          <Text className="text-gray-400 text-xs mb-1 uppercase tracking-wide opacity-70">{product.category}</Text>
          <Text className="text-white font-bold text-sm mb-1 leading-5" numberOfLines={2}>{product.name}</Text>
          <Text className="text-gray-500 text-xs mb-3">by {product.vendor}</Text>

          <View className="flex-row items-center justify-between">
            <Text className="text-lime-400 font-bold text-sm">{product.price}</Text>
            <View className="bg-lime-500/20 p-2 rounded-full">
              <FontAwesome name="plus" size={12} color="#84cc16" />
            </View>
          </View>
        </View>
      </TouchableOpacity>
    </Link>
  );
}
