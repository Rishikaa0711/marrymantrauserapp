import React, { useState, useEffect } from 'react';
import {
  View,
  Text,
  StyleSheet,
  TouchableOpacity,
  ScrollView,
  Alert,
  Linking,
  Animated,
} from 'react-native';
import LinearGradient from 'react-native-linear-gradient';
import { colors, typography, spacing } from '../theme';

const CityManagerContactScreen = ({ navigation, route }) => {
  const { eventId, formData, selectedPackage, paymentPolicy } = route.params;
  const [cityManager, setCityManager] = useState(null);
  const [isLoading, setIsLoading] = useState(true);
  const fadeAnim = new Animated.Value(0);

  useEffect(() => {
    loadCityManager();
    Animated.timing(fadeAnim, {
      toValue: 1,
      duration: 1000,
      useNativeDriver: true,
    }).start();
  }, []);

  const loadCityManager = () => {
    // Simulate loading city manager data
    setTimeout(() => {
      const manager = {
        name: 'Rajesh Kumar',
        phone: '+91 98765 43210',
        photo: '👨‍💼',
        city: formData.yourCity,
        experience: '5+ years',
        rating: 4.8,
        completedBookings: 150,
        advanceAmount: Math.round((selectedPackage?.price || 500000) * 0.2),
        deadline: '3 days',
      };
      setCityManager(manager);
      setIsLoading(false);
    }, 1500);
  };

  const handleCallManager = () => {
    if (cityManager?.phone) {
      Linking.openURL(`tel:${cityManager.phone}`);
    }
  };

  const handleMessageManager = () => {
    const message = `Hi ${cityManager?.name}, I have booked my wedding package with Event ID: ${eventId}. Please contact me to collect the advance payment.`;
    Linking.openURL(`whatsapp://send?phone=${cityManager?.phone?.replace(/[^0-9]/g, '')}&text=${encodeURIComponent(message)}`);
  };

  const handleViewVendors = () => {
    Alert.alert(
      'Vendors Not Yet Assigned',
      'Vendors will be assigned only after your City Manager collects the 20% advance payment. This ensures you get the best available vendors for your event.',
      [
        { text: 'OK' }
      ]
    );
  };

  const handleGiftUpload = () => {
    navigation.navigate('GiftUpload', {
      eventId,
      formData,
      selectedPackage,
      paymentPolicy,
    });
  };

  if (isLoading) {
    return (
      <LinearGradient
        colors={gradients.background.colors}
        start={gradients.background.start}
        end={gradients.background.end}
        style={styles.container}>
        <View style={styles.loadingContainer}>
          <Text style={styles.loadingText} selectable={false}>Loading City Manager Details...</Text>
        </View>
      </LinearGradient>
    );
  }

  return (
    <LinearGradient
      colors={gradients.background.colors}
      start={gradients.background.start}
      end={gradients.background.end}
      style={styles.container}>
      <ScrollView style={styles.scrollView} showsVerticalScrollIndicator={false}>
        {/* Header */}
        <Animated.View style={[styles.header, { opacity: fadeAnim }]}>
          <Text style={styles.title} selectable={false}>Your City Manager</Text>
          <Text style={styles.subtitle} selectable={false}>
            Your dedicated manager for {formData.yourCity}
          </Text>
        </Animated.View>

        {/* Event ID */}
        <Animated.View style={[styles.eventIdContainer, { opacity: fadeAnim }]}>
          <Text style={styles.eventIdLabel} selectable={false}>Event ID</Text>
          <Text style={styles.eventId} selectable={false}>{eventId}</Text>
        </Animated.View>

        {/* City Manager Profile */}
        <Animated.View style={[styles.managerContainer, { opacity: fadeAnim }]}>
          <View style={styles.managerHeader}>
            <Text style={styles.managerPhoto}>{cityManager?.photo}</Text>
            <View style={styles.managerInfo}>
              <Text style={styles.managerName} selectable={false}>{cityManager?.name}</Text>
              <Text style={styles.managerCity} selectable={false}>{cityManager?.city} City Manager</Text>
              <View style={styles.managerStats}>
                <Text style={styles.statText} selectable={false}>
                  ⭐ {cityManager?.rating} • {cityManager?.completedBookings} bookings
                </Text>
              </View>
            </View>
          </View>

          <View style={styles.managerDetails}>
            <View style={styles.detailItem}>
              <Text style={styles.detailIcon}>📞</Text>
              <Text style={styles.detailText} selectable={false}>{cityManager?.phone}</Text>
            </View>
            <View style={styles.detailItem}>
              <Text style={styles.detailIcon}>🏆</Text>
              <Text style={styles.detailText} selectable={false}>{cityManager?.experience} experience</Text>
            </View>
          </View>
        </Animated.View>

        {/* Advance Payment Info */}
        <Animated.View style={[styles.paymentContainer, { opacity: fadeAnim }]}>
          <Text style={styles.paymentTitle} selectable={false}>Advance Payment Details</Text>
          
          <View style={styles.paymentItem}>
            <Text style={styles.paymentLabel} selectable={false}>Amount to Collect</Text>
            <Text style={styles.paymentAmount} selectable={false}>
              ₹{cityManager?.advanceAmount?.toLocaleString()}
            </Text>
          </View>

          <View style={styles.paymentItem}>
            <Text style={styles.paymentLabel} selectable={false}>Collection Deadline</Text>
            <Text style={styles.paymentDeadline} selectable={false}>
              {cityManager?.deadline} from now
            </Text>
          </View>

          <View style={styles.paymentNote}>
            <Text style={styles.noteIcon}>⚠️</Text>
            <Text style={styles.noteText} selectable={false}>
              If advance is not collected within 3 days, your booking will expire and you'll need to make a new token payment.
            </Text>
          </View>
        </Animated.View>

        {/* Action Buttons */}
        <Animated.View style={[styles.actionsContainer, { opacity: fadeAnim }]}>
          <TouchableOpacity
            style={styles.actionButton}
            onPress={handleCallManager}
            activeOpacity={0.8}>
            <LinearGradient
              colors={[colors.success, '#45A049']}
              start={{ x: 0, y: 0 }}
              end={{ x: 1, y: 0 }}
              style={styles.buttonGradient}>
              <Text style={styles.actionIcon}>📞</Text>
              <Text style={styles.actionText} selectable={false}>Call Manager</Text>
            </LinearGradient>
          </TouchableOpacity>

          <TouchableOpacity
            style={styles.actionButton}
            onPress={handleMessageManager}
            activeOpacity={0.8}>
            <LinearGradient
              colors={[colors.info, '#1976D2']}
              start={{ x: 0, y: 0 }}
              end={{ x: 1, y: 0 }}
              style={styles.buttonGradient}>
              <Text style={styles.actionIcon}>💬</Text>
              <Text style={styles.actionText} selectable={false}>WhatsApp</Text>
            </LinearGradient>
          </TouchableOpacity>
        </Animated.View>

        {/* Next Steps */}
        <Animated.View style={[styles.stepsContainer, { opacity: fadeAnim }]}>
          <Text style={styles.stepsTitle} selectable={false}>What Happens Next?</Text>
          
          <View style={styles.stepItem}>
            <View style={styles.stepNumber}>
              <Text style={styles.stepNumberText} selectable={false}>1</Text>
            </View>
            <View style={styles.stepContent}>
              <Text style={styles.stepTitle} selectable={false}>City Manager Contact</Text>
              <Text style={styles.stepDescription} selectable={false}>
                Your City Manager will contact you within 3 days to collect the 20% advance payment
              </Text>
            </View>
          </View>

          <View style={styles.stepItem}>
            <View style={styles.stepNumber}>
              <Text style={styles.stepNumberText} selectable={false}>2</Text>
            </View>
            <View style={styles.stepContent}>
              <Text style={styles.stepTitle} selectable={false}>Vendor Assignment</Text>
              <Text style={styles.stepDescription} selectable={false}>
                After advance payment, vendors will be automatically assigned based on your preferences
              </Text>
            </View>
          </View>

          <View style={styles.stepItem}>
            <View style={styles.stepNumber}>
              <Text style={styles.stepNumberText} selectable={false}>3</Text>
            </View>
            <View style={styles.stepContent}>
              <Text style={styles.stepTitle} selectable={false}>Gift Creation</Text>
              <Text style={styles.stepDescription} selectable={false}>
                Upload photos for your personalized 3D wedding gift
              </Text>
            </View>
          </View>
        </Animated.View>

        {/* Additional Actions */}
        <Animated.View style={[styles.additionalActions, { opacity: fadeAnim }]}>
          <TouchableOpacity
            style={styles.secondaryButton}
            onPress={handleGiftUpload}
            activeOpacity={0.8}>
            <Text style={styles.secondaryButtonText} selectable={false}>
              🎁 Upload Gift Photos
            </Text>
          </TouchableOpacity>

          <TouchableOpacity
            style={styles.secondaryButton}
            onPress={handleViewVendors}
            activeOpacity={0.8}>
            <Text style={styles.secondaryButtonText} selectable={false}>
              👥 View Assigned Vendors
            </Text>
          </TouchableOpacity>
        </Animated.View>
      </ScrollView>
    </LinearGradient>
  );
};

