import React, { useState } from 'react';
import {
  View,
  Text,
  TouchableOpacity,
  StyleSheet,
  ScrollView,
  Dimensions,
  StatusBar,
  Image,
} from 'react-native';
import { colors, typography, spacing } from '../theme';

const { width } = Dimensions.get('window');

const PackageDetailScreen = ({ navigation, route }) => {
  const { package: selectedPackage } = route.params || {};
  const [services, setServices] = useState([
    {
      id: 'photography',
      title: 'Photography',
      description: 'Cinematic + Traditional',
      price: '₹1,50,000',
      icon: '📸',
      included: true,
      editable: true,
    },
    {
      id: 'venue',
      title: 'Venue',
      description: 'Banquet Hall 10,000 sq. ft.',
      price: '₹2,50,000',
      icon: '🏛️',
      included: true,
      editable: true,
    },
    {
      id: 'catering',
      title: 'Catering',
      description: 'Full Service Catering',
      price: '₹1,50,000',
      icon: '🍽️',
      included: true,
      editable: true,
      removable: true,
    },
    {
      id: 'decoration',
      title: 'Decoration',
      description: 'Theme-based Decoration',
      price: '₹1,00,000',
      icon: '🎨',
      included: false,
      editable: true,
      addable: true,
    },
    {
      id: 'makeup',
      title: 'Makeup Artist',
      description: 'Professional Bridal Makeup',
      price: '₹80,000',
      icon: '💄',
      included: true,
      editable: true,
    },
    {
      id: 'mehndi',
      title: 'Mehndi Artist',
      description: 'Traditional Henna Design',
      price: '₹60,000',
      icon: '✋',
      included: true,
      editable: true,
    },
  ]);

  const totalPrice = '₹10,00,000';

  const handleServiceToggle = (serviceId) => {
    setServices(prevServices =>
      prevServices.map(service =>
        service.id === serviceId
          ? { ...service, included: !service.included }
          : service
      )
    );
  };

  const handleServiceClick = (service) => {
    // Navigate to service detail screen
    navigation.navigate('ServiceDetail', { 
      service: {
        ...service,
        serviceType: service.id,
      }
    });
  };

  const handleViewVenue = () => {
    navigation.navigate('VenueDetail');
  };

  const handleConfirm = () => {
    const selectedServices = services.filter(s => s.included);
    // Navigate to payment policy selection
    navigation.navigate('PaymentPolicy', {
      formData: route.params?.formData,
      selectedPackage: {
        ...selectedPackage,
        services: selectedServices,
      },
    });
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
          <Text style={styles.title}>Gold Wedding Package</Text>

          {/* Package Summary */}
          <View style={styles.summaryCard}>
            <Text style={styles.summaryLabel} selectable={false}>Package</Text>
            <View style={styles.priceRow}>
              <Text style={styles.totalPrice} selectable={false}>{totalPrice}</Text>
              <Text style={styles.customizeText} selectable={false}>Swipe to Customize →</Text>
            </View>
          </View>

          {/* Services List */}
          <View style={styles.servicesContainer}>
            {services.map((service) => (
              <TouchableOpacity
                key={service.id}
                style={styles.serviceCard}
                onPress={() => handleServiceClick(service)}
                activeOpacity={0.7}>
                <View style={styles.serviceInfo}>
                  <View style={styles.serviceIconContainer}>
                    <Text style={styles.serviceIcon}>{service.icon}</Text>
                  </View>
                  <View style={styles.serviceDetails}>
                    <Text style={styles.serviceTitle} selectable={false}>{service.title}</Text>
                    <Text style={styles.serviceDescription} numberOfLines={1} selectable={false}>
                      {service.description}
                    </Text>
                  </View>
                </View>
                <View style={styles.serviceRight}>
                  {service.included ? (
                    <>
                      <Text style={styles.servicePrice} selectable={false}>{service.price}</Text>
                      {service.removable && (
                        <TouchableOpacity
                          style={styles.removeButton}
                          onPress={() => handleServiceToggle(service.id)}>
                          <Text style={styles.removeButtonText} selectable={false}>Remove</Text>
                        </TouchableOpacity>
                      )}
                    </>
                  ) : (
                    <TouchableOpacity
                      style={styles.addButton}
                      onPress={() => handleServiceToggle(service.id)}>
                      <Text style={styles.addButtonText} selectable={false}>Add</Text>
                    </TouchableOpacity>
                  )}
                  {!service.included && (
                    <Text style={styles.notIncludedLabel} selectable={false}>Not Included</Text>
                  )}
                  <Text style={styles.arrow}>→</Text>
                </View>
              </TouchableOpacity>
            ))}
          </View>

          {/* Confirm Button */}
          <TouchableOpacity style={styles.confirmButton} onPress={handleConfirm}>
            <Text style={styles.confirmButtonText} selectable={false}>Confirm Package & Proceed</Text>
          </TouchableOpacity>
        </View>
      </ScrollView>

      {/* Bottom Navigation */}
      <View style={styles.bottomNav}>
        <TouchableOpacity style={[styles.navItem, styles.navItemActive]}>
          <Text style={styles.navIcon}>🏠</Text>
          <Text style={[styles.navLabel, styles.navLabelActive]}>Home</Text>
        </TouchableOpacity>
        <TouchableOpacity style={styles.navItem}>
          <Text style={styles.navIcon}>📦</Text>
          <Text style={styles.navLabel}>Packages</Text>
        </TouchableOpacity>
        <TouchableOpacity style={styles.navItem}>
          <Text style={styles.navIcon}>📄</Text>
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
    marginBottom: spacing.lg,
  },
  summaryCard: {
    backgroundColor: `${colors.primary}10`,
    borderRadius: 15,
    padding: spacing.lg,
    marginBottom: spacing.xl,
    borderWidth: 1,
    borderColor: colors.primary,
  },
  summaryLabel: {
    fontSize: typography.fontSize.base,
    color: colors.black,
    marginBottom: spacing.sm,
  },
  priceRow: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'space-between',
  },
  totalPrice: {
    fontSize: typography.fontSize['2xl'],
    fontWeight: typography.fontWeight.bold,
    color: colors.primary,
  },
  customizeText: {
    fontSize: typography.fontSize.sm,
    color: colors.primary,
    fontWeight: typography.fontWeight.medium,
  },
  servicesContainer: {
    marginBottom: spacing.xl,
    gap: spacing.md,
  },
  serviceCard: {
    flexDirection: 'row',
    backgroundColor: colors.white,
    borderRadius: 12,
    padding: spacing.md,
    borderWidth: 1,
    borderColor: colors.inputBorder,
    alignItems: 'center',
    justifyContent: 'space-between',
  },
  serviceInfo: {
    flexDirection: 'row',
    alignItems: 'center',
    flex: 1,
  },
  serviceIconContainer: {
    width: 40,
    height: 40,
    borderRadius: 20,
    backgroundColor: colors.surface,
    justifyContent: 'center',
    alignItems: 'center',
    marginRight: spacing.sm,
  },
  serviceIcon: {
    fontSize: typography.fontSize.lg,
  },
  serviceDetails: {
    flex: 1,
  },
  serviceTitle: {
    fontSize: typography.fontSize.base,
    fontWeight: typography.fontWeight.bold,
    color: colors.black,
    marginBottom: spacing.xs,
  },
  serviceDescription: {
    fontSize: typography.fontSize.sm,
    color: colors.gray,
  },
  serviceRight: {
    alignItems: 'flex-end',
    gap: spacing.xs,
  },
  servicePrice: {
    fontSize: typography.fontSize.base,
    fontWeight: typography.fontWeight.bold,
    color: colors.primary,
  },
  removeButton: {
    backgroundColor: colors.error,
    paddingHorizontal: spacing.sm,
    paddingVertical: spacing.xs,
    borderRadius: 10,
  },
  removeButtonText: {
    color: colors.white,
    fontSize: typography.fontSize.xs,
    fontWeight: typography.fontWeight.semibold,
  },
  addButton: {
    backgroundColor: colors.primary,
    paddingHorizontal: spacing.sm,
    paddingVertical: spacing.xs,
    borderRadius: 10,
  },
  addButtonText: {
    color: colors.white,
    fontSize: typography.fontSize.xs,
    fontWeight: typography.fontWeight.semibold,
  },
  notIncludedLabel: {
    fontSize: typography.fontSize.xs,
    color: colors.error,
    fontWeight: typography.fontWeight.medium,
  },
  arrow: {
    fontSize: typography.fontSize.lg,
    color: colors.gray,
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

export default PackageDetailScreen;
