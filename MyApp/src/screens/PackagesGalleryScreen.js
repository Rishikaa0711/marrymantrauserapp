import React, { useState } from 'react';
import {
  View,
  Text,
  TouchableOpacity,
  StyleSheet,
  ScrollView,
  Dimensions,
  StatusBar,
  FlatList,
} from 'react-native';
import { colors, typography, spacing } from '../theme';

const { width } = Dimensions.get('window');
const PACKAGE_CARD_WIDTH = width * 0.85;
const PACKAGE_CARD_HEIGHT = 180;

const PackagesGalleryScreen = ({ navigation, route }) => {
  const { formData } = route.params || {};
  const [loadedPackages, setLoadedPackages] = useState({
    low: 5,    // ₹5L - Already showing 5
    mid: 5,    // ₹7L - Already showing 5
    high: 5,   // ₹10L - Already showing 5
    premium: 5, // ₹15L+ - Already showing 5
  });

  // Mock package data grouped by price range
  const allPackages = {
    low: Array.from({ length: 20 }, (_, i) => ({
      id: `low-${i}`,
      title: `Budget Wedding Package ${i + 1}`,
      price: '₹5,00,000',
      thumbnail: '🎂',
      features: 'Catering • Photography • Venue',
    })),
    mid: Array.from({ length: 20 }, (_, i) => ({
      id: `mid-${i}`,
      title: `Premium Wedding Package ${i + 1}`,
      price: '₹7,50,000',
      thumbnail: '💍',
      features: 'Full Service • HD Photography • Live Band',
    })),
    high: Array.from({ length: 20 }, (_, i) => ({
      id: `high-${i}`,
      title: `Luxury Wedding Package ${i + 1}`,
      price: '₹10,00,000',
      thumbnail: '👑',
      features: 'Premium Service • Cinematic Video • Fireworks',
    })),
    premium: Array.from({ length: 20 }, (_, i) => ({
      id: `premium-${i}`,
      title: `Royal Wedding Package ${i + 1}`,
      price: '₹15,00,000',
      thumbnail: '🎩',
      features: 'Royal Treatment • All Services • Signature Events',
    })),
  };

  const handleLoadMore = (priceRange) => {
    setLoadedPackages(prev => ({
      ...prev,
      [priceRange]: prev[priceRange] + 5,
    }));
  };

  const handlePackagePress = (pkg) => {
    // Navigate to package detail screen
    navigation.navigate('PackageDetail', { package: pkg });
  };

  const renderPackageCard = ({ item }) => (
    <TouchableOpacity
      style={styles.packageCard}
      onPress={() => handlePackagePress(item)}
      activeOpacity={0.8}>
      {/* Thumbnail */}
      <View style={styles.thumbnailContainer}>
        <Text style={styles.thumbnail}>{item.thumbnail}</Text>
      </View>
      
      {/* Package Info */}
      <View style={styles.packageInfo}>
        <Text style={styles.packageTitle} numberOfLines={2} selectable={false}>{item.title}</Text>
        <Text style={styles.packagePrice} selectable={false}>{item.price}</Text>
        <Text style={styles.packageFeatures} numberOfLines={2} selectable={false}>{item.features}</Text>
      </View>
    </TouchableOpacity>
  );

  const renderPriceSection = (range, title, emoji) => {
    const currentPackages = allPackages[range].slice(0, loadedPackages[range]);
    const hasMore = loadedPackages[range] < allPackages[range].length;

    return (
      <View style={styles.priceSection}>
        {/* Section Header */}
        <View style={styles.sectionHeader}>
          <Text style={styles.sectionEmoji}>{emoji}</Text>
          <Text style={styles.sectionTitle} selectable={false}>{title}</Text>
        </View>

        {/* Horizontal Scroll of Packages */}
        <FlatList
          data={currentPackages}
          renderItem={renderPackageCard}
          keyExtractor={item => item.id}
          horizontal
          showsHorizontalScrollIndicator={false}
          contentContainerStyle={styles.packagesList}
          ItemSeparatorComponent={() => <View style={{ width: spacing.md }} />}
        />

        {/* Load More Button */}
        {hasMore && (
          <TouchableOpacity
            style={styles.loadMoreButton}
            onPress={() => handleLoadMore(range)}>
            <Text style={styles.loadMoreText} selectable={false}>
              Load More {title} Packages
            </Text>
          </TouchableOpacity>
        )}
      </View>
    );
  };

  return (
    <View style={styles.container}>
      <StatusBar barStyle="dark-content" backgroundColor={colors.background} />
      
      <ScrollView
        contentContainerStyle={styles.scrollContent}
        showsVerticalScrollIndicator={false}>
        
        {/* Header */}
        <View style={styles.header}>
          <TouchableOpacity style={styles.backButton} onPress={() => navigation.goBack()}>
            <Text style={styles.backIcon}>←</Text>
          </TouchableOpacity>
          
          <View style={styles.logoContainer}>
            <View style={styles.logoCircle}>
              <Text style={styles.logoText}>M</Text>
            </View>
            <Text style={styles.brandName}>MarryMantra</Text>
          </View>
        </View>

        {/* Main Content */}
        <View style={styles.content}>
          <Text style={styles.title}>Wedding Packages Gallery</Text>
          
          {/* Filter Info */}
          <View style={styles.filterInfo}>
            <Text style={styles.filterLabel} selectable={false}>
              Filtered for: {formData?.eventSide === 'bride' ? 'Bride' : 'Groom'} • 
              {formData?.guestCount ? ` ${formData.guestCount} guests` : ''} • 
              {formData?.weddingCity || 'All cities'}
            </Text>
          </View>

          {/* Price Range Sections */}
          {renderPriceSection('low', '₹5L Budget Packages', '💰')}
          {renderPriceSection('mid', '₹7.5L Premium Packages', '💍')}
          {renderPriceSection('high', '₹10L Luxury Packages', '👑')}
          {renderPriceSection('premium', '₹15L+ Royal Packages', '🎩')}
        </View>
      </ScrollView>

      {/* Bottom Navigation */}
      <View style={styles.bottomNav}>
        <TouchableOpacity style={styles.navItem}>
          <Text style={styles.navIcon}>🏠</Text>
          <Text style={styles.navLabel}>Home</Text>
        </TouchableOpacity>
        <TouchableOpacity style={[styles.navItem, styles.navItemActive]}>
          <Text style={styles.navIcon}>📦</Text>
          <Text style={[styles.navLabel, styles.navLabelActive]}>Packages</Text>
        </TouchableOpacity>
        <TouchableOpacity style={styles.navItem}>
          <Text style={styles.navIcon}>👤</Text>
          <Text style={styles.navLabel}>Profile</Text>
        </TouchableOpacity>
      </View>
    </View>
  );
};

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: colors.background,
  },
  scrollContent: {
    paddingHorizontal: spacing.lg,
    paddingVertical: spacing.xl,
  },
  header: {
    flexDirection: 'row',
    alignItems: 'center',
    marginBottom: spacing.xl,
  },
  backButton: {
    width: 40,
    height: 40,
    justifyContent: 'center',
    alignItems: 'center',
    marginRight: spacing.md,
  },
  backIcon: {
    fontSize: typography.fontSize.xl,
    color: colors.primary,
    fontWeight: typography.fontWeight.bold,
  },
  logoContainer: {
    flexDirection: 'row',
    alignItems: 'center',
  },
  logoCircle: {
    width: 40,
    height: 40,
    borderRadius: 20,
    backgroundColor: colors.primary,
    justifyContent: 'center',
    alignItems: 'center',
    marginRight: spacing.sm,
  },
  logoText: {
    fontSize: typography.fontSize.lg,
    fontWeight: typography.fontWeight.bold,
    color: colors.white,
  },
  brandName: {
    fontSize: typography.fontSize.lg,
    fontWeight: typography.fontWeight.bold,
    color: colors.primary,
  },
  content: {
    flex: 1,
  },
  title: {
    fontSize: typography.fontSize['2xl'],
    fontWeight: typography.fontWeight.bold,
    color: colors.black,
    marginBottom: spacing.md,
  },
  filterInfo: {
    backgroundColor: `${colors.primary}10`,
    borderRadius: 10,
    padding: spacing.sm,
    marginBottom: spacing.xl,
  },
  filterLabel: {
    fontSize: typography.fontSize.sm,
    color: colors.black,
  },
  priceSection: {
    marginBottom: spacing['2xl'],
  },
  sectionHeader: {
    flexDirection: 'row',
    alignItems: 'center',
    marginBottom: spacing.md,
  },
  sectionEmoji: {
    fontSize: typography.fontSize.xl,
    marginRight: spacing.sm,
  },
  sectionTitle: {
    fontSize: typography.fontSize.lg,
    fontWeight: typography.fontWeight.bold,
    color: colors.black,
  },
  packagesList: {
    paddingRight: spacing.lg,
  },
  packageCard: {
    width: PACKAGE_CARD_WIDTH,
    height: PACKAGE_CARD_HEIGHT,
    backgroundColor: colors.white,
    borderRadius: 12,
    overflow: 'hidden',
    borderWidth: 1,
    borderColor: colors.inputBorder,
    shadowColor: colors.shadow,
    shadowOffset: {
      width: 0,
      height: 2,
    },
    shadowOpacity: 0.1,
    shadowRadius: 4,
    elevation: 3,
  },
  thumbnailContainer: {
    height: 100,
    backgroundColor: colors.surface,
    justifyContent: 'center',
    alignItems: 'center',
  },
  thumbnail: {
    fontSize: typography.fontSize['3xl'],
  },
  packageInfo: {
    padding: spacing.sm,
  },
  packageTitle: {
    fontSize: typography.fontSize.sm,
    fontWeight: typography.fontWeight.bold,
    color: colors.black,
    marginBottom: spacing.xs,
  },
  packagePrice: {
    fontSize: typography.fontSize.base,
    fontWeight: typography.fontWeight.bold,
    color: colors.primary,
    marginBottom: spacing.xs,
  },
  packageFeatures: {
    fontSize: typography.fontSize.xs,
    color: colors.gray,
  },
  loadMoreButton: {
    backgroundColor: colors.primary,
    borderRadius: 20,
    paddingVertical: spacing.md,
    alignItems: 'center',
    marginTop: spacing.md,
  },
  loadMoreText: {
    color: colors.white,
    fontSize: typography.fontSize.base,
    fontWeight: typography.fontWeight.semibold,
  },
  bottomNav: {
    flexDirection: 'row',
    justifyContent: 'space-around',
    alignItems: 'center',
    paddingVertical: spacing.md,
    borderTopWidth: 1,
    borderTopColor: colors.inputBorder,
    backgroundColor: colors.background,
  },
  navItem: {
    alignItems: 'center',
    padding: spacing.sm,
  },
  navItemActive: {
    opacity: 1,
  },
  navIcon: {
    fontSize: typography.fontSize.lg,
    marginBottom: 4,
  },
  navLabel: {
    fontSize: typography.fontSize.xs,
    color: colors.gray,
  },
  navLabelActive: {
    color: colors.primary,
    fontWeight: typography.fontWeight.semibold,
  },
});

export default PackagesGalleryScreen;
