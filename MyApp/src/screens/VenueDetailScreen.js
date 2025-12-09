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

const VenueDetailScreen = ({ navigation, route }) => {
  const venueDetails = [
    { icon: '📅', label: 'Booked for 2 Days' },
    { icon: '🛏️', label: '80 Rooms Included' },
    { icon: '📍', label: 'Banquet Hall 10,000 sq. ft.' },
    { icon: '🌳', label: 'Lawn 16,000 sq. ft.' },
    { icon: '✓', label: 'Services: Catering, Decoration' },
  ];

  const handleConfirm = () => {
    console.log('Venue confirmed');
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
        </View>

        {/* Main Content */}
        <View style={styles.contentCard}>
          {/* Title */}
          <Text style={styles.title}>Venue Details</Text>

          {/* Venue Image - Enhanced Banquet Hall */}
          <View style={styles.imageContainer}>
            <View style={styles.venueImage}>
              {/* Chandeliers */}
              <View style={styles.chandelierRow}>
                <Text style={styles.chandelier}>💡</Text>
                <Text style={styles.chandelier}>💡</Text>
                <Text style={styles.chandelier}>💡</Text>
              </View>
              
              {/* Stage Area */}
              <View style={styles.stageArea}>
                <View style={styles.arch}>
                  <Text style={styles.archEmoji}>🌺</Text>
                </View>
                <View style={styles.sofaContainer}>
                  <Text style={styles.sofa}>🛋️</Text>
                </View>
              </View>
              
              {/* Tables */}
              <View style={styles.tablesRow}>
                <Text style={styles.table}>🪑</Text>
                <Text style={styles.table}>🪑</Text>
                <Text style={styles.table}>🪑</Text>
              </View>
            </View>
          </View>

          {/* Details List */}
          <View style={styles.detailsContainer}>
            {venueDetails.map((detail, index) => (
              <View key={index} style={styles.detailCard}>
                <Text style={styles.detailIcon}>{detail.icon}</Text>
                <Text style={styles.detailLabel} selectable={false}>{detail.label}</Text>
              </View>
            ))}
          </View>

          {/* Swipe Hint */}
          <Text style={styles.swipeHint}>
            Swipe right to see more venue options in this price range
          </Text>

          {/* Confirm Button */}
          <TouchableOpacity style={styles.confirmButton} onPress={handleConfirm}>
            <Text style={styles.confirmButtonText} selectable={false}>Confirm Venue</Text>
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
          <Text style={styles.navIcon}>👤</Text>
          <Text style={styles.navLabel}>Packages</Text>
        </TouchableOpacity>
        <TouchableOpacity style={styles.navItem}>
          <Text style={styles.navIcon}>👤</Text>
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
    backgroundColor: '#E8F5F5',
  },
  scrollContent: {
    paddingHorizontal: spacing.lg,
    paddingVertical: spacing.xl,
  },
  header: {
    marginBottom: spacing.xl,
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
  contentCard: {
    backgroundColor: colors.white,
    borderRadius: 20,
    padding: spacing.xl,
    shadowColor: colors.shadow,
    shadowOffset: {
      width: 0,
      height: 4,
    },
    shadowOpacity: 0.1,
    shadowRadius: 8,
    elevation: 4,
  },
  title: {
    fontSize: typography.fontSize['2xl'],
    fontWeight: typography.fontWeight.bold,
    color: colors.primary,
    marginBottom: spacing.lg,
  },
  imageContainer: {
    marginBottom: spacing.lg,
    borderRadius: 15,
    overflow: 'hidden',
  },
  venueImage: {
    height: 220,
    backgroundColor: '#FFF8F0',
    borderRadius: 15,
    position: 'relative',
    overflow: 'hidden',
    borderWidth: 1,
    borderColor: colors.inputBorder,
  },
  chandelierRow: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    paddingHorizontal: spacing.lg,
    paddingTop: spacing.md,
  },
  chandelier: {
    fontSize: typography.fontSize['2xl'],
    opacity: 0.8,
  },
  stageArea: {
    alignItems: 'center',
    marginTop: spacing.md,
  },
  arch: {
    backgroundColor: '#FFE5E5',
    borderRadius: 50,
    paddingHorizontal: spacing.xl,
    paddingVertical: spacing.sm,
    marginBottom: spacing.xs,
  },
  archEmoji: {
    fontSize: typography.fontSize['2xl'],
  },
  sofaContainer: {
    marginTop: spacing.xs,
  },
  sofa: {
    fontSize: typography.fontSize.xl,
  },
  tablesRow: {
    flexDirection: 'row',
    justifyContent: 'space-around',
    paddingHorizontal: spacing.md,
    marginTop: spacing.md,
  },
  table: {
    fontSize: typography.fontSize.lg,
  },
  detailsContainer: {
    marginBottom: spacing.lg,
    gap: spacing.sm,
  },
  detailCard: {
    flexDirection: 'row',
    alignItems: 'center',
    backgroundColor: colors.background,
    borderRadius: 12,
    padding: spacing.md,
    borderWidth: 1,
    borderColor: colors.inputBorder,
  },
  detailIcon: {
    fontSize: typography.fontSize.lg,
    marginRight: spacing.sm,
  },
  detailLabel: {
    fontSize: typography.fontSize.base,
    color: colors.black,
    flex: 1,
  },
  swipeHint: {
    fontSize: typography.fontSize.sm,
    color: colors.primary,
    textAlign: 'center',
    marginBottom: spacing.lg,
    fontStyle: 'italic',
  },
  confirmButton: {
    backgroundColor: colors.primary,
    borderRadius: 25,
    paddingVertical: spacing.lg,
    alignItems: 'center',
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

export default VenueDetailScreen;
