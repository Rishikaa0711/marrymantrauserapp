import React, { useState, useEffect } from 'react';
import {
  View,
  Text,
  StyleSheet,
  TouchableOpacity,
  ScrollView,
  Alert,
  Animated,
} from 'react-native';
import LinearGradient from 'react-native-linear-gradient';
import { colors, typography, spacing } from '../theme';

const BookingConfirmationScreen = ({ navigation, route }) => {
  const { formData, selectedPackage, paymentPolicy } = route.params;
  const [eventId, setEventId] = useState('');
  const [isProcessing, setIsProcessing] = useState(false);
  const [paymentSuccess, setPaymentSuccess] = useState(false);
  const fadeAnim = new Animated.Value(0);

  useEffect(() => {
    generateEventId();
    Animated.timing(fadeAnim, {
      toValue: 1,
      duration: 1000,
      useNativeDriver: true,
    }).start();
  }, []);

  const generateEventId = () => {
    // Generate Event ID: MM-24JA-0720-WED-00123-G9
    const year = new Date().getFullYear().toString().slice(-2);
    const cityCode = getCityCode(formData.weddingCity);
    const month = String(new Date().getMonth() + 1).padStart(2, '0');
    const day = String(new Date().getDate()).padStart(2, '0');
    const eventType = 'WED';
    const bookingNumber = String(Math.floor(Math.random() * 1000) + 1).padStart(5, '0');
    const randomSuffix = Math.random().toString(36).substring(2, 4).toUpperCase();
    
    const generatedId = `MM-${year}${cityCode}-${month}${day}-${eventType}-${bookingNumber}-${randomSuffix}`;
    setEventId(generatedId);
  };

  const getCityCode = (city) => {
    const cityCodes = {
      'Jaipur': 'JA',
      'Delhi': 'DL',
      'Mumbai': 'MU',
      'Udaipur': 'UD',
      'Bhopal': 'BP',
      'Indore': 'IN',
    };
    return cityCodes[city] || 'XX';
  };

  const handleTokenPayment = () => {
    setIsProcessing(true);
    
    // Simulate payment processing
    setTimeout(() => {
      setIsProcessing(false);
      setPaymentSuccess(true);
      
      Alert.alert(
        '🎉 Payment Successful!',
        `Your booking is confirmed!\n\nEvent ID: ${eventId}\n\nYour City Manager will contact you within 3 days to collect the 20% advance payment.`,
        [
          {
            text: 'View City Manager',
            onPress: () => navigation.navigate('CityManagerContact', {
              eventId,
              formData,
              selectedPackage,
              paymentPolicy,
            }),
          },
        ]
      );
    }, 3000);
  };

  const renderPaymentButton = () => {
    if (paymentSuccess) {
      return (
        <TouchableOpacity
          style={styles.successButton}
          onPress={() => navigation.navigate('CityManagerContact', {
            eventId,
            formData,
            selectedPackage,
            paymentPolicy,
          })}
          activeOpacity={0.8}>
          <LinearGradient
            colors={[colors.success, '#45A049']}
            start={{ x: 0, y: 0 }}
            end={{ x: 1, y: 0 }}
            style={styles.buttonGradient}>
            <Text style={styles.buttonText} selectable={false}>
              View City Manager Details
            </Text>
          </LinearGradient>
        </TouchableOpacity>
      );
    }

    return (
      <TouchableOpacity
        style={[styles.paymentButton, isProcessing && styles.processingButton]}
        onPress={handleTokenPayment}
        disabled={isProcessing}
        activeOpacity={0.8}>
        <LinearGradient
          colors={gradients.accent.colors}
          start={gradients.accent.start}
          end={gradients.accent.end}
          style={styles.buttonGradient}>
          {isProcessing ? (
            <Text style={styles.buttonText} selectable={false}>
              Processing Payment...
            </Text>
          ) : (
            <Text style={styles.buttonText} selectable={false}>
              Pay ₹5,000 Token Amount
            </Text>
          )}
        </LinearGradient>
      </TouchableOpacity>
    );
  };

  return (
    <LinearGradient
      colors={gradients.background.colors}
      start={gradients.background.start}
      end={gradients.background.end}
      style={styles.container}>
      <ScrollView style={styles.scrollView} showsVerticalScrollIndicator={false}>
        {/* Header */}
        <Animated.View style={[styles.header, { opacity: fadeAnim }]}>
          <Text style={styles.title} selectable={false}>Confirm Your Booking</Text>
          <Text style={styles.subtitle} selectable={false}>
            Review your package details and complete the token payment
          </Text>
        </Animated.View>

        {/* Event ID */}
        <Animated.View style={[styles.eventIdContainer, { opacity: fadeAnim }]}>
          <Text style={styles.eventIdLabel} selectable={false}>Your Event ID</Text>
          <Text style={styles.eventId} selectable={false}>{eventId}</Text>
          <Text style={styles.eventIdNote} selectable={false}>
            Save this ID for all future reference and communication
          </Text>
        </Animated.View>

        {/* Package Summary */}
        <Animated.View style={[styles.summaryContainer, { opacity: fadeAnim }]}>
          <Text style={styles.summaryTitle} selectable={false}>Package Summary</Text>
          
          <View style={styles.summaryItem}>
            <Text style={styles.summaryLabel} selectable={false}>Package</Text>
            <Text style={styles.summaryValue} selectable={false}>
              ₹{selectedPackage?.price?.toLocaleString() || '5,00,000'}
            </Text>
          </View>

          <View style={styles.summaryItem}>
            <Text style={styles.summaryLabel} selectable={false}>Event Side</Text>
            <Text style={styles.summaryValue} selectable={false}>
              {formData.eventSide === 'bride' ? 'Bride Side 👰' : 'Groom Side 🤵'}
            </Text>
          </View>

          <View style={styles.summaryItem}>
            <Text style={styles.summaryLabel} selectable={false}>Event Date</Text>
            <Text style={styles.summaryValue} selectable={false}>
              {formData.eventDate}
            </Text>
          </View>

          <View style={styles.summaryItem}>
            <Text style={styles.summaryLabel} selectable={false}>Wedding City</Text>
            <Text style={styles.summaryValue} selectable={false}>
              {formData.weddingCity}
            </Text>
          </View>

          <View style={styles.summaryItem}>
            <Text style={styles.summaryLabel} selectable={false}>Guest Count</Text>
            <Text style={styles.summaryValue} selectable={false}>
              {formData.guestCount} guests
            </Text>
          </View>
        </Animated.View>

        {/* Payment Policy */}
        <Animated.View style={[styles.policyContainer, { opacity: fadeAnim }]}>
          <Text style={styles.policyTitle} selectable={false}>Selected Payment Policy</Text>
          <Text style={styles.policyName} selectable={false}>
            {paymentPolicy?.title}
          </Text>
          <Text style={styles.policyDescription} selectable={false}>
            {paymentPolicy?.description}
          </Text>
        </Animated.View>

        {/* Payment Breakdown */}
        <Animated.View style={[styles.paymentContainer, { opacity: fadeAnim }]}>
          <Text style={styles.paymentTitle} selectable={false}>Payment Breakdown</Text>
          
          <View style={styles.paymentItem}>
            <Text style={styles.paymentLabel} selectable={false}>Token Payment (Now)</Text>
            <Text style={styles.paymentAmount} selectable={false}>₹5,000</Text>
          </View>

          <View style={styles.paymentItem}>
            <Text style={styles.paymentLabel} selectable={false}>20% Advance (Within 3 days)</Text>
            <Text style={styles.paymentAmount} selectable={false}>
              ₹{Math.round((selectedPackage?.price || 500000) * 0.2).toLocaleString()}
            </Text>
          </View>

          <View style={styles.paymentItem}>
            <Text style={styles.paymentLabel} selectable={false}>Remaining Amount</Text>
            <Text style={styles.paymentAmount} selectable={false}>
              ₹{Math.round((selectedPackage?.price || 500000) * 0.8).toLocaleString()}
            </Text>
          </View>

          <View style={styles.totalContainer}>
            <Text style={styles.totalLabel} selectable={false}>Total Package Value</Text>
            <Text style={styles.totalAmount} selectable={false}>
              ₹{selectedPackage?.price?.toLocaleString() || '5,00,000'}
            </Text>
          </View>
        </Animated.View>

        {/* Important Notes */}
        <Animated.View style={[styles.notesContainer, { opacity: fadeAnim }]}>
          <Text style={styles.notesTitle} selectable={false}>Important Notes</Text>
          
          <View style={styles.noteItem}>
            <Text style={styles.noteIcon}>📞</Text>
            <Text style={styles.noteText} selectable={false}>
              Your City Manager will contact you within 3 days to collect the 20% advance payment
            </Text>
          </View>

          <View style={styles.noteItem}>
            <Text style={styles.noteIcon}>⏰</Text>
            <Text style={styles.noteText} selectable={false}>
              If advance is not collected within 3 days, your booking will expire
            </Text>
          </View>

          <View style={styles.noteItem}>
            <Text style={styles.noteIcon}>🎁</Text>
            <Text style={styles.noteText} selectable={false}>
              You'll receive a personalized 3D wedding gift after advance payment
            </Text>
          </View>

          <View style={styles.noteItem}>
            <Text style={styles.noteIcon}>👥</Text>
            <Text style={styles.noteText} selectable={false}>
              Vendors will be assigned only after 20% advance is received
            </Text>
          </View>
        </Animated.View>
      </ScrollView>

      {/* Payment Button */}
      <View style={styles.buttonContainer}>
        {renderPaymentButton()}
      </View>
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
    lineHeight: 22,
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
    marginBottom: spacing.sm,
  },
  eventIdNote: {
    fontSize: typography.fontSize.sm,
    color: colors.darkGray,
    textAlign: 'center',
  },
  summaryContainer: {
    backgroundColor: colors.white,
    borderRadius: 15,
    padding: spacing.lg,
    marginBottom: spacing.lg,
    borderWidth: 1,
    borderColor: colors.inputBorder,
  },
  summaryTitle: {
    fontSize: typography.fontSize.lg,
    fontWeight: typography.fontWeight.bold,
    color: colors.black,
    marginBottom: spacing.md,
  },
  summaryItem: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
    paddingVertical: spacing.sm,
    borderBottomWidth: 1,
    borderBottomColor: colors.surface,
  },
  summaryLabel: {
    fontSize: typography.fontSize.base,
    color: colors.darkGray,
  },
  summaryValue: {
    fontSize: typography.fontSize.base,
    fontWeight: typography.fontWeight.medium,
    color: colors.black,
  },
  policyContainer: {
    backgroundColor: colors.white,
    borderRadius: 15,
    padding: spacing.lg,
    marginBottom: spacing.lg,
    borderWidth: 1,
    borderColor: colors.inputBorder,
  },
  policyTitle: {
    fontSize: typography.fontSize.lg,
    fontWeight: typography.fontWeight.bold,
    color: colors.black,
    marginBottom: spacing.sm,
  },
  policyName: {
    fontSize: typography.fontSize.base,
    fontWeight: typography.fontWeight.medium,
    color: colors.primary,
    marginBottom: spacing.sm,
  },
  policyDescription: {
    fontSize: typography.fontSize.sm,
    color: colors.darkGray,
    lineHeight: 18,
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
    fontSize: typography.fontSize.base,
    fontWeight: typography.fontWeight.medium,
    color: colors.black,
  },
  totalContainer: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
    paddingVertical: spacing.md,
    marginTop: spacing.sm,
    borderTopWidth: 2,
    borderTopColor: colors.primary,
  },
  totalLabel: {
    fontSize: typography.fontSize.lg,
    fontWeight: typography.fontWeight.bold,
    color: colors.black,
  },
  totalAmount: {
    fontSize: typography.fontSize.lg,
    fontWeight: typography.fontWeight.bold,
    color: colors.primary,
  },
  notesContainer: {
    backgroundColor: colors.white,
    borderRadius: 15,
    padding: spacing.lg,
    marginBottom: spacing.xl,
    borderWidth: 1,
    borderColor: colors.inputBorder,
  },
  notesTitle: {
    fontSize: typography.fontSize.lg,
    fontWeight: typography.fontWeight.bold,
    color: colors.black,
    marginBottom: spacing.md,
  },
  noteItem: {
    flexDirection: 'row',
    alignItems: 'flex-start',
    marginBottom: spacing.sm,
  },
  noteIcon: {
    fontSize: typography.fontSize.base,
    marginRight: spacing.sm,
    marginTop: 2,
  },
  noteText: {
    fontSize: typography.fontSize.sm,
    color: colors.darkGray,
    lineHeight: 18,
    flex: 1,
  },
  buttonContainer: {
    paddingHorizontal: spacing.lg,
    paddingBottom: spacing.xl,
  },
  paymentButton: {
    borderRadius: 15,
    overflow: 'hidden',
  },
  processingButton: {
    opacity: 0.7,
  },
  successButton: {
    borderRadius: 15,
    overflow: 'hidden',
  },
  buttonGradient: {
    paddingVertical: spacing.lg,
    alignItems: 'center',
  },
  buttonText: {
    fontSize: typography.fontSize.lg,
    fontWeight: typography.fontWeight.bold,
    color: colors.white,
  },
});

export default BookingConfirmationScreen;

