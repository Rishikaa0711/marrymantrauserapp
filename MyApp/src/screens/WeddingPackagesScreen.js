import React, { useState, useRef, useEffect } from 'react';
import {
  View,
  Text,
  TouchableOpacity,
  StyleSheet,
  Dimensions,
  StatusBar,
  Animated,
  ScrollView,
  Alert,
  Switch,
} from 'react-native';
import { colors, typography, spacing } from '../theme';

const { width, height } = Dimensions.get('window');

const WeddingPackagesScreen = ({ navigation, route }) => {
  const { formData } = route.params || {};
  const [selectedPackage, setSelectedPackage] = useState(null);
  const [isRecommended, setIsRecommended] = useState(true);
  const [isLoading, setIsLoading] = useState(false);

  // Mock package data - in real app, this would come from API based on filters
  const [packages, setPackages] = useState([
    {
      id: 'gold',
      name: 'Gold Wedding Package',
      price: '₹10,00,000',
      features: [
        'Bride Side Ceremonies',
        'Udaipur Wedding City',
        'Available Vendors',
      ],
      icon: '💍',
      isPopular: false,
      available: true,
    },
    {
      id: 'silver',
      name: 'Silver Celebration Package',
      price: '₹7,50,000',
      features: [
        '200-300 Guests',
        'Udaipur Wedding City',
        'Available Vendors',
      ],
      icon: '🎂',
      isPopular: true,
      available: true,
    },
    {
      id: 'bronze',
      name: 'Bronze Intimate Package',
      price: '₹3,00,000',
      features: [
        '200-300 Guests',
        'Udaipur Wedding City',
        'Available Vendors',
      ],
      icon: '🏛️',
      isPopular: false,
      available: true,
    },
  ]);

  const handlePackageSelect = (packageId) => {
    setSelectedPackage(packageId);
  };

  const handlePackagePress = (packageId) => {
    // Select the package and navigate to detail screen
    setSelectedPackage(packageId);
    const selectedPkg = packages.find(p => p.id === packageId);
    if (selectedPkg) {
      // Small delay to show selection feedback before navigation
      setTimeout(() => {
        navigation.navigate('PackageDetail', {
          package: selectedPkg,
          formData: formData,
        });
      }, 100);
    }
  };

  const handleTokenBooking = () => {
    if (!selectedPackage) {
      Alert.alert('Select Package', 'Please select a wedding package to proceed.');
      return;
    }

    setIsLoading(true);
    
    const selectedPkg = packages.find(p => p.id === selectedPackage);
    
    if (!selectedPkg) {
      setIsLoading(false);
      Alert.alert('Error', 'Selected package not found. Please try again.');
      return;
    }

    // Simulate token booking process
    setTimeout(() => {
      setIsLoading(false);
      
      try {
        // Navigate to photography assignment screen with package data
        navigation.navigate('PhotographyAssignment', { 
          formData: formData || {},
          selectedPackage: selectedPkg,
        });
        
        // Show success message after navigation
        setTimeout(() => {
          Alert.alert(
            'Token Booking Successful! 🎉',
            `₹5,000 token payment confirmed!\n\nNext Steps:\n• City Manager will visit within 3 days\n• Collect 20% advance payment\n• Assign local partners from ${formData?.weddingCity || 'Wedding City'}\n\nPackage: ${selectedPkg?.name || 'Selected Package'}`,
            [{ text: 'OK' }],
            { cancelable: false }
          );
        }, 500);
      } catch (error) {
        console.error('Navigation error:', error);
        Alert.alert(
          'Token Booking Successful! 🎉',
          `₹5,000 token payment confirmed!\n\nNext Steps:\n• City Manager will visit within 3 days\n• Collect 20% advance payment\n• Assign local partners from ${formData?.weddingCity || 'Wedding City'}\n\nPackage: ${selectedPkg?.name || 'Selected Package'}`,
          [
            {
              text: 'OK',
              onPress: () => {
                // Retry navigation
                navigation.navigate('PhotographyAssignment', { 
                  formData: formData || {},
                  selectedPackage: selectedPkg,
                });
              },
            },
          ],
          { cancelable: false }
        );
      }
    }, 1500);
  };

  return (
    <View style={styles.container}>
      <StatusBar barStyle="dark-content" backgroundColor={colors.background} />
      
      <ScrollView
        contentContainerStyle={styles.scrollContent}
        showsVerticalScrollIndicator={false}>
        
        {/* Header */}
        <View style={styles.header}>
          <Text style={styles.brandName}>MarryMantra</Text>
          
          <Text style={styles.title}>Tailored for your wedding!</Text>
          
          {/* Filter & Sort Section */}
          <View style={styles.filterSection}>
            <TouchableOpacity style={styles.filterButton}>
              <Text style={styles.filterButtonText} selectable={false}>Filter & Sort</Text>
            </TouchableOpacity>
            <Text style={styles.recommendedText}>Recommended</Text>
            <Switch
              value={isRecommended}
              onValueChange={setIsRecommended}
              trackColor={{ false: colors.inputBorder, true: colors.primary }}
              thumbColor={colors.white}
            />
          </View>
        </View>

        {/* Packages */}
        <View style={styles.packagesContainer}>
          {packages.map((pkg) => (
            <TouchableOpacity
              key={pkg.id}
              style={[
                styles.packageCard,
                selectedPackage === pkg.id && styles.packageCardSelected,
              ]}
              onPress={() => handlePackagePress(pkg.id)}
              activeOpacity={0.8}>
              
              <View style={styles.packageHeader}>
                <View style={styles.packageIconContainer}>
                  <Text style={styles.packageIcon}>{pkg.icon}</Text>
                </View>
                <View style={styles.packageInfo}>
                  <Text style={styles.packageName} selectable={false}>{pkg.name}</Text>
                </View>
                <Text style={styles.packagePrice} selectable={false}>{pkg.price}</Text>
              </View>
              
              <View style={styles.featuresContainer}>
                {pkg.features.map((feature, index) => (
                  <View key={index} style={styles.featureItem}>
                    <Text style={styles.bullet}>•</Text>
                    <Text style={styles.featureText} selectable={false}>{feature}</Text>
                  </View>
                ))}
              </View>
            </TouchableOpacity>
          ))}
        </View>

        {/* Token Booking Button */}
        <TouchableOpacity
          style={[
            styles.tokenBookingButton,
            !selectedPackage && styles.tokenBookingButtonDisabled,
          ]}
          onPress={handleTokenBooking}
          disabled={!selectedPackage || isLoading}>
          <Text style={styles.tokenBookingText} selectable={false}>
            {isLoading ? 'Processing...' : 'Book with ₹5,000 Token'}
          </Text>
        </TouchableOpacity>

        {/* Info Text */}
        <Text style={styles.infoText}>
          Your City Manager will visit to collect 20% advance
        </Text>
      </ScrollView>

      {/* Bottom Navigation */}
      <View style={styles.bottomNav}>
        <TouchableOpacity style={styles.navItem}>
          <Text style={styles.navIcon}>🏠</Text>
          <Text style={styles.navLabel}>Home</Text>
        </TouchableOpacity>
        <TouchableOpacity style={[styles.navItem, styles.navItemActive]}>
          <Text style={styles.navIcon}>✓</Text>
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
    flexGrow: 1,
    paddingHorizontal: spacing.xl,
    paddingVertical: spacing.xl,
  },
  header: {
    marginBottom: spacing.xl,
  },
  brandName: {
    fontSize: typography.fontSize.lg,
    fontWeight: typography.fontWeight.bold,
    color: colors.primary,
    textAlign: 'center',
    marginBottom: spacing.sm,
  },
  title: {
    fontSize: typography.fontSize['2xl'],
    fontWeight: typography.fontWeight.bold,
    color: colors.black,
    textAlign: 'center',
    marginBottom: spacing.lg,
  },
  filterSection: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'space-between',
    gap: spacing.md,
  },
  filterButton: {
    backgroundColor: colors.primary,
    paddingHorizontal: spacing.lg,
    paddingVertical: spacing.sm,
    borderRadius: 20,
  },
  filterButtonText: {
    color: colors.white,
    fontSize: typography.fontSize.sm,
    fontWeight: typography.fontWeight.semibold,
  },
  recommendedText: {
    fontSize: typography.fontSize.base,
    color: colors.black,
    fontWeight: typography.fontWeight.medium,
  },
  packagesContainer: {
    marginBottom: spacing.xl,
  },
  packageCard: {
    backgroundColor: colors.background,
    borderRadius: 15,
    padding: spacing.lg,
    borderWidth: 1.5,
    borderColor: colors.primary,
    marginBottom: spacing.lg,
    shadowColor: colors.shadow,
    shadowOffset: {
      width: 0,
      height: 2,
    },
    shadowOpacity: 0.1,
    shadowRadius: 4,
    elevation: 2,
  },
  packageCardSelected: {
    backgroundColor: `${colors.primary}08`,
    shadowOpacity: 0.2,
    shadowRadius: 8,
    elevation: 4,
  },
  packageHeader: {
    flexDirection: 'row',
    alignItems: 'center',
    marginBottom: spacing.md,
  },
  packageIconContainer: {
    width: 40,
    height: 40,
    justifyContent: 'center',
    alignItems: 'center',
    marginRight: spacing.md,
  },
  packageIcon: {
    fontSize: typography.fontSize.xl,
  },
  packageInfo: {
    flex: 1,
  },
  packageName: {
    fontSize: typography.fontSize.lg,
    fontWeight: typography.fontWeight.bold,
    color: colors.black,
  },
  packagePrice: {
    fontSize: typography.fontSize.xl,
    fontWeight: typography.fontWeight.bold,
    color: colors.primary,
  },
  featuresContainer: {
    gap: spacing.sm,
  },
  featureItem: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: spacing.sm,
  },
  bullet: {
    fontSize: typography.fontSize.base,
    color: colors.primary,
    fontWeight: typography.fontWeight.bold,
  },
  featureText: {
    fontSize: typography.fontSize.sm,
    color: colors.black,
    flex: 1,
  },
  tokenBookingButton: {
    backgroundColor: colors.primary,
    borderRadius: 25,
    paddingVertical: spacing.lg,
    alignItems: 'center',
    marginBottom: spacing.md,
    shadowColor: colors.primary,
    shadowOffset: {
      width: 0,
      height: 4,
    },
    shadowOpacity: 0.3,
    shadowRadius: 8,
    elevation: 4,
  },
  tokenBookingButtonDisabled: {
    backgroundColor: colors.lightGray,
    opacity: 0.5,
  },
  tokenBookingText: {
    color: colors.white,
    fontSize: typography.fontSize.lg,
    fontWeight: typography.fontWeight.semibold,
  },
  infoText: {
    fontSize: typography.fontSize.sm,
    color: colors.black,
    textAlign: 'center',
    marginBottom: spacing.xl,
    opacity: 0.7,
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

export default WeddingPackagesScreen;