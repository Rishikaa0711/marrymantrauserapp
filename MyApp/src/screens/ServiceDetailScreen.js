import React, { useState } from 'react';
import {
  View,
  Text,
  TouchableOpacity,
  StyleSheet,
  ScrollView,
  Dimensions,
  StatusBar,
} from 'react-native';
import { colors, typography, spacing } from '../theme';

const { width } = Dimensions.get('window');

const ServiceDetailScreen = ({ navigation, route }) => {
  const { service } = route.params || {};
  const { serviceType } = service || {};
  const [selectedOptions, setSelectedOptions] = useState([]);

  // Mock service options based on type
  const getServiceOptions = (type) => {
    switch (type) {
      case 'photography':
        return [
          { id: 'cinematic', title: 'Cinematic Package', price: '₹50,000', features: '4K Video, Drone Shots' },
          { id: 'traditional', title: 'Traditional Package', price: '₹40,000', features: 'Classic Photography' },
          { id: 'hybrid', title: 'Cinematic + Traditional', price: '₹80,000', features: 'Best of Both Worlds' },
        ];
      case 'venue':
        return [
          { id: 'banquet', title: 'Banquet Hall 10,000 sq. ft.', price: '₹2,50,000', features: 'Grand Hall, Stage, Seating' },
          { id: 'outdoor', title: 'Outdoor Lawn 16,000 sq. ft.', price: '₹2,00,000', features: 'Garden Setup, Marquee' },
          { id: 'both', title: 'Hall + Lawn Combo', price: '₹4,00,000', features: 'Indoor & Outdoor' },
        ];
      case 'catering':
        return [
          { id: 'standard', title: 'Standard Catering', price: '₹80,000', features: 'North Indian, Beverages' },
          { id: 'premium', title: 'Premium Catering', price: '₹1,20,000', features: 'Multi-cuisine, Live Counters' },
          { id: 'luxury', title: 'Luxury Catering', price: '₹1,80,000', features: 'Gourmet Menu, Wine Service' },
        ];
      default:
        return [];
    }
  };

  const options = getServiceOptions(serviceType);

  const handleOptionSelect = (optionId) => {
    if (selectedOptions.includes(optionId)) {
      setSelectedOptions(selectedOptions.filter(id => id !== optionId));
    } else {
      setSelectedOptions([...selectedOptions, optionId]);
    }
  };

  const handleConfirm = () => {
    // Navigate back with selected options
    navigation.goBack();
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
          <Text style={styles.title}>{service?.title || 'Select Option'}</Text>
          <Text style={styles.subtitle}>{service?.description || 'Choose your preferred option'}</Text>

          {/* Options List */}
          <View style={styles.optionsContainer}>
            {options.map((option) => (
              <TouchableOpacity
                key={option.id}
                style={[
                  styles.optionCard,
                  selectedOptions.includes(option.id) && styles.optionCardSelected,
                ]}
                onPress={() => handleOptionSelect(option.id)}
                activeOpacity={0.8}>
                
                <View style={styles.optionHeader}>
                  <View style={styles.optionInfo}>
                    <Text style={styles.optionTitle} selectable={false}>{option.title}</Text>
                    <Text style={styles.optionFeatures} selectable={false}>{option.features}</Text>
                  </View>
                  <View style={styles.optionPrice}>
                    <Text style={styles.priceText} selectable={false}>{option.price}</Text>
                  </View>
                </View>

                {selectedOptions.includes(option.id) && (
                  <View style={styles.selectedBadge}>
                    <Text style={styles.selectedText} selectable={false}>Selected</Text>
                  </View>
                )}
              </TouchableOpacity>
            ))}
          </View>

          {/* Confirm Button */}
          {selectedOptions.length > 0 && (
            <TouchableOpacity style={styles.confirmButton} onPress={handleConfirm}>
              <Text style={styles.confirmButtonText} selectable={false}>
                Confirm Selected ({selectedOptions.length})
              </Text>
            </TouchableOpacity>
          )}
        </View>
      </ScrollView>

      {/* Bottom Navigation */}
      <View style={styles.bottomNav}>
        <TouchableOpacity style={styles.navItem}>
          <Text style={styles.navIcon}>🏠</Text>
          <Text style={styles.navLabel}>Home</Text>
        </TouchableOpacity>
        <TouchableOpacity style={styles.navItem}>
          <Text style={styles.navIcon}>📦</Text>
          <Text style={styles.navLabel}>Packages</Text>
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
    marginBottom: spacing.sm,
  },
  subtitle: {
    fontSize: typography.fontSize.base,
    color: colors.gray,
    marginBottom: spacing.xl,
  },
  optionsContainer: {
    marginBottom: spacing.xl,
    gap: spacing.md,
  },
  optionCard: {
    backgroundColor: colors.white,
    borderRadius: 15,
    padding: spacing.lg,
    borderWidth: 2,
    borderColor: colors.inputBorder,
    shadowColor: colors.shadow,
    shadowOffset: {
      width: 0,
      height: 2,
    },
    shadowOpacity: 0.1,
    shadowRadius: 4,
    elevation: 2,
  },
  optionCardSelected: {
    borderColor: colors.primary,
    backgroundColor: `${colors.primary}08`,
  },
  optionHeader: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'flex-start',
    marginBottom: spacing.sm,
  },
  optionInfo: {
    flex: 1,
  },
  optionTitle: {
    fontSize: typography.fontSize.lg,
    fontWeight: typography.fontWeight.bold,
    color: colors.black,
    marginBottom: spacing.xs,
  },
  optionFeatures: {
    fontSize: typography.fontSize.sm,
    color: colors.gray,
  },
  optionPrice: {
    alignItems: 'flex-end',
  },
  priceText: {
    fontSize: typography.fontSize.lg,
    fontWeight: typography.fontWeight.bold,
    color: colors.primary,
  },
  selectedBadge: {
    alignSelf: 'flex-start',
    backgroundColor: colors.primary,
    paddingHorizontal: spacing.sm,
    paddingVertical: spacing.xs,
    borderRadius: 10,
  },
  selectedText: {
    color: colors.white,
    fontSize: typography.fontSize.xs,
    fontWeight: typography.fontWeight.bold,
  },
  confirmButton: {
    backgroundColor: colors.primary,
    borderRadius: 25,
    paddingVertical: spacing.lg,
    alignItems: 'center',
    marginTop: spacing.md,
    shadowColor: colors.primary,
    shadowOffset: {
      width: 0,
      height: 4,
    },
    shadowOpacity: 0.3,
    shadowRadius: 8,
    elevation: 4,
  },
  confirmButtonText: {
    color: colors.white,
    fontSize: typography.fontSize.lg,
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
  navIcon: {
    fontSize: typography.fontSize.lg,
    marginBottom: 4,
  },
  navLabel: {
    fontSize: typography.fontSize.xs,
    color: colors.gray,
  },
});

export default ServiceDetailScreen;
