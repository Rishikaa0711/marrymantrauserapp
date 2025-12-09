import React, { useState } from 'react';
import {
  View,
  Text,
  StyleSheet,
  TouchableOpacity,
  ScrollView,
  Alert,
} from 'react-native';
import LinearGradient from 'react-native-linear-gradient';
import { colors, typography, spacing } from '../theme';

const PaymentPolicyScreen = ({ navigation, route }) => {
  const { formData, selectedPackage } = route.params;
  const [selectedPolicy, setSelectedPolicy] = useState(null);

  const paymentPolicies = [
    {
      id: 1,
      title: '50% Before + 50% On Event Day',
      description: 'Pay 50% of the remaining amount before the event and 50% on the day of the event.',
      phases: [
        { phase: 'Advance Payment', amount: '20%', timing: 'Immediately' },
        { phase: 'Mid Payment', amount: '50%', timing: 'Before Event' },
        { phase: 'Final Payment', amount: '30%', timing: 'On Event Day' },
      ],
    },
    {
      id: 2,
      title: '40% Before + 60% After Event',
      description: 'Pay 40% of the remaining amount before the event and 60% after the event completion.',
      phases: [
        { phase: 'Advance Payment', amount: '20%', timing: 'Immediately' },
        { phase: 'Mid Payment', amount: '40%', timing: 'Before Event' },
        { phase: 'Final Payment', amount: '40%', timing: 'After Event' },
      ],
    },
    {
      id: 3,
      title: '100% On Event Day',
      description: 'Pay the entire remaining amount on the day of the event.',
      phases: [
        { phase: 'Advance Payment', amount: '20%', timing: 'Immediately' },
        { phase: 'Final Payment', amount: '80%', timing: 'On Event Day' },
      ],
    },
    {
      id: 4,
      title: '30% Before + 70% After Event',
      description: 'Pay 30% of the remaining amount before the event and 70% after the event completion.',
      phases: [
        { phase: 'Advance Payment', amount: '20%', timing: 'Immediately' },
        { phase: 'Mid Payment', amount: '30%', timing: 'Before Event' },
        { phase: 'Final Payment', amount: '50%', timing: 'After Event' },
      ],
    },
    {
      id: 5,
      title: '20% Before + 80% After Event',
      description: 'Pay 20% of the remaining amount before the event and 80% after the event completion.',
      phases: [
        { phase: 'Advance Payment', amount: '20%', timing: 'Immediately' },
        { phase: 'Mid Payment', amount: '20%', timing: 'Before Event' },
        { phase: 'Final Payment', amount: '60%', timing: 'After Event' },
      ],
    },
  ];

  const handlePolicySelect = (policy) => {
    setSelectedPolicy(policy);
  };

  const handleContinue = () => {
    if (!selectedPolicy) {
      Alert.alert('Select Payment Policy', 'Please select a payment policy to continue.');
      return;
    }

    navigation.navigate('BookingConfirmation', {
      formData,
      selectedPackage,
      paymentPolicy: selectedPolicy,
    });
  };

  const renderPolicyCard = (policy) => {
    const isSelected = selectedPolicy?.id === policy.id;

    return (
      <TouchableOpacity
        key={policy.id}
        style={[styles.policyCard, isSelected && styles.selectedPolicyCard]}
        onPress={() => handlePolicySelect(policy)}
        activeOpacity={0.7}
        delayPressIn={0}>
        <View style={styles.policyHeader}>
          <View style={styles.policyTitleContainer}>
            <Text style={[styles.policyTitle, isSelected && styles.selectedText]} selectable={false}>
              {policy.title}
            </Text>
            {isSelected && <Text style={styles.selectedIcon}>✓</Text>}
          </View>
          <Text style={[styles.policyDescription, isSelected && styles.selectedText]} selectable={false}>
            {policy.description}
          </Text>
        </View>

        <View style={styles.phasesContainer}>
          {policy.phases.map((phase, index) => (
            <View key={index} style={styles.phaseItem}>
              <View style={styles.phaseInfo}>
                <Text style={[styles.phaseName, isSelected && styles.selectedText]} selectable={false}>
                  {phase.phase}
                </Text>
                <Text style={[styles.phaseAmount, isSelected && styles.selectedText]} selectable={false}>
                  {phase.amount}
                </Text>
              </View>
              <Text style={[styles.phaseTiming, isSelected && styles.selectedText]} selectable={false}>
                {phase.timing}
              </Text>
            </View>
          ))}
        </View>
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
        <View style={styles.header}>
          <Text style={styles.title} selectable={false}>Choose Payment Policy</Text>
          <Text style={styles.subtitle} selectable={false}>
            Select how you'd like to pay for your wedding package. Only vendors who accept your chosen policy will be assigned.
          </Text>
        </View>

        {/* Package Summary */}
        <View style={styles.packageSummary}>
          <Text style={styles.summaryTitle} selectable={false}>Package Summary</Text>
          <View style={styles.summaryDetails}>
            <Text style={styles.summaryText} selectable={false}>
              Package: ₹{selectedPackage?.price || '5,00,000'}
            </Text>
            <Text style={styles.summaryText} selectable={false}>
              Advance (20%): ₹{Math.round((selectedPackage?.price || 500000) * 0.2).toLocaleString()}
            </Text>
            <Text style={styles.summaryText} selectable={false}>
              Remaining (80%): ₹{Math.round((selectedPackage?.price || 500000) * 0.8).toLocaleString()}
            </Text>
          </View>
        </View>

        {/* Payment Policies */}
        <View style={styles.policiesContainer}>
          <Text style={styles.sectionTitle} selectable={false}>Available Payment Policies</Text>
          {paymentPolicies.map(renderPolicyCard)}
        </View>

        {/* Important Note */}
        <View style={styles.noteContainer}>
          <Text style={styles.noteIcon}>ℹ️</Text>
          <Text style={styles.noteText} selectable={false}>
            Your selected policy will determine which vendors are assigned to your event. Only vendors who have pre-approved this payment policy will be eligible for assignment.
          </Text>
        </View>
      </ScrollView>

      {/* Continue Button */}
      <View style={styles.buttonContainer}>
        <TouchableOpacity
          style={[styles.continueButton, !selectedPolicy && styles.disabledButton]}
          onPress={handleContinue}
          disabled={!selectedPolicy}
          activeOpacity={0.8}>
          <LinearGradient
            colors={selectedPolicy ? gradients.accent.colors : [colors.lightGray, colors.lightGray]}
            start={gradients.accent.start}
            end={gradients.accent.end}
            style={styles.buttonGradient}>
            <Text style={[styles.buttonText, !selectedPolicy && styles.disabledText]} selectable={false}>
              Continue to Booking
            </Text>
          </LinearGradient>
        </TouchableOpacity>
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
  packageSummary: {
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
  summaryDetails: {
    gap: spacing.sm,
  },
  summaryText: {
    fontSize: typography.fontSize.base,
    color: colors.darkGray,
  },
  policiesContainer: {
    marginBottom: spacing.lg,
  },
  sectionTitle: {
    fontSize: typography.fontSize.lg,
    fontWeight: typography.fontWeight.bold,
    color: colors.black,
    marginBottom: spacing.md,
  },
  policyCard: {
    backgroundColor: colors.white,
    borderRadius: 15,
    padding: spacing.lg,
    marginBottom: spacing.md,
    borderWidth: 2,
    borderColor: colors.inputBorder,
  },
  selectedPolicyCard: {
    borderColor: colors.primary,
    backgroundColor: '#F0F9F9',
  },
  policyHeader: {
    marginBottom: spacing.md,
  },
  policyTitleContainer: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
    marginBottom: spacing.sm,
  },
  policyTitle: {
    fontSize: typography.fontSize.lg,
    fontWeight: typography.fontWeight.bold,
    color: colors.black,
    flex: 1,
  },
  selectedIcon: {
    fontSize: typography.fontSize.lg,
    color: colors.primary,
    fontWeight: typography.fontWeight.bold,
  },
  policyDescription: {
    fontSize: typography.fontSize.base,
    color: colors.darkGray,
    lineHeight: 20,
  },
  selectedText: {
    color: colors.primary,
  },
  phasesContainer: {
    gap: spacing.sm,
  },
  phaseItem: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
    paddingVertical: spacing.sm,
    paddingHorizontal: spacing.md,
    backgroundColor: colors.surface,
    borderRadius: 10,
  },
  phaseInfo: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: spacing.md,
  },
  phaseName: {
    fontSize: typography.fontSize.base,
    color: colors.black,
    fontWeight: typography.fontWeight.medium,
  },
  phaseAmount: {
    fontSize: typography.fontSize.base,
    color: colors.primary,
    fontWeight: typography.fontWeight.bold,
  },
  phaseTiming: {
    fontSize: typography.fontSize.sm,
    color: colors.darkGray,
  },
  noteContainer: {
    flexDirection: 'row',
    backgroundColor: colors.white,
    borderRadius: 15,
    padding: spacing.lg,
    marginBottom: spacing.xl,
    borderWidth: 1,
    borderColor: colors.inputBorder,
  },
  noteIcon: {
    fontSize: typography.fontSize.lg,
    marginRight: spacing.sm,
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
  continueButton: {
    borderRadius: 15,
    overflow: 'hidden',
  },
  disabledButton: {
    opacity: 0.6,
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
  disabledText: {
    color: colors.darkGray,
  },
});

export default PaymentPolicyScreen;

