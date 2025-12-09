import React, { useState } from 'react';
import {
  View,
  Text,
  StyleSheet,
  TouchableOpacity,
  ScrollView,
  Alert,
  Image,
} from 'react-native';
import LinearGradient from 'react-native-linear-gradient';
import { colors, typography, spacing } from '../theme';

const GiftUploadScreen = ({ navigation, route }) => {
  const { eventId, formData, selectedPackage, paymentPolicy } = route.params;
  const [uploadedPhotos, setUploadedPhotos] = useState({
    bride: null,
    groom: null,
  });
  const [uploadedVideos, setUploadedVideos] = useState({
    bride: null,
    groom: null,
  });

  const handlePhotoUpload = (person) => {
    Alert.alert(
      'Upload Photo',
      `Upload a clear front-facing photo of the ${person}`,
      [
        { text: 'Cancel', style: 'cancel' },
        { text: 'Upload', onPress: () => simulatePhotoUpload(person) },
      ]
    );
  };

  const handleVideoUpload = (person) => {
    Alert.alert(
      'Upload Video',
      `Upload a short front-facing video of the ${person} for the most realistic 3D gift`,
      [
        { text: 'Cancel', style: 'cancel' },
        { text: 'Upload', onPress: () => simulateVideoUpload(person) },
      ]
    );
  };

  const simulatePhotoUpload = (person) => {
    // Simulate photo upload
    setUploadedPhotos(prev => ({
      ...prev,
      [person]: `Photo of ${person} uploaded`,
    }));
    
    Alert.alert(
      'Photo Uploaded',
      `Photo of ${person} has been uploaded successfully. For an even more realistic 3D gift, consider uploading a video instead.`,
      [{ text: 'OK' }]
    );
  };

  const simulateVideoUpload = (person) => {
    // Simulate video upload
    setUploadedVideos(prev => ({
      ...prev,
      [person]: `Video of ${person} uploaded`,
    }));
    
    Alert.alert(
      'Video Uploaded',
      `Video of ${person} has been uploaded successfully. This will give you the most realistic 3D gift result.`,
      [{ text: 'OK' }]
    );
  };

  const handleSkip = () => {
    Alert.alert(
      'Skip Gift Upload',
      'A default gift with standard faces will be created. You can upload photos later if needed.',
      [
        { text: 'Cancel', style: 'cancel' },
        { text: 'Skip', onPress: () => navigation.navigate('Home') },
      ]
    );
  };

  const handleContinue = () => {
    const hasAnyUpload = uploadedPhotos.bride || uploadedPhotos.groom || uploadedVideos.bride || uploadedVideos.groom;
    
    if (!hasAnyUpload) {
      Alert.alert(
        'No Photos Uploaded',
        'Please upload at least one photo or video, or skip to create a default gift.',
        [{ text: 'OK' }]
      );
      return;
    }

    Alert.alert(
      'Gift Order Confirmed',
      'Your personalized 3D wedding gift will be delivered to your home address 5 days before your wedding date.',
      [
        { text: 'OK', onPress: () => navigation.navigate('Home') }
      ]
    );
  };

  const renderUploadSection = (person, title) => {
    const hasPhoto = uploadedPhotos[person];
    const hasVideo = uploadedVideos[person];

    return (
      <View style={styles.uploadSection}>
        <Text style={styles.sectionTitle} selectable={false}>{title}</Text>
        
        {/* Photo Upload */}
        <TouchableOpacity
          style={[styles.uploadButton, hasPhoto && styles.uploadedButton]}
          onPress={() => handlePhotoUpload(person)}
          activeOpacity={0.7}>
          <Text style={styles.uploadIcon}>📷</Text>
          <View style={styles.uploadContent}>
            <Text style={[styles.uploadTitle, hasPhoto && styles.uploadedText]} selectable={false}>
              Upload Photo
            </Text>
            <Text style={[styles.uploadDescription, hasPhoto && styles.uploadedText]} selectable={false}>
              Clear front-facing photo
            </Text>
          </View>
          {hasPhoto && <Text style={styles.checkIcon}>✓</Text>}
        </TouchableOpacity>

        {/* Video Upload */}
        <TouchableOpacity
          style={[styles.uploadButton, hasVideo && styles.uploadedButton]}
          onPress={() => handleVideoUpload(person)}
          activeOpacity={0.7}>
          <Text style={styles.uploadIcon}>🎥</Text>
          <View style={styles.uploadContent}>
            <Text style={[styles.uploadTitle, hasVideo && styles.uploadedText]} selectable={false}>
              Upload Video
            </Text>
            <Text style={[styles.uploadDescription, hasVideo && styles.uploadedText]} selectable={false}>
              Short front-facing video (Recommended)
            </Text>
          </View>
          {hasVideo && <Text style={styles.checkIcon}>✓</Text>}
        </TouchableOpacity>

        {hasVideo && (
          <View style={styles.recommendationNote}>
            <Text style={styles.noteIcon}>💡</Text>
            <Text style={styles.noteText} selectable={false}>
              Video upload gives the most realistic 3D gift result
            </Text>
          </View>
        )}
      </View>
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
          <Text style={styles.title} selectable={false}>Create Your 3D Wedding Gift</Text>
          <Text style={styles.subtitle} selectable={false}>
            Upload photos or videos to create a personalized 1-foot semi-realistic wedding couple statue
          </Text>
        </View>

        {/* Gift Preview */}
        <View style={styles.giftPreview}>
          <Text style={styles.giftIcon}>🎁</Text>
          <Text style={styles.giftTitle} selectable={false}>Personalized 3D Wedding Gift</Text>
          <Text style={styles.giftDescription} selectable={false}>
            A beautiful 1-foot semi-realistic wedding couple statue delivered to your home 5 days before your wedding
          </Text>
        </View>

        {/* Upload Sections */}
        {renderUploadSection('bride', 'Bride Photos/Videos')}
        {renderUploadSection('groom', 'Groom Photos/Videos')}

        {/* Important Notes */}
        <View style={styles.notesContainer}>
          <Text style={styles.notesTitle} selectable={false}>Important Information</Text>
          
          <View style={styles.noteItem}>
            <Text style={styles.noteIcon}>📱</Text>
            <Text style={styles.noteText} selectable={false}>
              Upload clear, high-resolution photos or videos for best results
            </Text>
          </View>

          <View style={styles.noteItem}>
            <Text style={styles.noteIcon}>🎥</Text>
            <Text style={styles.noteText} selectable={false}>
              Video uploads provide more realistic 3D results than photos
            </Text>
          </View>

          <View style={styles.noteItem}>
            <Text style={styles.noteIcon}>🚚</Text>
            <Text style={styles.noteText} selectable={false}>
              Gift will be delivered 5 days before your wedding date
            </Text>
          </View>

          <View style={styles.noteItem}>
            <Text style={styles.noteIcon}>🔒</Text>
            <Text style={styles.noteText} selectable={false}>
              All uploaded media is used only for gift manufacturing and kept private
            </Text>
          </View>

          <View style={styles.noteItem}>
            <Text style={styles.noteIcon}>✅</Text>
            <Text style={styles.noteText} selectable={false}>
              Only available for bookings with at least 3 core services
            </Text>
          </View>
        </View>

        {/* Skip Option */}
        <View style={styles.skipContainer}>
          <TouchableOpacity
            style={styles.skipButton}
            onPress={handleSkip}
            activeOpacity={0.7}>
            <Text style={styles.skipText} selectable={false}>
              Skip for now - Create default gift
            </Text>
          </TouchableOpacity>
        </View>
      </ScrollView>

      {/* Action Buttons */}
      <View style={styles.buttonContainer}>
        <TouchableOpacity
          style={styles.continueButton}
          onPress={handleContinue}
          activeOpacity={0.8}>
          <LinearGradient
            colors={gradients.accent.colors}
            start={gradients.accent.start}
            end={gradients.accent.end}
            style={styles.buttonGradient}>
            <Text style={styles.buttonText} selectable={false}>
              Confirm Gift Order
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
  giftPreview: {
    backgroundColor: colors.white,
    borderRadius: 15,
    padding: spacing.lg,
    marginBottom: spacing.lg,
    alignItems: 'center',
    borderWidth: 1,
    borderColor: colors.inputBorder,
  },
  giftIcon: {
    fontSize: typography.fontSize['4xl'],
    marginBottom: spacing.md,
  },
  giftTitle: {
    fontSize: typography.fontSize.lg,
    fontWeight: typography.fontWeight.bold,
    color: colors.black,
    textAlign: 'center',
    marginBottom: spacing.sm,
  },
  giftDescription: {
    fontSize: typography.fontSize.base,
    color: colors.darkGray,
    textAlign: 'center',
    lineHeight: 20,
  },
  uploadSection: {
    backgroundColor: colors.white,
    borderRadius: 15,
    padding: spacing.lg,
    marginBottom: spacing.lg,
    borderWidth: 1,
    borderColor: colors.inputBorder,
  },
  sectionTitle: {
    fontSize: typography.fontSize.lg,
    fontWeight: typography.fontWeight.bold,
    color: colors.black,
    marginBottom: spacing.md,
  },
  uploadButton: {
    flexDirection: 'row',
    alignItems: 'center',
    padding: spacing.md,
    backgroundColor: colors.surface,
    borderRadius: 12,
    marginBottom: spacing.sm,
    borderWidth: 2,
    borderColor: colors.inputBorder,
  },
  uploadedButton: {
    backgroundColor: '#E8F5E8',
    borderColor: colors.success,
  },
  uploadIcon: {
    fontSize: typography.fontSize['2xl'],
    marginRight: spacing.md,
  },
  uploadContent: {
    flex: 1,
  },
  uploadTitle: {
    fontSize: typography.fontSize.base,
    fontWeight: typography.fontWeight.medium,
    color: colors.black,
    marginBottom: spacing.xs,
  },
  uploadDescription: {
    fontSize: typography.fontSize.sm,
    color: colors.darkGray,
  },
  uploadedText: {
    color: colors.success,
  },
  checkIcon: {
    fontSize: typography.fontSize.lg,
    color: colors.success,
    fontWeight: typography.fontWeight.bold,
  },
  recommendationNote: {
    flexDirection: 'row',
    alignItems: 'center',
    backgroundColor: '#E3F2FD',
    padding: spacing.sm,
    borderRadius: 8,
    marginTop: spacing.sm,
  },
  noteIcon: {
    fontSize: typography.fontSize.base,
    marginRight: spacing.sm,
  },
  noteText: {
    fontSize: typography.fontSize.sm,
    color: colors.info,
    flex: 1,
  },
  notesContainer: {
    backgroundColor: colors.white,
    borderRadius: 15,
    padding: spacing.lg,
    marginBottom: spacing.lg,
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
  skipContainer: {
    alignItems: 'center',
    marginBottom: spacing.xl,
  },
  skipButton: {
    paddingVertical: spacing.md,
    paddingHorizontal: spacing.lg,
  },
  skipText: {
    fontSize: typography.fontSize.base,
    color: colors.darkGray,
    textDecorationLine: 'underline',
  },
  buttonContainer: {
    paddingHorizontal: spacing.lg,
    paddingBottom: spacing.xl,
  },
  continueButton: {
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

export default GiftUploadScreen;

