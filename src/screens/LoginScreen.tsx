import React, { useState, useEffect, useRef } from 'react';
import {
  View,
  Text,
  TextInput,
  TouchableOpacity,
  StyleSheet,
  Alert,
  KeyboardAvoidingView,
  Platform,
} from 'react-native';
import { useNavigation } from '@react-navigation/native';
import { authAPI } from '../api/authAPI';
import { useAppStore } from '../store/appStore';
import { colors, fontSizes, spacing, borderRadius } from '../theme/index';
// Try importing theme components individually with fallbacks
const LoginScreen: React.FC = () => {
  console.log('LoginScreen rendering...');
  
  const navigation = useNavigation();
  const { setUser } = useAppStore();
  
  const [phoneNumber, setPhoneNumber] = useState('');
  const [otp, setOtp] = useState('');
  const [otpId, setOtpId] = useState('');
  const [step, setStep] = useState<'phone' | 'otp'>('phone');
  const [loading, setLoading] = useState(false);
  
  // Timer state
  const [timeLeft, setTimeLeft] = useState(120); // 2 minutes in seconds
  const [isTimerActive, setIsTimerActive] = useState(false);
  const [canResend, setCanResend] = useState(false);
  const timerRef = useRef<any | null>(null);

  // Timer effect
  useEffect(() => {
    if (isTimerActive && timeLeft > 0) {
      timerRef.current = setTimeout(() => {
        setTimeLeft(timeLeft - 1);
      }, 1000);
    } else if (timeLeft === 0) {
      setIsTimerActive(false);
      setCanResend(true);
      if (timerRef.current) {
        clearTimeout(timerRef.current);
      }
    }

    return () => {
      if (timerRef.current) {
        clearTimeout(timerRef.current);
      }
    };
  }, [isTimerActive, timeLeft]);

  // Cleanup timer on unmount
  useEffect(() => {
    return () => {
      if (timerRef.current) {
        clearTimeout(timerRef.current);
      }
    };
  }, []);

  // Format time display
  const formatTime = (seconds: number) => {
    const minutes = Math.floor(seconds / 60);
    const remainingSeconds = seconds % 60;
    return `${minutes}:${remainingSeconds.toString().padStart(2, '0')}`;
  };

  const handleSendOTP = async () => {
    if (!phoneNumber.trim()) {
      Alert.alert('Error', 'Please enter your phone number');
      return;
    }

    setLoading(true);
    try {
      const response = await authAPI.login(phoneNumber);
      if (response.success) {
        setOtpId(response.data.otp_id);
        setStep('otp');
        
        // Start timer
        setTimeLeft(120); // Reset to 2 minutes
        setIsTimerActive(true);
        setCanResend(false);
        
        Alert.alert('Success', 'OTP sent to your phone number');
      } else {
        Alert.alert('Error', response.error || 'Failed to send OTP');
      }
    } catch (error: any) {
      console.error('Send OTP error:', error);
      console.error('Send OTP error response:', error.response?.data);
      
      let errorMessage = 'Something went wrong. Please try again.';
      
      // Try to extract error message from different possible locations
      if (error.message) {
        errorMessage = error.message;
      } else if (error.response?.data?.message) {
        errorMessage = error.response.data.message;
      } else if (error.response?.data?.error) {
        errorMessage = error.response.data.error;
      } else if (typeof error === 'string') {
        errorMessage = error;
      }
      
      Alert.alert('Error', errorMessage);
    } finally {
      setLoading(false);
    }
  };

  const handleResendOTP = async () => {
    setLoading(true);
    try {
      const response = await authAPI.login(phoneNumber);
      if (response.success) {
        setOtpId(response.data.otp_id);
        
        // Restart timer
        setTimeLeft(120); // Reset to 2 minutes
        setIsTimerActive(true);
        setCanResend(false);
        
        // Clear current OTP input
        setOtp('');
        
        Alert.alert('Success', 'New OTP sent to your phone number');
      } else {
        Alert.alert('Error', response.error || 'Failed to resend OTP');
      }
    } catch (error: any) {
      console.error('Resend OTP error:', error);
      
      let errorMessage = 'Failed to resend OTP. Please try again.';
      
      // Try to extract error message from different possible locations
      if (error.message) {
        errorMessage = error.message;
      } else if (error.response?.data?.message) {
        errorMessage = error.response.data.message;
      } else if (error.response?.data?.error) {
        errorMessage = error.response.data.error;
      } else if (typeof error === 'string') {
        errorMessage = error;
      }
      
      Alert.alert('Error', errorMessage);
    } finally {
      setLoading(false);
    }
  };

  const handleVerifyOTP = async () => {
    if (!otp.trim()) {
      Alert.alert('Error', 'Please enter the OTP');
      return;
    }

    setLoading(true);
    try {
      console.log('Starting OTP verification...');
      const response = await authAPI.verifyOTP(phoneNumber, otp, otpId);
      
      if (response.user) {
        setUser(response.user);
        console.log('Login successful, user set in store');
        console.log('Navigating to MerchantList...');
        
        // Navigate to MerchantList and reset navigation stack
        navigation.reset({
          index: 0,
          routes: [{ name: 'MerchantList' as never }],
        });
      } else {
        console.warn('No user data received');
        Alert.alert('Warning', 'Login successful but no user data received');
      }
    } catch (error: any) {
      console.error('OTP verification failed:', error);
      console.error('Login error response:', error.response?.data);
      
      let errorMessage = 'Invalid OTP. Please try again.';
      
      // Try to extract error message from different possible locations
      if (error.message) {
        errorMessage = error.message;
      } else if (error.response?.data?.message) {
        errorMessage = error.response.data.message;
      } else if (error.response?.data?.error) {
        errorMessage = error.response.data.error;
      } else if (typeof error === 'string') {
        errorMessage = error;
      }
      
      Alert.alert('Error', errorMessage);
    } finally {
      setLoading(false);
    }
  };

  const handleBackToPhone = () => {
    setStep('phone');
    setOtp('');
    setOtpId('');
    
    // Reset timer
    setTimeLeft(120);
    setIsTimerActive(false);
    setCanResend(false);
    
    if (timerRef.current) {
      clearTimeout(timerRef.current);
    }
  };

  return (
    <KeyboardAvoidingView 
      style={styles.container} 
      behavior={Platform.OS === 'ios' ? 'padding' : 'height'}
    >
      <View style={styles.content}>
        <Text style={styles.title}>Welcome to StreetMall</Text>
        <Text style={styles.subtitle}>
          {step === 'phone' 
            ? 'Enter your phone number to continue' 
            : 'Enter the OTP sent to your phone'
          }
        </Text>

        {step === 'phone' ? (
          <>
            <TextInput
              style={styles.input}
              placeholder="Phone Number"
              value={phoneNumber}
              onChangeText={setPhoneNumber}
              keyboardType="phone-pad"
              placeholderTextColor={colors.muted}
            />
            <TouchableOpacity
              style={[styles.button, loading && styles.buttonDisabled]}
              onPress={handleSendOTP}
              disabled={loading}
            >
              <Text style={styles.buttonText}>
                {loading ? 'Sending...' : 'Send OTP'}
              </Text>
            </TouchableOpacity>
          </>
        ) : (
          <>
            <Text style={styles.phoneDisplay}>
              OTP sent to: {phoneNumber}
            </Text>
            
            <TextInput
              style={styles.input}
              placeholder="Enter OTP"
              value={otp}
              onChangeText={setOtp}
              keyboardType="numeric"
              maxLength={6}
              placeholderTextColor={colors.muted}
            />
            
            {/* Timer Display */}
            <View style={styles.timerContainer}>
              {isTimerActive ? (
                <Text style={styles.timerText}>
                  Resend OTP in {formatTime(timeLeft)}
                </Text>
              ) : canResend ? (
                <TouchableOpacity
                  style={styles.resendButton}
                  onPress={handleResendOTP}
                  disabled={loading}
                >
                  <Text style={styles.resendButtonText}>
                    {loading ? 'Sending...' : 'Resend OTP'}
                  </Text>
                </TouchableOpacity>
              ) : (
                <Text style={styles.timerText}>
                  OTP expired. You can now resend.
                </Text>
              )}
            </View>
            
            <TouchableOpacity
              style={[styles.button, loading && styles.buttonDisabled]}
              onPress={handleVerifyOTP}
              disabled={loading}
            >
              <Text style={styles.buttonText}>
                {loading ? 'Verifying...' : 'Verify OTP'}
              </Text>
            </TouchableOpacity>
            
            <TouchableOpacity
              style={styles.linkButton}
              onPress={handleBackToPhone}
              disabled={loading}
            >
              <Text style={styles.linkText}>Change Phone Number</Text>
            </TouchableOpacity>
          </>
        )}
      </View>
    </KeyboardAvoidingView>
  );
};

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: colors.background,
  },
  content: {
    flex: 1,
    justifyContent: 'center',
    paddingHorizontal: spacing.xl,
  },
  title: {
    fontSize: fontSizes['3xl'],
    fontWeight: 'bold',
    color: colors.text,
    textAlign: 'center',
    marginBottom: spacing.md,
  },
  subtitle: {
    fontSize: fontSizes.md,
    color: colors.textSecondary,
    textAlign: 'center',
    marginBottom: spacing.xl,
  },
  input: {
    borderWidth: 1,
    borderColor: colors.border,
    borderRadius: borderRadius.md,
    paddingHorizontal: spacing.md,
    paddingVertical: spacing.md,
    fontSize: fontSizes.md,
    color: colors.text,
    marginBottom: spacing.lg,
  },
  button: {
    backgroundColor: colors.primary,
    paddingVertical: spacing.md,
    borderRadius: borderRadius.md,
    alignItems: 'center',
    marginBottom: spacing.md,
  },
  buttonDisabled: {
    opacity: 0.6,
  },
  buttonText: {
    color: colors.inverse,
    fontSize: fontSizes.md,
    fontWeight: '600',
  },
  linkButton: {
    alignItems: 'center',
    paddingVertical: spacing.sm,
  },
  linkText: {
    color: colors.primary,
    fontSize: fontSizes.sm,
  },
  phoneDisplay: {
    fontSize: fontSizes.sm,
    color: colors.textSecondary,
    textAlign: 'center',
    marginBottom: spacing.md,
    fontStyle: 'italic',
  },
  timerContainer: {
    alignItems: 'center',
    marginBottom: spacing.lg,
    minHeight: 40, // Consistent height for timer/resend button
    justifyContent: 'center',
  },
  timerText: {
    fontSize: fontSizes.sm,
    color: colors.textSecondary,
    textAlign: 'center',
  },
  resendButton: {
    backgroundColor: colors.secondary,
    paddingHorizontal: spacing.lg,
    paddingVertical: spacing.sm,
    borderRadius: borderRadius.md,
    alignItems: 'center',
  },
  resendButtonText: {
    color: colors.inverse,
    fontSize: fontSizes.sm,
    fontWeight: '600',
  },
});

export default LoginScreen;