const styles = StyleSheet.create({
  container: {
    flex: 1,
  },
  scrollView: {
    flex: 1,
    paddingHorizontal: spacing.lg,
  },
  loadingContainer: {
    flex: 1,
    justifyContent: 'center',
    alignItems: 'center',
  },
  loadingText: {
    fontSize: typography.fontSize.lg,
    color: colors.darkGray,
  },
  header: {
    paddingTop: spacing.xl,
    paddingBottom: spacing.lg,
    alignItems: 'center',
  },
  title: {
    fontSize: typography.fontSize['2xl'],
    fontWeight: typography.fontWeight.bold,
    color: colors.black,
    textAlign: 'center',
    marginBottom: spacing.sm,
  },
  subtitle: {
    fontSize: typography.fontSize.base,
    color: colors.darkGray,
    textAlign: 'center',
  },
  eventIdContainer: {
    backgroundColor: colors.white,
    borderRadius: 15,
    padding: spacing.lg,
    marginBottom: spacing.lg,
    alignItems: 'center',
    borderWidth: 1,
    borderColor: colors.inputBorder,
  },
  eventIdLabel: {
    fontSize: typography.fontSize.base,
    color: colors.darkGray,
    marginBottom: spacing.sm,
  },
  eventId: {
    fontSize: typography.fontSize.lg,
    fontWeight: typography.fontWeight.bold,
    color: colors.primary,
    textAlign: 'center',
  },
  managerContainer: {
    backgroundColor: colors.white,
    borderRadius: 15,
    padding: spacing.lg,
    marginBottom: spacing.lg,
    borderWidth: 1,
    borderColor: colors.inputBorder,
  },
  managerHeader: {
    flexDirection: 'row',
    alignItems: 'center',
    marginBottom: spacing.md,
  },
  managerPhoto: {
    fontSize: typography.fontSize['4xl'],
    marginRight: spacing.md,
  },
  managerInfo: {
    flex: 1,
  },
  managerName: {
    fontSize: typography.fontSize.lg,
    fontWeight: typography.fontWeight.bold,
    color: colors.black,
    marginBottom: spacing.xs,
  },
  managerCity: {
    fontSize: typography.fontSize.base,
    color: colors.darkGray,
    marginBottom: spacing.sm,
  },
  managerStats: {
    flexDirection: 'row',
    alignItems: 'center',
  },
  statText: {
    fontSize: typography.fontSize.sm,
    color: colors.darkGray,
  },
  managerDetails: {
    gap: spacing.sm,
  },
  detailItem: {
    flexDirection: 'row',
    alignItems: 'center',
  },
  detailIcon: {
    fontSize: typography.fontSize.base,
    marginRight: spacing.sm,
    width: 20,
  },
  detailText: {
    fontSize: typography.fontSize.base,
    color: colors.black,
  },
  paymentContainer: {
    backgroundColor: colors.white,
    borderRadius: 15,
    padding: spacing.lg,
    marginBottom: spacing.lg,
    borderWidth: 1,
    borderColor: colors.inputBorder,
  },
  paymentTitle: {
    fontSize: typography.fontSize.lg,
    fontWeight: typography.fontWeight.bold,
    color: colors.black,
    marginBottom: spacing.md,
  },
  paymentItem: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
    paddingVertical: spacing.sm,
    borderBottomWidth: 1,
    borderBottomColor: colors.surface,
  },
  paymentLabel: {
    fontSize: typography.fontSize.base,
    color: colors.darkGray,
  },
  paymentAmount: {
    fontSize: typography.fontSize.lg,
    fontWeight: typography.fontWeight.bold,
    color: colors.primary,
  },
  paymentDeadline: {
    fontSize: typography.fontSize.base,
    fontWeight: typography.fontWeight.medium,
    color: colors.warning,
  },
  paymentNote: {
    flexDirection: 'row',
    alignItems: 'flex-start',
    marginTop: spacing.md,
    padding: spacing.md,
    backgroundColor: '#FFF3CD',
    borderRadius: 10,
    borderWidth: 1,
    borderColor: '#FFEAA7',
  },
  noteIcon: {
    fontSize: typography.fontSize.base,
    marginRight: spacing.sm,
  },
  noteText: {
    fontSize: typography.fontSize.sm,
    color: colors.darkGray,
    lineHeight: 18,
    flex: 1,
  },
  actionsContainer: {
    flexDirection: 'row',
    gap: spacing.md,
    marginBottom: spacing.lg,
  },
  actionButton: {
    flex: 1,
    borderRadius: 15,
    overflow: 'hidden',
  },
  buttonGradient: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'center',
    paddingVertical: spacing.lg,
    gap: spacing.sm,
  },
  actionIcon: {
    fontSize: typography.fontSize.lg,
  },
  actionText: {
    fontSize: typography.fontSize.base,
    fontWeight: typography.fontWeight.bold,
    color: colors.white,
  },
  stepsContainer: {
    backgroundColor: colors.white,
    borderRadius: 15,
    padding: spacing.lg,
    marginBottom: spacing.lg,
    borderWidth: 1,
    borderColor: colors.inputBorder,
  },
  stepsTitle: {
    fontSize: typography.fontSize.lg,
    fontWeight: typography.fontWeight.bold,
    color: colors.black,
    marginBottom: spacing.md,
  },
  stepItem: {
    flexDirection: 'row',
    alignItems: 'flex-start',
    marginBottom: spacing.md,
  },
  stepNumber: {
    width: 30,
    height: 30,
    borderRadius: 15,
    backgroundColor: colors.primary,
    alignItems: 'center',
    justifyContent: 'center',
    marginRight: spacing.md,
  },
  stepNumberText: {
    fontSize: typography.fontSize.base,
    fontWeight: typography.fontWeight.bold,
    color: colors.white,
  },
  stepContent: {
    flex: 1,
  },
  stepTitle: {
    fontSize: typography.fontSize.base,
    fontWeight: typography.fontWeight.bold,
    color: colors.black,
    marginBottom: spacing.xs,
  },
  stepDescription: {
    fontSize: typography.fontSize.sm,
    color: colors.darkGray,
    lineHeight: 18,
  },
  additionalActions: {
    gap: spacing.md,
    marginBottom: spacing.xl,
  },
  secondaryButton: {
    backgroundColor: colors.white,
    borderRadius: 15,
    paddingVertical: spacing.lg,
    alignItems: 'center',
    borderWidth: 1,
    borderColor: colors.inputBorder,
  },
  secondaryButtonText: {
    fontSize: typography.fontSize.base,
    fontWeight: typography.fontWeight.medium,
    color: colors.primary,
  },
});

export default CityManagerContactScreen;

