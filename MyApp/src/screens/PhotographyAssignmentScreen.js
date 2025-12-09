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
  Alert,
} from 'react-native';
import { colors, typography, spacing } from '../theme';

const { width, height } = Dimensions.get('window');

  const PhotographyAssignmentScreen = ({ navigation, route }) => {
  const { formData } = route.params || {};
  const yourCity = formData?.yourCity || 'Bhopal';
  const weddingCity = formData?.weddingCity || 'Udaipur';
  
  const [photographyEvents, setPhotographyEvents] = useState([
    {
      id: 'pre-wedding',
      name: 'Pre-Wedding Shoot',
      location: `${yourCity} - Lake Palace`,
      locationCity: yourCity,
      date: formData?.eventDate || '15 Dec 2024',
      icon: '📸',
      assigned: false,
      photographer: null,
      assignmentType: 'yourCity',
    },
    {
      id: 'wedding-day',
      name: 'Wedding Day Photography',
      location: `${weddingCity} - Grand Banquet Hall`,
      locationCity: weddingCity,
      date: formData?.eventDate || '20 Dec 2024',
      icon: '📷',
      assigned: false,
      photographer: null,
      assignmentType: 'weddingCity',
    },
    {
      id: 'reception',
      name: 'Reception Photography',
      location: `${weddingCity} - Grand Banquet Hall`,
      locationCity: weddingCity,
      date: formData?.eventDate || '20 Dec 2024',
      icon: '📹',
      assigned: false,
      photographer: null,
      assignmentType: 'weddingCity',
    },
  ]);

  const [isAssigning, setIsAssigning] = useState(false);

  // Mock photographers based on city
  const photographersByCity = {
    'Bhopal': [
      { id: 'bhopal1', name: 'Bhopal Photography Studio', rating: 4.8, city: 'Bhopal', specialty: 'Pre-Wedding' },
      { id: 'bhopal2', name: 'City Shots', rating: 4.9, city: 'Bhopal', specialty: 'Pre-Wedding' },
    ],
    'Udaipur': [
      { id: 'udaipur1', name: 'Udaipur Wedding Stories', rating: 4.9, city: 'Udaipur', specialty: 'Wedding Day' },
      { id: 'udaipur2', name: 'Rajesh Photography', rating: 4.8, city: 'Udaipur', specialty: 'Wedding Day' },
      { id: 'udaipur3', name: 'Lake Palace Shots', rating: 4.7, city: 'Udaipur', specialty: 'Wedding Day' },
    ],
  };

  const handleAssignPhotographers = () => {
    setIsAssigning(true);
    
    // Simulate photographer assignment logic with city-based logic
    setTimeout(() => {
      const updatedEvents = photographyEvents.map((event) => {
        let photographer = null;
        
        // Location-based assignment logic
        if (event.assignmentType === 'yourCity') {
          // Pre-Wedding Shoot: Assign from "Your City"
          const photographers = photographersByCity[event.locationCity] || photographersByCity['Bhopal'];
          photographer = photographers[0]; // Best rated photographer from Your City
        } else if (event.assignmentType === 'weddingCity') {
          // Wedding Day Photography & Reception: Assign from "Wedding City"
          const photographers = photographersByCity[event.locationCity] || photographersByCity['Udaipur'];
          photographer = photographers[0]; // Best rated photographer from Wedding City
        }

        return {
          ...event,
          assigned: true,
          photographer: photographer,
        };
      });

      setPhotographyEvents(updatedEvents);
      setIsAssigning(false);

      Alert.alert(
        '🎉 Photographers Assigned!',
        `Pre-Wedding: ${yourCity} photographer\nWedding & Reception: ${weddingCity} photographers\n\nAssigned based on location logic!`,
        [
          { text: 'OK', onPress: () => navigation.navigate('PackagesGallery', { formData }) }
        ]
      );
    }, 2000);
  };

  return (
    <View style={styles.container}>
      <StatusBar barStyle="dark-content" backgroundColor={colors.background} />
      
      <ScrollView
        contentContainerStyle={styles.scrollContent}
        showsVerticalScrollIndicator={false}>
        
        {/* Title Section */}
        <View style={styles.header}>
          <TouchableOpacity style={styles.backButton} onPress={() => navigation.goBack()}>
            <Text style={styles.backIcon}>←</Text>
          </TouchableOpacity>
        </View>

        <Text style={styles.title}>Photography Location & Assignment</Text>
        <Text style={styles.subtitle}>Your Wedding Shoots</Text>

        {/* Location Logic Info */}
        <View style={styles.infoBanner}>
          <Text style={styles.infoIcon}>📍</Text>
          <View style={styles.infoContent}>
            <Text style={styles.infoTitle} selectable={false}>Location-Based Assignment</Text>
            <Text style={styles.infoText} selectable={false}>
              Pre-Wedding Shoot → {yourCity} photographer{'\n'}
              Wedding Day & Reception → {weddingCity} photographers
            </Text>
          </View>
        </View>

        {/* Photography Events */}
        <View style={styles.eventsContainer}>
          {photographyEvents.map((event) => (
            <View key={event.id} style={styles.eventCard}>
              <View style={styles.eventIconContainer}>
                <Text style={styles.eventIcon}>{event.icon}</Text>
              </View>
              <View style={styles.eventInfo}>
                <Text style={styles.eventName} selectable={false}>{event.name}</Text>
                <Text style={styles.eventDetail} selectable={false}>Eg., {event.location}</Text>
              </View>
              <View style={styles.eventDateContainer}>
                <Text style={styles.eventDate} selectable={false}>{event.date}</Text>
                <Text style={styles.calendarIcon}>📅</Text>
              </View>
            </View>
          ))}
        </View>

        {/* Confirm Button */}
        <TouchableOpacity
          style={[
            styles.confirmButton,
            isAssigning && styles.confirmButtonDisabled,
          ]}
          onPress={handleAssignPhotographers}
          disabled={isAssigning}>
          <Text style={styles.confirmButtonText} selectable={false}>
            {isAssigning ? 'Assigning...' : 'Confirm & Customize'}
          </Text>
        </TouchableOpacity>

        {/* Info Section */}
        {photographyEvents.some(e => e.assigned) && (
          <View style={styles.infoCard}>
            <Text style={styles.infoTitle} selectable={false}>Assignment Summary</Text>
            {photographyEvents
              .filter(e => e.assigned)
              .map(event => (
                <View key={event.id} style={styles.infoItem}>
                  <Text style={styles.infoEventName} selectable={false}>{event.name}</Text>
                  <Text style={styles.infoPhotographer} selectable={false}>
                    → {event.photographer.name}
                  </Text>
                </View>
              ))}
          </View>
        )}
      </ScrollView>

      {/* Bottom Navigation */}
      <View style={styles.bottomNav}>
        <TouchableOpacity style={styles.navItem}>
          <Text style={styles.navIcon}>🏠</Text>
          <Text style={styles.navLabel}>Home</Text>
        </TouchableOpacity>
        <TouchableOpacity style={[styles.navItem, styles.navItemActive]}>
          <Text style={styles.navIcon}>📸</Text>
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
    marginBottom: spacing.lg,
  },
  backButton: {
    width: 40,
    height: 40,
    justifyContent: 'center',
    alignItems: 'center',
  },
  backIcon: {
    fontSize: typography.fontSize.xl,
    color: colors.primary,
    fontWeight: typography.fontWeight.bold,
  },
  title: {
    fontSize: typography.fontSize['2xl'],
    fontWeight: typography.fontWeight.bold,
    color: colors.black,
    marginBottom: spacing.sm,
  },
  subtitle: {
    fontSize: typography.fontSize.lg,
    color: colors.gray,
    marginBottom: spacing.lg,
  },
  infoBanner: {
    flexDirection: 'row',
    backgroundColor: `${colors.primary}10`,
    borderRadius: 15,
    padding: spacing.md,
    marginBottom: spacing.xl,
    borderWidth: 1,
    borderColor: colors.primary,
    alignItems: 'center',
  },
  infoIcon: {
    fontSize: typography.fontSize.xl,
    marginRight: spacing.sm,
  },
  infoContent: {
    flex: 1,
  },
  infoTitle: {
    fontSize: typography.fontSize.base,
    fontWeight: typography.fontWeight.bold,
    color: colors.primary,
    marginBottom: spacing.xs,
  },
  infoText: {
    fontSize: typography.fontSize.sm,
    color: colors.black,
    lineHeight: 18,
  },
  eventsContainer: {
    marginBottom: spacing.xl,
    gap: spacing.lg,
  },
  eventCard: {
    flexDirection: 'row',
    backgroundColor: colors.background,
    borderRadius: 15,
    padding: spacing.lg,
    borderWidth: 1,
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
  eventIconContainer: {
    width: 50,
    height: 50,
    borderRadius: 25,
    backgroundColor: colors.primary,
    justifyContent: 'center',
    alignItems: 'center',
    marginRight: spacing.md,
  },
  eventIcon: {
    fontSize: typography.fontSize.xl,
  },
  eventInfo: {
    flex: 1,
  },
  eventName: {
    fontSize: typography.fontSize.lg,
    fontWeight: typography.fontWeight.bold,
    color: colors.black,
    marginBottom: spacing.xs,
  },
  eventDetail: {
    fontSize: typography.fontSize.sm,
    color: colors.gray,
  },
  eventDateContainer: {
    alignItems: 'flex-end',
    justifyContent: 'center',
  },
  eventDate: {
    fontSize: typography.fontSize.base,
    color: colors.gray,
    marginBottom: spacing.xs,
  },
  calendarIcon: {
    fontSize: typography.fontSize.base,
  },
  confirmButton: {
    backgroundColor: colors.primary,
    borderRadius: 25,
    paddingVertical: spacing.lg,
    alignItems: 'center',
    marginBottom: spacing.xl,
    shadowColor: colors.primary,
    shadowOffset: {
      width: 0,
      height: 4,
    },
    shadowOpacity: 0.3,
    shadowRadius: 8,
    elevation: 4,
  },
  confirmButtonDisabled: {
    opacity: 0.6,
  },
  confirmButtonText: {
    color: colors.white,
    fontSize: typography.fontSize.lg,
    fontWeight: typography.fontWeight.semibold,
  },
  infoCard: {
    backgroundColor: `${colors.primary}10`,
    borderRadius: 15,
    padding: spacing.lg,
    borderWidth: 1,
    borderColor: colors.primary,
    marginBottom: spacing.xl,
  },
  infoTitle: {
    fontSize: typography.fontSize.lg,
    fontWeight: typography.fontWeight.bold,
    color: colors.primary,
    marginBottom: spacing.md,
  },
  infoItem: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    paddingVertical: spacing.sm,
    borderBottomWidth: 1,
    borderBottomColor: colors.inputBorder,
  },
  infoEventName: {
    fontSize: typography.fontSize.base,
    color: colors.black,
    flex: 1,
  },
  infoPhotographer: {
    fontSize: typography.fontSize.base,
    color: colors.primary,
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

export default PhotographyAssignmentScreen;