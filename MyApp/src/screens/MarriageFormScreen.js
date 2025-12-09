import React, { useState, useRef } from 'react';
import {
  View,
  Text,
  TextInput,
  TouchableOpacity,
  StyleSheet,
  Dimensions,
  StatusBar,
  Animated,
  ScrollView,
  KeyboardAvoidingView,
  Platform,
} from 'react-native';
import { colors, typography, spacing } from '../theme';

const { width, height } = Dimensions.get('window');

const MarriageFormScreen = ({ navigation }) => {
  const [formData, setFormData] = useState({
    clientName: '',
    eventSide: 'bride', // 'bride' or 'groom'
    eventDate: '',
    yourCity: '',
    weddingCity: '',
    guestCount: '',
    mobileNumber: '',
  });
  
  const [isLoading, setIsLoading] = useState(false);

  const handleInputChange = (field, value) => {
    setFormData(prev => ({
      ...prev,
      [field]: value,
    }));
  };

  const handleEventSideSelect = (side) => {
    setFormData(prev => ({
      ...prev,
      eventSide: side,
    }));
  };

  const handleSendOTP = () => {
    console.log('Sending OTP to:', formData.mobileNumber);
    // Implement OTP logic here
  };

  const handleContinue = async () => {
    setIsLoading(true);
    // Simulate API call
    setTimeout(() => {
      setIsLoading(false);
      console.log('Form submitted:', formData);
      // Navigate to packages screen with form data
      navigation.navigate('WeddingPackages', { formData });
    }, 1500);
  };

  return (
    <View style={styles.container}>
      <StatusBar barStyle="dark-content" backgroundColor={colors.background} />
      
      <KeyboardAvoidingView
        behavior={Platform.OS === 'ios' ? 'padding' : 'height'}
        style={styles.keyboardView}>
        <ScrollView
          contentContainerStyle={styles.scrollContent}
          showsVerticalScrollIndicator={false}>
          
          {/* Header */}
          <View style={styles.header}>
            <TouchableOpacity
              style={styles.backButton}
              onPress={() => navigation.goBack()}>
              <Text style={styles.backIcon}>←</Text>
            </TouchableOpacity>
            
            <View style={styles.logoContainer}>
              <View style={styles.logoCircle}>
                <Text style={styles.logoText}>M</Text>
              </View>
            </View>
            <Text style={styles.brandName}>MarryMantra</Text>
          </View>

          {/* Main Content */}
          <View style={styles.content}>
            <Text style={styles.title}>Tell us about{'\n'}your wedding</Text>

            {/* Client Name */}
            <View style={styles.inputContainer}>
              <TextInput
                style={styles.input}
                placeholder="Client Name (Optional)"
                placeholderTextColor={colors.gray}
                value={formData.clientName}
                onChangeText={(value) => handleInputChange('clientName', value)}
                autoCapitalize="words"
                autoCorrect={false}
              />
              <View style={styles.inputIcon}>
                <Text style={styles.iconText}>💍</Text>
              </View>
            </View>

            {/* Event Side Selection */}
            <View style={styles.sectionContainer}>
              <Text style={styles.sectionTitle}>Event Side</Text>
              <View style={styles.sideSelectionContainer}>
                <TouchableOpacity
                  style={[
                    styles.sideButton,
                    formData.eventSide === 'bride' && styles.sideButtonSelected,
                  ]}
                  onPress={() => handleEventSideSelect('bride')}
                  activeOpacity={0.7}>
                  <Text style={styles.sideIcon}>👰</Text>
                  <Text style={styles.sideText} selectable={false}>Bride Side</Text>
                  <View style={styles.toggleSwitch}>
                    <View style={[styles.toggleCircle, formData.eventSide === 'bride' && styles.toggleCircleActive]} />
                  </View>
                </TouchableOpacity>
                
                <TouchableOpacity
                  style={[
                    styles.sideButton,
                    formData.eventSide === 'groom' && styles.sideButtonSelected,
                  ]}
                  onPress={() => handleEventSideSelect('groom')}
                  activeOpacity={0.7}>
                  <Text style={styles.sideIcon}>🏠</Text>
                  <Text style={styles.sideText} selectable={false}>Groom Side</Text>
                  <View style={styles.toggleSwitch}>
                    <View style={[styles.toggleCircle, formData.eventSide === 'groom' && styles.toggleCircleActive]} />
                  </View>
                </TouchableOpacity>
              </View>
            </View>

            {/* Event Date */}
            <View style={styles.inputContainer}>
              <View style={styles.labelRow}>
                <Text style={styles.label}>Event Date</Text>
                <View style={styles.dateIcons}>
                  <Text style={styles.iconText}>📅</Text>
                  <View style={styles.groomBadge}>
                    <Text style={styles.groomText}>🤵</Text>
                  </View>
                </View>
              </View>
              <TextInput
                style={styles.input}
                placeholder="Select date"
                placeholderTextColor={colors.gray}
                value={formData.eventDate}
                onChangeText={(value) => handleInputChange('eventDate', value)}
              />
            </View>

            {/* Your City */}
            <View style={styles.inputContainer}>
              <Text style={styles.label}>Your City</Text>
              <TextInput
                style={styles.input}
                placeholder="Select city"
                placeholderTextColor={colors.gray}
                value={formData.yourCity}
                onChangeText={(value) => handleInputChange('yourCity', value)}
                autoCapitalize="words"
              />
              <Text style={styles.chevron}>⌄</Text>
            </View>

            {/* Wedding City */}
            <View style={styles.inputContainer}>
              <Text style={styles.label}>Wed City</Text>
              <TextInput
                style={styles.input}
                placeholder="Select city"
                placeholderTextColor={colors.gray}
                value={formData.weddingCity}
                onChangeText={(value) => handleInputChange('weddingCity', value)}
                autoCapitalize="words"
              />
              <Text style={styles.chevron}>⌄</Text>
            </View>

            {/* Expected Guest Count */}
            <View style={styles.inputContainer}>
              <View style={styles.labelRow}>
                <Text style={styles.label}>Expected Guest Count</Text>
                <Text style={styles.iconText}>📅</Text>
              </View>
              <TextInput
                style={styles.input}
                placeholder="Enter guest count"
                placeholderTextColor={colors.gray}
                value={formData.guestCount}
                onChangeText={(value) => handleInputChange('guestCount', value)}
                keyboardType="numeric"
              />
            </View>

            {/* Mobile Number */}
            <View style={styles.inputContainer}>
              <View style={styles.labelRow}>
                <Text style={styles.label}>Mobile Number (OTP Verified)</Text>
                <TouchableOpacity style={styles.otpButton} onPress={handleSendOTP}>
                  <Text style={styles.otpButtonText} selectable={false}>Send OTP</Text>
                </TouchableOpacity>
              </View>
              <TextInput
                style={styles.input}
                placeholder="Enter mobile number"
                placeholderTextColor={colors.gray}
                value={formData.mobileNumber}
                onChangeText={(value) => handleInputChange('mobileNumber', value)}
                keyboardType="phone-pad"
                maxLength={10}
              />
            </View>

            {/* Continue Button */}
            <TouchableOpacity
              style={[styles.continueButton, isLoading && styles.continueButtonDisabled]}
              onPress={handleContinue}
              disabled={isLoading}>
              <Text style={styles.continueButtonIcon}>🎁</Text>
              <Text style={styles.continueButtonText} selectable={false}>
                {isLoading ? 'Loading...' : 'Show My Wedding Packages'}
              </Text>
            </TouchableOpacity>

            {/* Page Indicator */}
            <View style={styles.pageIndicator}>
              <View style={[styles.dot, styles.dotActive]} />
              <View style={styles.dot} />
              <View style={styles.dot} />
              <View style={styles.dot} />
              <View style={styles.dot} />
            </View>
          </View>
        </ScrollView>
      </KeyboardAvoidingView>
    </View>
  );
};

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: colors.background,
  },
  keyboardView: {
    flex: 1,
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
  },
  title: {
    fontSize: typography.fontSize['2xl'],
    fontWeight: typography.fontWeight.bold,
    color: colors.black,
    textAlign: 'center',
    marginBottom: spacing.xl,
    lineHeight: typography.fontSize['2xl'] * 1.3,
  },
  inputContainer: {
    marginBottom: spacing.lg,
    position: 'relative',
  },
  input: {
    backgroundColor: colors.background,
    borderRadius: 15,
    paddingHorizontal: spacing.lg,
    paddingVertical: spacing.md,
    fontSize: typography.fontSize.base,
    color: colors.black,
    borderWidth: 1,
    borderColor: colors.inputBorder,
  },
  label: {
    fontSize: typography.fontSize.sm,
    color: colors.black,
    marginBottom: spacing.sm,
    fontWeight: typography.fontWeight.medium,
  },
  labelRow: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
    marginBottom: spacing.sm,
  },
  inputIcon: {
    position: 'absolute',
    right: 15,
    top: '50%',
    transform: [{ translateY: -12 }],
  },
  iconText: {
    fontSize: typography.fontSize.base,
  },
  dateIcons: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: spacing.sm,
  },
  groomBadge: {
    backgroundColor: colors.primary,
    borderRadius: 12,
    paddingHorizontal: spacing.sm,
    paddingVertical: 4,
  },
  groomText: {
    fontSize: typography.fontSize.sm,
  },
  chevron: {
    position: 'absolute',
    right: 15,
    top: '50%',
    transform: [{ translateY: -5 }],
    fontSize: typography.fontSize.xl,
    color: colors.gray,
  },
  sectionContainer: {
    marginBottom: spacing.lg,
  },
  sectionTitle: {
    fontSize: typography.fontSize.base,
    fontWeight: typography.fontWeight.semibold,
    color: colors.black,
    marginBottom: spacing.md,
  },
  sideSelectionContainer: {
    flexDirection: 'row',
    gap: spacing.md,
  },
  sideButton: {
    flex: 1,
    backgroundColor: colors.background,
    borderRadius: 15,
    paddingVertical: spacing.md,
    paddingHorizontal: spacing.md,
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'space-between',
    borderWidth: 1,
    borderColor: colors.inputBorder,
  },
  sideButtonSelected: {
    borderColor: colors.primary,
    backgroundColor: `${colors.primary}10`,
  },
  sideIcon: {
    fontSize: typography.fontSize.base,
    marginRight: spacing.sm,
  },
  sideText: {
    fontSize: typography.fontSize.sm,
    fontWeight: typography.fontWeight.medium,
    color: colors.black,
    flex: 1,
  },
  toggleSwitch: {
    width: 50,
    height: 28,
    borderRadius: 14,
    backgroundColor: colors.inputBorder,
    padding: 2,
  },
  toggleCircle: {
    width: 24,
    height: 24,
    borderRadius: 12,
    backgroundColor: colors.white,
    shadowColor: colors.shadow,
    shadowOffset: {
      width: 0,
      height: 2,
    },
    shadowOpacity: 0.2,
    shadowRadius: 3,
    elevation: 3,
  },
  toggleCircleActive: {
    backgroundColor: colors.primary,
    alignSelf: 'flex-end',
  },
  otpButton: {
    backgroundColor: colors.primary,
    paddingHorizontal: spacing.md,
    paddingVertical: spacing.sm,
    borderRadius: 20,
  },
  otpButtonText: {
    color: colors.white,
    fontSize: typography.fontSize.sm,
    fontWeight: typography.fontWeight.semibold,
  },
  continueButton: {
    backgroundColor: colors.primary,
    borderRadius: 25,
    paddingVertical: spacing.lg,
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'center',
    marginTop: spacing.xl,
    shadowColor: colors.primary,
    shadowOffset: {
      width: 0,
      height: 4,
    },
    shadowOpacity: 0.3,
    shadowRadius: 8,
    elevation: 4,
    gap: spacing.sm,
  },
  continueButtonDisabled: {
    opacity: 0.6,
  },
  continueButtonIcon: {
    fontSize: typography.fontSize.xl,
  },
  continueButtonText: {
    color: colors.white,
    fontSize: typography.fontSize.lg,
    fontWeight: typography.fontWeight.semibold,
  },
  pageIndicator: {
    flexDirection: 'row',
    justifyContent: 'center',
    alignItems: 'center',
    marginTop: spacing.xl,
    gap: spacing.sm,
  },
  dot: {
    width: 8,
    height: 8,
    borderRadius: 4,
    backgroundColor: colors.lightGray,
  },
  dotActive: {
    backgroundColor: colors.primary,
    width: 24,
  },
});

export default MarriageFormScreen;