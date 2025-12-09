import React, { useState, useRef } from 'react';
import {
  View,
  Text,
  TouchableOpacity,
  StyleSheet,
  Dimensions,
  StatusBar,
  Animated,
  ScrollView,
} from 'react-native';
import { colors, typography, spacing } from '../theme';

const { width, height } = Dimensions.get('window');

const BookingOptionsScreen = ({ navigation }) => {
  const [selectedOption, setSelectedOption] = useState(null);
  const scaleAnim = useRef(new Animated.Value(1)).current;

  const bookingOptions = [
    {
      id: 'app',
      title: 'Book through the App',
      icon: '📱',
      description: 'Complete your booking directly in the app',
      iconColor: colors.primary,
    },
    {
      id: 'home',
      title: 'Invite a MarryMantra Partner Home',
      icon: '🏠',
      description: 'Get personalized service at your home',
      iconColor: colors.primary,
    },
    {
      id: 'office',
      title: 'Visit a Franchise Office',
      icon: '🏢',
      description: 'Visit our official franchise location',
      iconColor: colors.primary,
    },
  ];

  const handleOptionSelect = (optionId) => {
    setSelectedOption(optionId);
    
    // Add animation feedback
    Animated.sequence([
      Animated.timing(scaleAnim, {
        toValue: 0.95,
        duration: 100,
        useNativeDriver: true,
      }),
      Animated.timing(scaleAnim, {
        toValue: 1,
        duration: 100,
        useNativeDriver: true,
      }),
    ]).start();
  };

  const handleContinue = () => {
    if (selectedOption) {
      navigation.navigate('MarriageForm');
    }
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
          <Text style={styles.title}>How would you{'\n'}like to book?</Text>

          {/* Booking Options */}
          <View style={styles.optionsContainer}>
            {bookingOptions.map((option) => (
              <Animated.View
                key={option.id}
                style={[
                  styles.optionWrapper,
                  { transform: [{ scale: scaleAnim }] },
                ]}>
                <TouchableOpacity
                  style={[
                    styles.option,
                    selectedOption === option.id && styles.optionSelected,
                  ]}
                  onPress={() => handleOptionSelect(option.id)}
                  activeOpacity={0.8}
                  delayPressIn={0}
                  underlayColor="transparent">
                  <View style={styles.optionContent}>
                    <Text style={styles.optionIcon}>{option.icon}</Text>
                    <Text style={styles.optionTitle} selectable={false}>{option.title}</Text>
                  </View>
                </TouchableOpacity>
              </Animated.View>
            ))}
          </View>

          {/* Description */}
          <Text style={styles.description}>
            Provides flexibility & convenience.
          </Text>

          {/* Continue Button */}
          <TouchableOpacity
            style={[
              styles.continueButton,
              !selectedOption && styles.continueButtonDisabled,
            ]}
            onPress={handleContinue}
            disabled={!selectedOption}>
            <Text style={styles.continueButtonText} selectable={false}>Continue</Text>
          </TouchableOpacity>
        </View>
      </ScrollView>

      {/* Bottom Navigation */}
      <View style={styles.bottomNav}>
        <TouchableOpacity style={[styles.navItem, styles.navItemActive]}>
          <Text style={styles.navIcon}>🏠</Text>
          <Text style={styles.navLabel}>Home</Text>
        </TouchableOpacity>
        <TouchableOpacity style={styles.navItem}>
          <Text style={styles.navIcon}>📄</Text>
          <Text style={styles.navLabel}>Packages</Text>
        </TouchableOpacity>
        <TouchableOpacity style={styles.navItem}>
          <Text style={styles.navIcon}>📦</Text>
          <Text style={styles.navLabel}>Packages</Text>
        </TouchableOpacity>
        <TouchableOpacity style={styles.navItem}>
          <Text style={styles.navIcon}>👤</Text>
          <Text style={styles.navLabel}>Profile</Text>
        </TouchableOpacity>
        <TouchableOpacity style={styles.navItem}>
          <Text style={styles.navIcon}>☰</Text>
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
    justifyContent: 'center',
  },
  title: {
    fontSize: typography.fontSize['2xl'],
    fontWeight: typography.fontWeight.bold,
    color: colors.black,
    textAlign: 'center',
    marginBottom: spacing['2xl'],
    lineHeight: typography.fontSize['2xl'] * 1.3,
  },
  optionsContainer: {
    marginBottom: spacing.xl,
  },
  optionWrapper: {
    marginBottom: spacing.lg,
  },
  optionContent: {
    flexDirection: 'row',
    alignItems: 'center',
    flex: 1,
  },
  option: {
    backgroundColor: colors.background,
    borderRadius: 15,
    paddingVertical: spacing.lg,
    paddingHorizontal: spacing.xl,
    borderWidth: 1.5,
    borderColor: colors.primary,
    shadowColor: colors.shadow,
    shadowOffset: {
      width: 0,
      height: 2,
    },
    shadowOpacity: 0.1,
    shadowRadius: 4,
    elevation: 2,
  },
  optionSelected: {
    borderColor: colors.primary,
    backgroundColor: `${colors.primary}10`,
  },
  optionIcon: {
    fontSize: typography.fontSize['2xl'],
    marginRight: spacing.lg,
  },
  optionTitle: {
    fontSize: typography.fontSize.base,
    fontWeight: typography.fontWeight.semibold,
    color: colors.black,
    flex: 1,
  },
  description: {
    fontSize: typography.fontSize.base,
    color: colors.black,
    textAlign: 'center',
    marginBottom: spacing.xl,
    opacity: 0.8,
  },
  continueButton: {
    backgroundColor: colors.primary,
    borderRadius: 25,
    paddingVertical: spacing.lg,
    alignItems: 'center',
    marginTop: spacing.xl,
    shadowColor: colors.primary,
    shadowOffset: {
      width: 0,
      height: 4,
    },
    shadowOpacity: 0.3,
    shadowRadius: 8,
    elevation: 4,
  },
  continueButtonDisabled: {
    backgroundColor: colors.lightGray,
    opacity: 0.5,
  },
  continueButtonText: {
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
});

export default BookingOptionsScreen;