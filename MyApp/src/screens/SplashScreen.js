import React, { useEffect, useRef } from 'react';
import {
  View,
  Text,
  StyleSheet,
  Animated,
  Dimensions,
  StatusBar,
} from 'react-native';
import LinearGradient from 'react-native-linear-gradient';
import { colors, typography, spacing } from '../theme';

const { width, height } = Dimensions.get('window');

const SplashScreen = ({ navigation }) => {
  const fadeAnim = useRef(new Animated.Value(0)).current;
  const scaleAnim = useRef(new Animated.Value(0.8)).current;
  const sparkleAnim = useRef(new Animated.Value(0)).current;

  useEffect(() => {
    // Start animations
    Animated.parallel([
      Animated.timing(fadeAnim, {
        toValue: 1,
        duration: 1000,
        useNativeDriver: true,
      }),
      Animated.spring(scaleAnim, {
        toValue: 1,
        tension: 50,
        friction: 7,
        useNativeDriver: true,
      }),
      Animated.loop(
        Animated.sequence([
          Animated.timing(sparkleAnim, {
            toValue: 1,
            duration: 1500,
            useNativeDriver: true,
          }),
          Animated.timing(sparkleAnim, {
            toValue: 0,
            duration: 1500,
            useNativeDriver: true,
          }),
        ])
      ),
    ]).start();

    // Navigate to login after 3 seconds
    const timer = setTimeout(() => {
      navigation.replace('Login');
    }, 3000);

    return () => clearTimeout(timer);
  }, [navigation, fadeAnim, scaleAnim, sparkleAnim]);

  const renderSparkle = (style) => (
    <Animated.View
      style={[
        styles.sparkle,
        style,
        {
          opacity: sparkleAnim,
        },
      ]}
    />
  );

  return (
    <View style={styles.container}>
      <StatusBar barStyle="dark-content" backgroundColor="#FFFFFF" />
      
      {/* Decorative Elements */}
      <View style={styles.decorativeTopLeft} />
      <View style={styles.decorativeTopRight} />
      
      {/* Sparkles */}
      {renderSparkle({ top: height * 0.15, left: width * 0.2 })}
      {renderSparkle({ top: height * 0.25, right: width * 0.15 })}
      {renderSparkle({ top: height * 0.4, left: width * 0.1 })}
      {renderSparkle({ top: height * 0.6, right: width * 0.25 })}

      <Animated.View
        style={[
          styles.content,
          {
            opacity: fadeAnim,
            transform: [{ scale: scaleAnim }],
          },
        ]}>
        {/* Logo Container */}
        <View style={styles.logoContainer}>
          <View style={styles.logoCircle}>
            <Text style={styles.logoText}>M</Text>
            <Text style={styles.leaves}>🍃🍃</Text>
          </View>
          {/* Sparkles around logo */}
          <View style={styles.logoSparkles}>
            <View style={[styles.logoSparkle, { top: -15, left: -20 }]} />
            <View style={[styles.logoSparkle, { top: -15, right: -20 }]} />
            <View style={[styles.logoSparkle, { bottom: -15, left: -10 }]} />
            <View style={[styles.logoSparkle, { bottom: -15, right: -10 }]} />
          </View>
        </View>

        {/* Brand Name */}
        <Text style={styles.brandName}>MarryMantra</Text>
        
        {/* Tagline */}
        <Text style={styles.tagline}>India's #1 AI Wedding Planner</Text>
      </Animated.View>
    </View>
  );
};

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: colors.background,
    justifyContent: 'center',
    alignItems: 'center',
  },
  decorativeTopLeft: {
    position: 'absolute',
    top: 0,
    left: 0,
    width: 200,
    height: 200,
    backgroundColor: '#E8F5F5',
    borderRadius: 100,
    opacity: 0.6,
  },
  decorativeTopRight: {
    position: 'absolute',
    top: 0,
    right: 0,
    width: 180,
    height: 180,
    backgroundColor: '#E8F5F5',
    borderRadius: 90,
    opacity: 0.5,
  },
  content: {
    alignItems: 'center',
    paddingHorizontal: spacing.xl,
  },
  logoContainer: {
    marginBottom: spacing.xl,
    position: 'relative',
  },
  logoCircle: {
    width: 120,
    height: 120,
    borderRadius: 60,
    backgroundColor: colors.primary,
    justifyContent: 'center',
    alignItems: 'center',
    shadowColor: colors.primary,
    shadowOffset: {
      width: 0,
      height: 4,
    },
    shadowOpacity: 0.3,
    shadowRadius: 8,
    elevation: 8,
  },
  logoText: {
    fontSize: typography.fontSize['5xl'],
    fontWeight: typography.fontWeight.bold,
    color: colors.white,
    textAlign: 'center',
  },
  leaves: {
    position: 'absolute',
    bottom: 25,
    fontSize: typography.fontSize.sm,
  },
  logoSparkles: {
    position: 'absolute',
    width: 120,
    height: 120,
    top: '50%',
    left: '50%',
    transform: [{ translateX: -60 }, { translateY: -60 }],
  },
  logoSparkle: {
    position: 'absolute',
    width: 6,
    height: 6,
    backgroundColor: colors.primary,
    borderRadius: 3,
  },
  brandName: {
    fontSize: typography.fontSize['3xl'],
    fontWeight: typography.fontWeight.bold,
    color: colors.black,
    textAlign: 'center',
    marginBottom: spacing.sm,
    letterSpacing: 0.5,
  },
  tagline: {
    fontSize: typography.fontSize.base,
    fontWeight: typography.fontWeight.normal,
    color: colors.darkGray,
    textAlign: 'center',
  },
  sparkle: {
    position: 'absolute',
    width: 4,
    height: 4,
    backgroundColor: colors.primary,
    borderRadius: 2,
    shadowColor: colors.primary,
    shadowOffset: {
      width: 0,
      height: 0,
    },
    shadowOpacity: 0.8,
    shadowRadius: 4,
    elevation: 5,
  },
});

export default SplashScreen;
