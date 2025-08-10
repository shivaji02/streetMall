import React, { useEffect, useState, useCallback, useMemo } from 'react';
import {
  View,
  Text,
  FlatList,
  StyleSheet,
  Alert,
  RefreshControl,
  StatusBar,
  SafeAreaView,
  TouchableOpacity,
} from 'react-native';
import { useNavigation } from '@react-navigation/native';
import { StackNavigationProp } from '@react-navigation/stack';
import { RootStackParamList, Merchant } from '../types';
import { useAppStore } from '../store/appStore';
import { MerchantAPI } from '../api/merchantAPI';
import { authAPI } from '../api/authAPI';
import { colors, fontSizes, spacing } from '../theme';
import { SCREEN_NAMES } from '../constants';
import { MerchantCard } from '../components/MerchantCard';
import { SearchInput } from '../components/SearchInput';
import { CategoryFilter } from '../components/CategoryFilter';
import { Button } from '../components/Button';

type NavigationProp = StackNavigationProp<RootStackParamList, 'MerchantList'>;

const MerchantListScreen: React.FC = () => {
  const navigation = useNavigation<NavigationProp>();
  const {
    merchants,
    setMerchants,
    searchQuery,
    setSearchQuery,
    userLocation,
    isLoading,
    setIsLoading,
    error,
    setError,
    clearError,
    user,
    setUser,
  } = useAppStore();

  const [refreshing, setRefreshing] = useState(false);
  const [selectedCategory, setSelectedCategory] = useState<string | null>(null);

  // Extract unique categories from merchants
  const availableCategories = useMemo(() => {
    const categories = Array.from(new Set(merchants.map(merchant => merchant.category)));
    return categories.sort();
  }, [merchants]);

  // Filter merchants based on search query and selected category
  const filteredMerchants = useMemo(() => {
    let filtered = merchants;

    // Filter by search query
    if (searchQuery.trim()) {
      const query = searchQuery.toLowerCase();
      filtered = filtered.filter(merchant =>
        merchant.name.toLowerCase().includes(query) ||
        merchant.description.toLowerCase().includes(query) ||
        merchant.category.toLowerCase().includes(query) ||
        merchant.address.toLowerCase().includes(query)
      );
    }

    // Filter by category
    if (selectedCategory) {
      filtered = filtered.filter(merchant => merchant.category === selectedCategory);
    }

    return filtered;
  }, [merchants, searchQuery, selectedCategory]);

  const loadMerchants = useCallback(async () => {
    console.log('🏪 Loading merchants...');
    
    setIsLoading(true);
    clearError();

    try {
      const response = await MerchantAPI.getMerchants({
        location: userLocation || undefined,
        query: searchQuery || undefined,
      });

      if (response.success) {
        console.log('✅ Loaded', response.data.length, 'merchants');
        setMerchants(response.data);
      } else {
        console.error('❌ Failed to load merchants:', response.error);
        setError(response.error || 'Unable to load merchants');
      }
    } catch (err: any) {
      console.error('💥 Exception loading merchants:', err);
      
      // Check if it's a network error
      if (err?.isNetworkError || err?.code === 'NETWORK_ERROR' || err?.message?.includes('Network Error')) {
        setError('No internet connection. Using offline data.');
      } else if (err?.isTimeout || err?.code === 'ECONNABORTED') {
        setError('Server not responding. Using offline data.');
      } else {
        setError('Unable to load merchants. Using offline data.');
      }
    } finally {
      setIsLoading(false);
    }
  }, [userLocation, searchQuery, setIsLoading, clearError, setMerchants, setError]);

  useEffect(() => {
    console.log('🏪 MerchantListScreen mounted');
    console.log('📊 Current merchants count:', merchants.length);
    console.log('🔍 Current search query:', searchQuery);
    console.log('📍 User location:', userLocation);
    
    loadMerchants();
  }, [loadMerchants, merchants.length, searchQuery, userLocation]);

  const onRefresh = async () => {
    setRefreshing(true);
    await loadMerchants();
    setRefreshing(false);
  };

  const handleSearch = async () => {
    if (searchQuery.trim()) {
      await loadMerchants();
    }
  };

  const handleCategorySelect = (category: string | null) => {
    setSelectedCategory(category);
  };

  const handleMerchantPress = (merchant: Merchant) => {
    navigation.navigate(SCREEN_NAMES.MERCHANT_DETAIL, { merchantId: merchant.id });
  };

  const handleLogout = async () => {
    Alert.alert(
      'Logout',
      'Are you sure you want to logout?',
      [
        { text: 'Cancel', style: 'cancel' },
        {
          text: 'Logout',
          style: 'destructive',
          onPress: async () => {
            try {
              await authAPI.logout();
              setUser(null);
              console.log('✅ User logged out successfully');
              
              // Navigate to login and reset navigation stack
              navigation.reset({
                index: 0,
                routes: [{ name: SCREEN_NAMES.LOGIN }],
              });
            } catch (logoutError) {
              console.error('❌ Logout error:', logoutError);
              Alert.alert('Error', 'Failed to logout. Please try again.');
            }
          },
        },
      ]
    );
  };

  const renderMerchant = ({ item }: { item: Merchant }) => (
    <MerchantCard merchant={item} onPress={handleMerchantPress} />
  );

  if (error) {
    console.log('❌ Showing error alert:', error);
    Alert.alert('Error', error, [{ text: 'OK', onPress: clearError }]);
  }

  console.log('🎨 MerchantListScreen render state:');
  console.log('  - merchants:', merchants.length);
  console.log('  - isLoading:', isLoading);
  console.log('  - error:', error);

  return (
    <SafeAreaView style={styles.container}>
      <StatusBar backgroundColor={colors.primary} barStyle="light-content" />
      
      <View style={styles.header}>
        <View style={styles.headerContent}>
          <View>
            <Text style={styles.headerTitle}>Welcome, {user?.name || 'User'}!</Text>
            <Text style={styles.headerSubtitle}>
              Find great places near you
            </Text>
          </View>
          <View style={styles.headerButtons}>
            <TouchableOpacity 
              style={[styles.headerButton, styles.logoutButton]}
              onPress={handleLogout}
            >
              <Text style={[styles.headerButtonText, { color: colors.error }]}>Logout</Text>
            </TouchableOpacity>
          </View>
        </View>
      </View>

      <View style={styles.searchContainer}>
        <SearchInput
          placeholder="Search merchants..."
          value={searchQuery}
          onChangeText={setSearchQuery}
          onSubmitEditing={handleSearch}
          returnKeyType="search"
        />
      </View>

      {/* Category Filter */}
      {availableCategories.length > 0 && (
        <CategoryFilter
          categories={availableCategories}
          selectedCategory={selectedCategory}
          onCategorySelect={handleCategorySelect}
        />
      )}

      {/* Results Count */}
      {!isLoading && merchants.length > 0 && (
        <View style={styles.resultsCountContainer}>
          <Text style={styles.resultsCountText}>
            {filteredMerchants.length === merchants.length 
              ? `${filteredMerchants.length} merchants found`
              : `${filteredMerchants.length} of ${merchants.length} merchants`
            }
            {selectedCategory && ` in ${selectedCategory}`}
          </Text>
        </View>
      )}

      <FlatList
        data={filteredMerchants}
        renderItem={renderMerchant}
        keyExtractor={(item) => item.id}
        contentContainerStyle={styles.listContainer}
        refreshControl={
          <RefreshControl 
            refreshing={refreshing} 
            onRefresh={onRefresh}
            colors={[colors.primary]}
            tintColor={colors.primary}
          />
        }
        ListEmptyComponent={
          <View style={styles.emptyContainer}>
            {isLoading ? (
              <View style={styles.loadingContainer}>
                <Text style={styles.loadingText}>🔍 Finding merchants...</Text>
              </View>
            ) : (
              <View style={styles.emptyStateContainer}>
                <Text style={styles.emptyIcon}>
                  🏪
                </Text>
                <Text style={styles.emptyTitle}>
                  {selectedCategory || searchQuery.trim() 
                    ? 'No merchants match your criteria' 
                    : 'No merchants found'
                  }
                </Text>
                <Text style={styles.emptySubtitle}>
                  {selectedCategory || searchQuery.trim() 
                    ? 'Try adjusting your filters or search terms'
                    : 'Try adjusting your search or check your location'
                  }
                </Text>
                <Button
                  title={selectedCategory || searchQuery.trim() ? "Clear Filters" : "Retry"}
                  onPress={() => {
                    if (selectedCategory || searchQuery.trim()) {
                      setSelectedCategory(null);
                      setSearchQuery('');
                    } else {
                      loadMerchants();
                    }
                  }}
                  variant="outline"
                  style={styles.retryButton}
                />
              </View>
            )}
          </View>
        }
        showsVerticalScrollIndicator={false}
      />
    </SafeAreaView>
  );
};

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: colors.background,
  },
  header: {
    backgroundColor: colors.primary,
    paddingHorizontal: spacing.lg,
    paddingVertical: spacing.xl,
    paddingBottom: spacing.lg,
  },
  headerContent: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
  },
  headerButtons: {
    flexDirection: 'row',
    gap: spacing.xs,
  },
  headerTitle: {
    fontSize: fontSizes['3xl'],
    fontWeight: '700',
    color: colors.surface,
    marginBottom: spacing.xs,
  },
  headerSubtitle: {
    fontSize: fontSizes.md,
    color: colors.surface,
    opacity: 0.8,
  },
  headerButton: {
    paddingHorizontal: spacing.md,
    paddingVertical: spacing.sm,
    borderRadius: 8,
  },
  loginButton: {
    backgroundColor: colors.surface,
  },
  firebaseButton: {
    backgroundColor: 'rgba(255, 255, 255, 0.2)',
    borderWidth: 1,
    borderColor: colors.surface,
  },
  iconsButton: {
    backgroundColor: 'rgba(255, 255, 255, 0.2)',
    borderWidth: 1,
    borderColor: colors.surface,
  },
  themeButton: {
    backgroundColor: 'rgba(255, 255, 255, 0.2)',
    borderWidth: 1,
    borderColor: colors.surface,
  },
  headerButtonText: {
    fontSize: fontSizes.sm,
    fontWeight: '600',
  },
  searchContainer: {
    paddingHorizontal: spacing.lg,
    paddingVertical: spacing.md,
    backgroundColor: colors.background,
  },
  resultsCountContainer: {
    paddingHorizontal: spacing.lg,
    paddingBottom: spacing.sm,
  },
  resultsCountText: {
    fontSize: fontSizes.sm,
    color: colors.textSecondary,
    fontWeight: '500',
  },
  listContainer: {
    paddingHorizontal: spacing.lg,
    paddingBottom: spacing.xl,
  },
  emptyContainer: {
    flex: 1,
    justifyContent: 'center',
    alignItems: 'center',
    paddingVertical: spacing.xxxl,
  },
  loadingContainer: {
    alignItems: 'center',
  },
  loadingText: {
    fontSize: fontSizes.md,
    color: colors.textSecondary,
    textAlign: 'center',
    marginTop: spacing.md,
  },
  emptyStateContainer: {
    alignItems: 'center',
    paddingHorizontal: spacing.xl,
  },
  emptyIcon: {
    fontSize: 64,
    marginBottom: spacing.lg,
    opacity: 0.5,
  },
  emptyTitle: {
    fontSize: fontSizes.xl,
    fontWeight: '700',
    color: colors.text,
    marginBottom: spacing.sm,
    textAlign: 'center',
  },
  emptySubtitle: {
    fontSize: fontSizes.md,
    color: colors.textSecondary,
    textAlign: 'center',
    lineHeight: 22,
    marginBottom: spacing.xl,
  },
  retryButton: {
    minWidth: 120,
  },
  logoutButton: {
    borderColor: colors.error,
  },
});

export default MerchantListScreen;
