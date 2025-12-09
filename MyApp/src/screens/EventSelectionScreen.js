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

const EventSelectionScreen = ({ navigation }) => {
  const [selectedEvent, setSelectedEvent] = useState(null);
  const scaleAnim = useRef(new Animated.Value(1)).current;

  const eventTypes = [
    {
      id: 'marriage',
      title: 'Marriage',
      icon: '💍',
      description: 'Plan your dream wedding',
      color: colors.primary,
    },
    {
      id: 'birthday',
      title: 'Birthday',
      icon: '🧁',
      description: 'Celebrate special moments',
      color: colors.primary,
    },
    {
      id: 'anniversary',
      title: 'Anniversary',
      icon: '📅',
      description: 'Mark milestone celebrations',
      color: colors.primary,
    },
  ];

  const handleEventSelect = (eventId) => {
    setSelectedEvent(eventId);
    
    // Add a small animation feedback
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
    if (selectedEvent) {
      // Navigate to the appropriate form based on selection
      if (selectedEvent === 'marriage') {
        navigation.navigate('BookingOptions');
      } else {
        // For now, just show an alert or navigate to a generic form
        console.log(`Selected: ${selectedEvent}`);
      }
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
          <Text style={styles.title}>What type of event{'\n'}are you planning?</Text>

          {/* Event Options */}
          <View style={styles.eventContainer}>
            {eventTypes.map((event) => (
              <Animated.View
                key={event.id}
                style={[
                  styles.eventOptionWrapper,
                  { transform: [{ scale: scaleAnim }] },
                ]}>
                <TouchableOpacity
                  style={[
                    styles.eventOption,
                    selectedEvent === event.id && styles.eventOptionSelected,
                  ]}
                  onPress={() => handleEventSelect(event.id)}
                  activeOpacity={0.8}
                  delayPressIn={0}
                  underlayColor="transparent">
                  <View style={styles.eventContent}>
                    <Text style={styles.eventIcon}>{event.icon}</Text>
                    <Text style={styles.eventTitle} selectable={false}>{event.title}</Text>
                  </View>
                </TouchableOpacity>
              </Animated.View>
            ))}
          </View>

          {/* Continue Button */}
          <TouchableOpacity
            style={[
              styles.continueButton,
              !selectedEvent && styles.continueButtonDisabled,
            ]}
            onPress={handleContinue}
            disabled={!selectedEvent}>
            <Text style={styles.continueButtonText} selectable={false}>Continue</Text>
          </TouchableOpacity>
        </View>
      </ScrollView>

      {/* Bottom Navigation */}
      <View style={styles.bottomNav}>
        <TouchableOpacity style={styles.navItem}>
          <Text style={styles.navIcon}>🏠</Text>
        </TouchableOpacity>
        <TouchableOpacity style={styles.navItem}>
          <Text style={styles.navIcon}>📄</Text>
        </TouchableOpacity>
        <TouchableOpacity style={styles.navItem}>
          <Text style={styles.navIcon}>👤</Text>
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
  eventContainer: {
    marginBottom: spacing['2xl'],
  },
  eventOptionWrapper: {
    marginBottom: spacing.lg,
  },
  eventContent: {
    flexDirection: 'row',
    alignItems: 'center',
    flex: 1,
  },
  eventOption: {
    backgroundColor: colors.background,
    borderRadius: 15,
    paddingVertical: spacing.lg,
    paddingHorizontal: spacing.xl,
    borderWidth: 1.5,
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
  eventOptionSelected: {
    borderColor: colors.primary,
    backgroundColor: `${colors.primary}10`,
  },
  eventIcon: {
    fontSize: typography.fontSize['2xl'],
    marginRight: spacing.lg,
  },
  eventTitle: {
    fontSize: typography.fontSize.lg,
    fontWeight: typography.fontWeight.semibold,
    color: colors.black,
    flex: 1,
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
    padding: spacing.sm,
  },
  navIcon: {
    fontSize: typography.fontSize.xl,
  },
});

export default EventSelectionScreen;