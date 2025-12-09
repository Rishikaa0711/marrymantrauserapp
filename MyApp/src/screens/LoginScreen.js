import React, { useState, useRef } from 'react';
import {
  View,
  Text,
  TextInput,
  TouchableOpacity,
  StyleSheet,
  Dimensions,
  StatusBar,
  KeyboardAvoidingView,
  Platform,
  ScrollView,
  Alert,
} from 'react-native';
import { colors, typography, spacing } from '../theme';

const { width, height } = Dimensions.get('window');

const LoginScreen = ({ navigation }) => {
  const [loginType, setLoginType] = useState('phone'); // 'phone' or 'email'
  const [phoneNumber, setPhoneNumber] = useState('');
  const [email, setEmail] = useState('');
  const [otp, setOtp] = useState('');
  const [isOtpSent, setIsOtpSent] = useState(false);
  const [isLoading, setIsLoading] = useState(false);
  const [countdown, setCountdown] = useState(0);
  const otpInputRef = useRef(null);

  const validatePhone = (phone) => {
    // Basic phone validation (10 digits)
    const phoneRegex = /^[0-9]{10}$/;
    return phoneRegex.test(phone);
  };

  const validateEmail = (email) => {
    const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
    return emailRegex.test(email);
  };

  const handleSendOtp = async () => {
    if (loginType === 'phone') {
      if (!phoneNumber || !validatePhone(phoneNumber)) {
        Alert.alert('Invalid Phone Number', 'Please enter a valid 10-digit phone number.');
        return;
      }
    } else {
      if (!email || !validateEmail(email)) {
        Alert.alert('Invalid Email', 'Please enter a valid email address.');
        return;
      }
    }

    setIsLoading(true);
    
    // Simulate OTP sending
    setTimeout(() => {
      setIsLoading(false);
      setIsOtpSent(true);
      setCountdown(60); // 60 seconds countdown
      
      // Start countdown timer
      const timer = setInterval(() => {
        setCountdown((prev) => {
          if (prev <= 1) {
            clearInterval(timer);
            return 0;
          }
          return prev - 1;
        });
      }, 1000);

      Alert.alert(
        'OTP Sent!',
        `OTP has been sent to your ${loginType === 'phone' ? 'phone number' : 'email'}.`,
        [{ text: 'OK' }]
      );
      
      // Focus OTP input after a short delay
      setTimeout(() => {
        otpInputRef.current?.focus();
      }, 500);
    }, 1500);
  };

  const handleVerifyOtp = async () => {
    if (!otp || otp.length !== 6) {
      Alert.alert('Invalid OTP', 'Please enter the 6-digit OTP.');
      return;
    }

    setIsLoading(true);
    
    // Simulate OTP verification
    setTimeout(() => {
      setIsLoading(false);
      // For demo, accept any 6-digit OTP
      if (otp.length === 6) {
        navigation.navigate('EventSelection');
      } else {
        Alert.alert('Invalid OTP', 'The OTP you entered is incorrect. Please try again.');
      }
    }, 1500);
  };

  const handleResendOtp = () => {
    if (countdown > 0) {
      Alert.alert('Please Wait', `You can resend OTP in ${countdown} seconds.`);
      return;
    }
    setIsOtpSent(false);
    setOtp('');
    handleSendOtp();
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
          
          {/* Logo Section */}
          <View style={styles.logoSection}>
            <View style={styles.logoContainer}>
              <View style={styles.logoCircle}>
                <Text style={styles.logoText}>M</Text>
                <View style={styles.wreathLeft}>
                  <Text style={styles.wreathText}>✨</Text>
                </View>
                <View style={styles.wreathRight}>
                  <Text style={styles.wreathText}>✨</Text>
                </View>
              </View>
            </View>
            <Text style={styles.brandName}>MarryMantra</Text>
            <Text style={styles.loginPrompt}>Login to your account</Text>
          </View>

          {/* Login Form */}
          <View style={styles.formContainer}>
            {/* Login Type Toggle */}
            <View style={styles.loginTypeContainer}>
              <TouchableOpacity
                style={[
                  styles.loginTypeButton,
                  loginType === 'phone' && styles.loginTypeButtonActive,
                ]}
                onPress={() => {
                  setLoginType('phone');
                  setIsOtpSent(false);
                  setOtp('');
                  setPhoneNumber('');
                }}>
                <Text
                  style={[
                    styles.loginTypeText,
                    loginType === 'phone' && styles.loginTypeTextActive,
                  ]}>
                  Phone
                </Text>
              </TouchableOpacity>
              
              <TouchableOpacity
                style={[
                  styles.loginTypeButton,
                  loginType === 'email' && styles.loginTypeButtonActive,
                ]}
                onPress={() => {
                  setLoginType('email');
                  setIsOtpSent(false);
                  setOtp('');
                  setEmail('');
                }}>
                <Text
                  style={[
                    styles.loginTypeText,
                    loginType === 'email' && styles.loginTypeTextActive,
                  ]}>
                  Email
                </Text>
              </TouchableOpacity>
            </View>

            {/* Phone/Email Input */}
            {!isOtpSent ? (
              <>
                <TextInput
                  style={styles.input}
                  placeholder={loginType === 'phone' ? 'Enter Phone Number' : 'Enter Email'}
                  placeholderTextColor={colors.gray}
                  value={loginType === 'phone' ? phoneNumber : email}
                  onChangeText={loginType === 'phone' ? setPhoneNumber : setEmail}
                  keyboardType={loginType === 'phone' ? 'phone-pad' : 'email-address'}
                  autoCapitalize="none"
                  autoCorrect={false}
                  maxLength={loginType === 'phone' ? 10 : undefined}
                />

                {/* Send OTP Button */}
                <TouchableOpacity
                  style={[styles.continueButton, isLoading && styles.continueButtonDisabled]}
                  onPress={handleSendOtp}
                  disabled={isLoading}>
                  <Text style={styles.continueButtonText} selectable={false}>
                    {isLoading ? 'Sending OTP...' : 'Send OTP'}
                  </Text>
                </TouchableOpacity>
              </>
            ) : (
              <>
                {/* OTP Input */}
                <View style={styles.otpContainer}>
                  <Text style={styles.otpLabel}>
                    Enter OTP sent to {loginType === 'phone' ? phoneNumber : email}
                  </Text>
                  <TextInput
                    ref={otpInputRef}
                    style={styles.otpInput}
                    placeholder="Enter 6-digit OTP"
                    placeholderTextColor={colors.gray}
                    value={otp}
                    onChangeText={(text) => setOtp(text.replace(/[^0-9]/g, '').slice(0, 6))}
                    keyboardType="number-pad"
                    maxLength={6}
                    autoFocus
                  />
                </View>

                {/* Verify OTP Button */}
                <TouchableOpacity
                  style={[styles.continueButton, isLoading && styles.continueButtonDisabled]}
                  onPress={handleVerifyOtp}
                  disabled={isLoading || otp.length !== 6}>
                  <Text style={styles.continueButtonText} selectable={false}>
                    {isLoading ? 'Verifying...' : 'Verify OTP'}
                  </Text>
                </TouchableOpacity>

                {/* Resend OTP */}
                <TouchableOpacity
                  style={styles.resendContainer}
                  onPress={handleResendOtp}
                  disabled={countdown > 0}>
                  <Text style={[styles.resendText, countdown > 0 && styles.resendTextDisabled]}>
                    {countdown > 0
                      ? `Resend OTP in ${countdown}s`
                      : 'Resend OTP'}
                  </Text>
                </TouchableOpacity>

                {/* Change Number/Email */}
                <TouchableOpacity
                  style={styles.changeContainer}
                  onPress={() => {
                    setIsOtpSent(false);
                    setOtp('');
                  }}>
                  <Text style={styles.changeText}>
                    Change {loginType === 'phone' ? 'Phone Number' : 'Email'}
                  </Text>
                </TouchableOpacity>
              </>
            )}

            {/* Sign Up Link */}
            <View style={styles.signupContainer}>
              <Text style={styles.signupText}>Don't have your account? </Text>
              <TouchableOpacity>
                <Text style={styles.signupLink}>Sign up</Text>
              </TouchableOpacity>
            </View>
          </View>
        </ScrollView>
      </KeyboardAvoidingView>

      {/* Bottom Navigation */}
      <View style={styles.bottomNav}>
        <TouchableOpacity style={styles.navItem}>
          <Text style={styles.navIcon}>🏠</Text>
        </TouchableOpacity>
        <TouchableOpacity style={styles.navItem}>
          <Text style={styles.navIcon}>⚪</Text>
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
  keyboardView: {
    flex: 1,
  },
  scrollContent: {
    flexGrow: 1,
    justifyContent: 'center',
    paddingHorizontal: spacing.xl,
    paddingVertical: spacing.xl,
  },
  logoSection: {
    alignItems: 'center',
    marginBottom: spacing['2xl'],
  },
  logoContainer: {
    position: 'relative',
    marginBottom: spacing.lg,
  },
  logoCircle: {
    width: 100,
    height: 100,
    borderRadius: 50,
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
    fontSize: typography.fontSize['3xl'],
    fontWeight: typography.fontWeight.bold,
    color: colors.white,
    textAlign: 'center',
  },
  wreathLeft: {
    position: 'absolute',
    left: -20,
    top: '50%',
    transform: [{ translateY: -10 }],
  },
  wreathRight: {
    position: 'absolute',
    right: -20,
    top: '50%',
    transform: [{ translateY: -10 }],
  },
  wreathText: {
    fontSize: typography.fontSize.sm,
  },
  brandName: {
    fontSize: typography.fontSize['2xl'],
    fontWeight: typography.fontWeight.bold,
    color: colors.black,
    marginBottom: spacing.sm,
  },
  loginPrompt: {
    fontSize: typography.fontSize.base,
    color: colors.black,
    opacity: 0.8,
  },
  formContainer: {
    gap: spacing.lg,
  },
  loginTypeContainer: {
    flexDirection: 'row',
    backgroundColor: colors.background,
    borderRadius: 15,
    padding: 4,
    borderWidth: 1,
    borderColor: colors.primary,
  },
  loginTypeButton: {
    flex: 1,
    paddingVertical: spacing.md,
    borderRadius: 12,
    alignItems: 'center',
  },
  loginTypeButtonActive: {
    backgroundColor: colors.primary,
  },
  loginTypeText: {
    fontSize: typography.fontSize.base,
    fontWeight: typography.fontWeight.medium,
    color: colors.primary,
  },
  loginTypeTextActive: {
    color: colors.white,
    fontWeight: typography.fontWeight.semibold,
  },
  input: {
    backgroundColor: colors.background,
    borderRadius: 15,
    paddingHorizontal: spacing.lg,
    paddingVertical: spacing.md,
    fontSize: typography.fontSize.base,
    color: colors.black,
    borderWidth: 1,
    borderColor: colors.primary,
  },
  otpContainer: {
    gap: spacing.sm,
  },
  otpLabel: {
    fontSize: typography.fontSize.sm,
    color: colors.black,
    opacity: 0.7,
    textAlign: 'center',
  },
  otpInput: {
    backgroundColor: colors.background,
    borderRadius: 15,
    paddingHorizontal: spacing.lg,
    paddingVertical: spacing.md,
    fontSize: typography.fontSize['2xl'],
    color: colors.black,
    borderWidth: 1,
    borderColor: colors.primary,
    textAlign: 'center',
    letterSpacing: 8,
    fontWeight: typography.fontWeight.bold,
  },
  resendContainer: {
    alignItems: 'center',
    marginTop: spacing.sm,
  },
  resendText: {
    fontSize: typography.fontSize.sm,
    color: colors.primary,
    fontWeight: typography.fontWeight.medium,
  },
  resendTextDisabled: {
    color: colors.gray,
    opacity: 0.6,
  },
  changeContainer: {
    alignItems: 'center',
    marginTop: spacing.xs,
  },
  changeText: {
    fontSize: typography.fontSize.sm,
    color: colors.primary,
    textDecorationLine: 'underline',
  },
  continueButton: {
    backgroundColor: colors.primary,
    borderRadius: 15,
    paddingVertical: spacing.lg,
    alignItems: 'center',
    marginTop: spacing.md,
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
    opacity: 0.6,
  },
  continueButtonText: {
    color: colors.white,
    fontSize: typography.fontSize.lg,
    fontWeight: typography.fontWeight.semibold,
  },
  signupContainer: {
    flexDirection: 'row',
    justifyContent: 'center',
    alignItems: 'center',
    marginTop: spacing.md,
  },
  signupText: {
    fontSize: typography.fontSize.sm,
    color: colors.black,
  },
  signupLink: {
    fontSize: typography.fontSize.sm,
    color: colors.primary,
    fontWeight: typography.fontWeight.semibold,
    textDecorationLine: 'underline',
  },
  bottomNav: {
    flexDirection: 'row',
    justifyContent: 'space-around',
    alignItems: 'center',
    paddingVertical: spacing.lg,
    backgroundColor: colors.primary,
  },
  navItem: {
    padding: spacing.sm,
  },
  navIcon: {
    fontSize: typography.fontSize.xl,
    color: colors.white,
  },
});

export default LoginScreen;