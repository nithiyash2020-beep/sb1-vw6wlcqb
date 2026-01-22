import { useState } from 'react';
import { View, Text, TextInput, TouchableOpacity, StyleSheet, ActivityIndicator, ScrollView, Platform, ImageBackground } from 'react-native';
import { Link, router } from 'expo-router';
import { LinearGradient } from 'expo-linear-gradient';
import { useAuth } from '@/contexts/AuthContext';
import { supabase } from '@/lib/supabase';
import Logo from '@/components/Logo';
import {
  User,
  Calendar,
  Ruler,
  Weight,
  Target,
  TrendingUp,
  Utensils,
  ChevronRight,
  ChevronLeft,
  CheckCircle2,
} from 'lucide-react-native';

type SignupStep = 'credentials' | 'gender' | 'age' | 'height' | 'weight' | 'goal' | 'activity' | 'diet';

export default function SignupScreen() {
  const { signUp } = useAuth();
  const [currentStep, setCurrentStep] = useState<SignupStep>('credentials');
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState('');

  const [formData, setFormData] = useState({
    email: '',
    password: '',
    confirmPassword: '',
    gender: '',
    age: '',
    height: '',
    weight: '',
    targetWeight: '',
    fitnessLevel: '',
    foodPreference: '',
  });

  const steps: SignupStep[] = ['credentials', 'gender', 'age', 'height', 'weight', 'goal', 'activity', 'diet'];
  const currentStepIndex = steps.indexOf(currentStep);
  const progress = ((currentStepIndex + 1) / steps.length) * 100;

  const handleNext = () => {
    const nextIndex = currentStepIndex + 1;
    if (nextIndex < steps.length) {
      setCurrentStep(steps[nextIndex]);
      setError('');
    } else {
      handleSignup();
    }
  };

  const handleBack = () => {
    const prevIndex = currentStepIndex - 1;
    if (prevIndex >= 0) {
      setCurrentStep(steps[prevIndex]);
      setError('');
    }
  };

  const handleSignup = async () => {
    setLoading(true);
    setError('');

    try {
      const { data: authData, error: signUpError } = await supabase.auth.signUp({
        email: formData.email,
        password: formData.password,
      });

      if (signUpError) throw signUpError;
      if (!authData.user) throw new Error('No user data returned');

      const calculateAge = (ageStr: string) => {
        const age = parseInt(ageStr);
        const currentYear = new Date().getFullYear();
        return new Date(currentYear - age, 0, 1);
      };

      const { error: profileError } = await supabase
        .from('user_profiles')
        .insert({
          id: authData.user.id,
          gender: formData.gender,
          date_of_birth: calculateAge(formData.age),
          height_cm: parseFloat(formData.height),
          weight_kg: parseFloat(formData.weight),
          target_weight_kg: parseFloat(formData.targetWeight),
          fitness_level: formData.fitnessLevel,
          food_preference: formData.foodPreference,
          onboarding_completed: true,
        });

      if (profileError) throw profileError;

      router.replace('/(tabs)');
    } catch (err: any) {
      setError(err.message);
      setLoading(false);
    }
  };

  const canProceed = () => {
    switch (currentStep) {
      case 'credentials':
        return formData.email !== '' &&
               formData.password !== '' &&
               formData.confirmPassword !== '' &&
               formData.password === formData.confirmPassword &&
               formData.password.length >= 6;
      case 'gender':
        return formData.gender !== '';
      case 'age':
        return formData.age !== '' && parseInt(formData.age) > 0 && parseInt(formData.age) < 120;
      case 'height':
        return formData.height !== '' && parseFloat(formData.height) > 0;
      case 'weight':
        return formData.weight !== '' && parseFloat(formData.weight) > 0;
      case 'goal':
        return formData.targetWeight !== '' && parseFloat(formData.targetWeight) > 0;
      case 'activity':
        return formData.fitnessLevel !== '';
      case 'diet':
        return formData.foodPreference !== '';
      default:
        return false;
    }
  };

  const renderCredentials = () => (
    <View style={styles.stepContainer}>
      <CheckCircle2 size={64} color="#1976D2" strokeWidth={2} />
      <Text style={styles.stepTitle}>Create Account</Text>
      <Text style={styles.stepSubtitle}>Start your transformation today</Text>

      {error ? (
        <View style={styles.errorContainer}>
          <Text style={styles.errorText}>{error}</Text>
        </View>
      ) : null}

      <View style={styles.inputGroup}>
        <Text style={styles.label}>Email</Text>
        <TextInput
          style={styles.input}
          placeholder="Enter your email"
          placeholderTextColor="#999"
          value={formData.email}
          onChangeText={(text) => setFormData({ ...formData, email: text })}
          autoCapitalize="none"
          keyboardType="email-address"
        />
      </View>

      <View style={styles.inputGroup}>
        <Text style={styles.label}>Password</Text>
        <TextInput
          style={styles.input}
          placeholder="Create a password (min 6 characters)"
          placeholderTextColor="#999"
          value={formData.password}
          onChangeText={(text) => setFormData({ ...formData, password: text })}
          secureTextEntry
        />
      </View>

      <View style={styles.inputGroup}>
        <Text style={styles.label}>Confirm Password</Text>
        <TextInput
          style={styles.input}
          placeholder="Confirm your password"
          placeholderTextColor="#999"
          value={formData.confirmPassword}
          onChangeText={(text) => setFormData({ ...formData, confirmPassword: text })}
          secureTextEntry
        />
      </View>

      {formData.password && formData.confirmPassword && formData.password !== formData.confirmPassword && (
        <Text style={styles.warningText}>Passwords do not match</Text>
      )}
    </View>
  );

  const renderGender = () => (
    <View style={styles.stepContainer}>
      <User size={64} color="#667eea" strokeWidth={2} />
      <Text style={styles.stepTitle}>What's your gender?</Text>
      <Text style={styles.stepSubtitle}>This helps us personalize your experience</Text>
      <View style={styles.optionsContainer}>
        <TouchableOpacity
          style={[styles.optionCard, formData.gender === 'male' && styles.optionCardSelected]}
          onPress={() => setFormData({ ...formData, gender: 'male' })}
        >
          <LinearGradient
            colors={formData.gender === 'male' ? ['#667eea', '#764ba2'] : ['#f5f5f5', '#f5f5f5']}
            style={styles.optionCardInner}
          >
            <Text style={[styles.optionText, formData.gender === 'male' && styles.optionTextSelected]}>
              Male
            </Text>
          </LinearGradient>
        </TouchableOpacity>
        <TouchableOpacity
          style={[styles.optionCard, formData.gender === 'female' && styles.optionCardSelected]}
          onPress={() => setFormData({ ...formData, gender: 'female' })}
        >
          <LinearGradient
            colors={formData.gender === 'female' ? ['#f093fb', '#f5576c'] : ['#f5f5f5', '#f5f5f5']}
            style={styles.optionCardInner}
          >
            <Text style={[styles.optionText, formData.gender === 'female' && styles.optionTextSelected]}>
              Female
            </Text>
          </LinearGradient>
        </TouchableOpacity>
      </View>
    </View>
  );

  const renderAge = () => (
    <View style={styles.stepContainer}>
      <Calendar size={64} color="#f093fb" strokeWidth={2} />
      <Text style={styles.stepTitle}>How old are you?</Text>
      <Text style={styles.stepSubtitle}>Help us customize your fitness plan</Text>
      <TextInput
        style={styles.input}
        placeholder="Enter your age"
        placeholderTextColor="#999"
        value={formData.age}
        onChangeText={(text) => setFormData({ ...formData, age: text })}
        keyboardType="numeric"
      />
    </View>
  );

  const renderHeight = () => (
    <View style={styles.stepContainer}>
      <Ruler size={64} color="#4facfe" strokeWidth={2} />
      <Text style={styles.stepTitle}>What's your height?</Text>
      <Text style={styles.stepSubtitle}>In centimeters</Text>
      <TextInput
        style={styles.input}
        placeholder="Enter your height (cm)"
        placeholderTextColor="#999"
        value={formData.height}
        onChangeText={(text) => setFormData({ ...formData, height: text })}
        keyboardType="numeric"
      />
    </View>
  );

  const renderWeight = () => (
    <View style={styles.stepContainer}>
      <Weight size={64} color="#43e97b" strokeWidth={2} />
      <Text style={styles.stepTitle}>What's your current weight?</Text>
      <Text style={styles.stepSubtitle}>In kilograms</Text>
      <TextInput
        style={styles.input}
        placeholder="Enter your weight (kg)"
        placeholderTextColor="#999"
        value={formData.weight}
        onChangeText={(text) => setFormData({ ...formData, weight: text })}
        keyboardType="numeric"
      />
    </View>
  );

  const renderGoal = () => (
    <View style={styles.stepContainer}>
      <Target size={64} color="#FF6B6B" strokeWidth={2} />
      <Text style={styles.stepTitle}>What's your goal weight?</Text>
      <Text style={styles.stepSubtitle}>In kilograms</Text>
      <TextInput
        style={styles.input}
        placeholder="Enter your target weight (kg)"
        placeholderTextColor="#999"
        value={formData.targetWeight}
        onChangeText={(text) => setFormData({ ...formData, targetWeight: text })}
        keyboardType="numeric"
      />
    </View>
  );

  const renderActivity = () => (
    <View style={styles.stepContainer}>
      <TrendingUp size={64} color="#FFA726" strokeWidth={2} />
      <Text style={styles.stepTitle}>Activity Level</Text>
      <Text style={styles.stepSubtitle}>How active are you?</Text>
      <View style={styles.optionsContainer}>
        {[
          { value: 'beginner', label: 'Beginner', subtitle: 'Just starting out' },
          { value: 'intermediate', label: 'Intermediate', subtitle: 'Regular exercise' },
          { value: 'advanced', label: 'Advanced', subtitle: 'Very active' },
        ].map((option) => (
          <TouchableOpacity
            key={option.value}
            style={[styles.listOption, formData.fitnessLevel === option.value && styles.listOptionSelected]}
            onPress={() => setFormData({ ...formData, fitnessLevel: option.value })}
          >
            <View style={styles.listOptionContent}>
              <Text style={[styles.listOptionText, formData.fitnessLevel === option.value && styles.listOptionTextSelected]}>
                {option.label}
              </Text>
              <Text style={[styles.listOptionSubtext, formData.fitnessLevel === option.value && styles.listOptionSubtextSelected]}>
                {option.subtitle}
              </Text>
            </View>
            {formData.fitnessLevel === option.value && (
              <CheckCircle2 size={24} color="#667eea" />
            )}
          </TouchableOpacity>
        ))}
      </View>
    </View>
  );

  const renderDiet = () => (
    <View style={styles.stepContainer}>
      <Utensils size={64} color="#66BB6A" strokeWidth={2} />
      <Text style={styles.stepTitle}>Dietary Preference</Text>
      <Text style={styles.stepSubtitle}>Select your preference</Text>
      <View style={styles.optionsContainer}>
        {[
          { value: 'none', label: 'No Preference' },
          { value: 'vegetarian', label: 'Vegetarian' },
          { value: 'vegan', label: 'Vegan' },
          { value: 'keto', label: 'Keto' },
          { value: 'paleo', label: 'Paleo' },
        ].map((option) => (
          <TouchableOpacity
            key={option.value}
            style={[styles.listOption, formData.foodPreference === option.value && styles.listOptionSelected]}
            onPress={() => setFormData({ ...formData, foodPreference: option.value })}
          >
            <Text style={[styles.listOptionText, formData.foodPreference === option.value && styles.listOptionTextSelected]}>
              {option.label}
            </Text>
            {formData.foodPreference === option.value && (
              <CheckCircle2 size={24} color="#667eea" />
            )}
          </TouchableOpacity>
        ))}
      </View>
    </View>
  );

  const renderStep = () => {
    switch (currentStep) {
      case 'credentials':
        return renderCredentials();
      case 'gender':
        return renderGender();
      case 'age':
        return renderAge();
      case 'height':
        return renderHeight();
      case 'weight':
        return renderWeight();
      case 'goal':
        return renderGoal();
      case 'activity':
        return renderActivity();
      case 'diet':
        return renderDiet();
      default:
        return null;
    }
  };

  const renderContent = () => (
    <>
      {Platform.OS === 'web' && (
        <video
          autoPlay
          loop
          muted
          playsInline
          style={{
            position: 'absolute',
            width: '100%',
            height: '100%',
            objectFit: 'cover',
            zIndex: 0,
          }}
        >
          <source
            src="https://player.vimeo.com/external/434045526.hd.mp4?s=c27eecc69a27dbc4ff2b87d38afc35f1a9e7c02d&profile_id=174"
            type="video/mp4"
          />
        </video>
      )}

      <View style={styles.overlay} />

      <View style={styles.header}>
        <LinearGradient
          colors={['rgba(25, 118, 210, 0.95)', 'rgba(13, 71, 161, 0.95)']}
          style={styles.progressHeader}
        >
          <View style={styles.progressContainer}>
            <View style={styles.progressBar}>
              <View style={[styles.progressFill, { width: `${progress}%` }]} />
            </View>
            <Text style={styles.progressText}>
              Step {currentStepIndex + 1} of {steps.length}
            </Text>
          </View>
        </LinearGradient>
      </View>

      <ScrollView
        style={styles.scrollView}
        contentContainerStyle={styles.scrollContent}
        showsVerticalScrollIndicator={false}
      >
        {currentStep === 'credentials' && (
          <View style={styles.logoContainer}>
            <Logo size={80} />
            <Text style={styles.brandName}>REVIVE OUT</Text>
          </View>
        )}

        <View style={styles.formContainer}>
          <View style={styles.formCard}>
            {renderStep()}
          </View>
        </View>

        {currentStep === 'credentials' && (
          <View style={styles.linkContainer}>
            <Text style={styles.linkText}>Already have an account? </Text>
            <Link href="/(auth)/login" asChild>
              <TouchableOpacity>
                <Text style={styles.link}>Sign In</Text>
              </TouchableOpacity>
            </Link>
          </View>
        )}
      </ScrollView>

      <View style={styles.footer}>
        {currentStep !== 'credentials' && (
          <TouchableOpacity style={styles.backButton} onPress={handleBack}>
            <ChevronLeft size={20} color="#1976D2" />
            <Text style={styles.backButtonText}>Back</Text>
          </TouchableOpacity>
        )}
        <TouchableOpacity
          style={[styles.nextButton, !canProceed() && styles.nextButtonDisabled, currentStep === 'credentials' && styles.nextButtonFull]}
          onPress={handleNext}
          disabled={!canProceed() || loading}
        >
          <LinearGradient
            colors={canProceed() ? ['#1976D2', '#0D47A1'] : ['#ccc', '#999']}
            style={styles.nextButtonGradient}
          >
            {loading ? (
              <ActivityIndicator color="#fff" />
            ) : (
              <>
                <Text style={styles.nextButtonText}>
                  {currentStep === 'diet' ? 'Complete Signup' : 'Next'}
                </Text>
                <ChevronRight size={20} color="#fff" />
              </>
            )}
          </LinearGradient>
        </TouchableOpacity>
      </View>
    </>
  );

  if (Platform.OS === 'web') {
    return <View style={styles.container}>{renderContent()}</View>;
  }

  return (
    <ImageBackground
      source={{ uri: 'https://images.pexels.com/photos/4162449/pexels-photo-4162449.jpeg?auto=compress&cs=tinysrgb&w=1200' }}
      style={styles.container}
      blurRadius={2}
    >
      {renderContent()}
    </ImageBackground>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: '#000',
  },
  overlay: {
    ...StyleSheet.absoluteFillObject,
    backgroundColor: 'rgba(0, 0, 0, 0.5)',
    zIndex: 1,
  },
  header: {
    zIndex: 2,
    paddingTop: 50,
  },
  progressHeader: {
    paddingHorizontal: 20,
    paddingVertical: 16,
  },
  progressContainer: {
    gap: 8,
  },
  progressBar: {
    height: 6,
    backgroundColor: 'rgba(255, 255, 255, 0.3)',
    borderRadius: 3,
    overflow: 'hidden',
  },
  progressFill: {
    height: '100%',
    backgroundColor: '#fff',
    borderRadius: 3,
  },
  progressText: {
    fontSize: 13,
    fontWeight: '600',
    color: '#fff',
    textAlign: 'center',
  },
  scrollView: {
    flex: 1,
    zIndex: 2,
  },
  scrollContent: {
    flexGrow: 1,
    paddingVertical: 20,
    paddingHorizontal: 20,
    paddingBottom: 100,
  },
  logoContainer: {
    alignItems: 'center',
    marginBottom: 24,
  },
  brandName: {
    fontSize: 28,
    fontWeight: 'bold',
    color: '#fff',
    letterSpacing: 2,
    marginTop: 12,
    textShadowColor: 'rgba(0, 0, 0, 0.75)',
    textShadowOffset: { width: 0, height: 2 },
    textShadowRadius: 4,
  },
  formContainer: {
    width: '100%',
    maxWidth: 440,
    alignSelf: 'center',
  },
  formCard: {
    backgroundColor: 'rgba(255, 255, 255, 0.95)',
    borderRadius: 20,
    padding: 28,
    shadowColor: '#000',
    shadowOffset: { width: 0, height: 10 },
    shadowOpacity: 0.3,
    shadowRadius: 20,
    elevation: 10,
  },
  stepContainer: {
    alignItems: 'center',
    gap: 16,
  },
  stepTitle: {
    fontSize: 24,
    fontWeight: 'bold',
    color: '#1a1a1a',
    textAlign: 'center',
  },
  stepSubtitle: {
    fontSize: 15,
    color: '#666',
    textAlign: 'center',
    marginBottom: 8,
  },
  inputGroup: {
    width: '100%',
    marginBottom: 16,
  },
  label: {
    fontSize: 14,
    fontWeight: '600',
    color: '#333',
    marginBottom: 8,
  },
  input: {
    width: '100%',
    backgroundColor: '#f8f9fa',
    borderRadius: 12,
    padding: 16,
    color: '#1a1a1a',
    fontSize: 16,
    borderWidth: 1,
    borderColor: '#e0e0e0',
    textAlign: 'center',
  },
  optionsContainer: {
    width: '100%',
    gap: 12,
    marginTop: 8,
  },
  optionCard: {
    borderRadius: 16,
    overflow: 'hidden',
  },
  optionCardInner: {
    padding: 20,
    alignItems: 'center',
  },
  optionCardSelected: {
    shadowColor: '#667eea',
    shadowOffset: { width: 0, height: 4 },
    shadowOpacity: 0.3,
    shadowRadius: 8,
    elevation: 5,
  },
  optionText: {
    fontSize: 18,
    fontWeight: '700',
    color: '#666',
  },
  optionTextSelected: {
    color: '#fff',
  },
  listOption: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'space-between',
    backgroundColor: '#fff',
    borderRadius: 16,
    padding: 20,
    borderWidth: 2,
    borderColor: '#e0e0e0',
  },
  listOptionSelected: {
    borderColor: '#667eea',
    backgroundColor: '#f5f5ff',
  },
  listOptionContent: {
    flex: 1,
  },
  listOptionText: {
    fontSize: 16,
    fontWeight: '700',
    color: '#333',
  },
  listOptionTextSelected: {
    color: '#667eea',
  },
  listOptionSubtext: {
    fontSize: 14,
    color: '#999',
    marginTop: 4,
  },
  listOptionSubtextSelected: {
    color: '#667eea',
  },
  linkContainer: {
    flexDirection: 'row',
    justifyContent: 'center',
    marginTop: 20,
    paddingHorizontal: 20,
  },
  linkText: {
    color: 'rgba(255, 255, 255, 0.9)',
    fontSize: 15,
    textShadowColor: 'rgba(0, 0, 0, 0.75)',
    textShadowOffset: { width: 0, height: 1 },
    textShadowRadius: 3,
  },
  link: {
    color: '#fff',
    fontSize: 15,
    fontWeight: '700',
    textShadowColor: 'rgba(0, 0, 0, 0.75)',
    textShadowOffset: { width: 0, height: 1 },
    textShadowRadius: 3,
  },
  footer: {
    position: 'absolute',
    bottom: 0,
    left: 0,
    right: 0,
    flexDirection: 'row',
    padding: 20,
    gap: 12,
    backgroundColor: 'rgba(255, 255, 255, 0.95)',
    borderTopWidth: 1,
    borderTopColor: 'rgba(0, 0, 0, 0.1)',
    zIndex: 3,
  },
  backButton: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: 6,
    paddingVertical: 16,
    paddingHorizontal: 20,
    borderRadius: 12,
    borderWidth: 2,
    borderColor: '#e0e0e0',
    backgroundColor: '#fff',
  },
  backButtonText: {
    fontSize: 16,
    fontWeight: '700',
    color: '#1976D2',
  },
  nextButton: {
    flex: 1,
    borderRadius: 12,
    overflow: 'hidden',
  },
  nextButtonFull: {
    flex: 1,
  },
  nextButtonDisabled: {
    opacity: 0.5,
  },
  nextButtonGradient: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'center',
    gap: 8,
    paddingVertical: 16,
    paddingHorizontal: 24,
  },
  nextButtonText: {
    fontSize: 16,
    fontWeight: '700',
    color: '#fff',
  },
  errorContainer: {
    width: '100%',
    backgroundColor: '#ffebee',
    borderRadius: 12,
    padding: 16,
    marginBottom: 16,
    borderLeftWidth: 4,
    borderLeftColor: '#e74c3c',
  },
  errorText: {
    color: '#c62828',
    fontSize: 14,
    lineHeight: 20,
    textAlign: 'center',
  },
  warningText: {
    color: '#e74c3c',
    fontSize: 13,
    marginTop: 4,
    textAlign: 'center',
  },
});
