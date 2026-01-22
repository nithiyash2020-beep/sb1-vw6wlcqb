import { useState } from 'react';
import {
  View,
  Text,
  ScrollView,
  StyleSheet,
  SafeAreaView,
  TouchableOpacity,
  TextInput,
  Alert,
  ImageBackground,
} from 'react-native';
import { router } from 'expo-router';
import { LinearGradient } from 'expo-linear-gradient';
import { useAuth } from '@/contexts/AuthContext';
import { supabase } from '@/lib/supabase';
import {
  User,
  Calendar,
  Ruler,
  Weight,
  Target,
  TrendingUp,
  Utensils,
  ChevronRight,
  CheckCircle2,
} from 'lucide-react-native';

type OnboardingStep = 'welcome' | 'gender' | 'age' | 'height' | 'weight' | 'goal' | 'activity' | 'diet';

export default function OnboardingScreen() {
  const { user } = useAuth();
  const [currentStep, setCurrentStep] = useState<OnboardingStep>('welcome');
  const [loading, setLoading] = useState(false);

  const [formData, setFormData] = useState({
    gender: '',
    age: '',
    height: '',
    weight: '',
    targetWeight: '',
    fitnessLevel: '',
    foodPreference: '',
  });

  const steps: OnboardingStep[] = ['welcome', 'gender', 'age', 'height', 'weight', 'goal', 'activity', 'diet'];
  const currentStepIndex = steps.indexOf(currentStep);
  const progress = ((currentStepIndex + 1) / steps.length) * 100;

  const handleNext = () => {
    const nextIndex = currentStepIndex + 1;
    if (nextIndex < steps.length) {
      setCurrentStep(steps[nextIndex]);
    } else {
      handleComplete();
    }
  };

  const handleBack = () => {
    const prevIndex = currentStepIndex - 1;
    if (prevIndex >= 0) {
      setCurrentStep(steps[prevIndex]);
    }
  };

  const handleComplete = async () => {
    if (!user) return;

    setLoading(true);
    try {
      const calculateAge = (ageStr: string) => {
        const age = parseInt(ageStr);
        const currentYear = new Date().getFullYear();
        return new Date(currentYear - age, 0, 1);
      };

      const { error } = await supabase
        .from('user_profiles')
        .upsert({
          id: user.id,
          gender: formData.gender,
          date_of_birth: calculateAge(formData.age),
          height_cm: parseFloat(formData.height),
          weight_kg: parseFloat(formData.weight),
          target_weight_kg: parseFloat(formData.targetWeight),
          fitness_level: formData.fitnessLevel,
          food_preference: formData.foodPreference,
          onboarding_completed: true,
        });

      if (error) throw error;

      router.replace('/(tabs)');
    } catch (error: any) {
      Alert.alert('Error', error.message);
    } finally {
      setLoading(false);
    }
  };

  const renderWelcome = () => (
    <View style={styles.stepContainer}>
      <LinearGradient
        colors={['#667eea', '#764ba2']}
        style={styles.iconCircle}
      >
        <CheckCircle2 size={80} color="#fff" strokeWidth={2} />
      </LinearGradient>
      <Text style={styles.stepTitle}>Welcome to Revive Out!</Text>
      <Text style={styles.stepSubtitle}>
        Let's personalize your health journey in just a few steps
      </Text>
      <View style={styles.featureList}>
        <View style={styles.featureItem}>
          <CheckCircle2 size={20} color="#667eea" />
          <Text style={styles.featureText}>Personalized workout plans</Text>
        </View>
        <View style={styles.featureItem}>
          <CheckCircle2 size={20} color="#667eea" />
          <Text style={styles.featureText}>Custom nutrition guidance</Text>
        </View>
        <View style={styles.featureItem}>
          <CheckCircle2 size={20} color="#667eea" />
          <Text style={styles.featureText}>Track your progress</Text>
        </View>
        <View style={styles.featureItem}>
          <CheckCircle2 size={20} color="#667eea" />
          <Text style={styles.featureText}>Connect with expert coaches</Text>
        </View>
      </View>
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
      case 'welcome':
        return renderWelcome();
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

  const canProceed = () => {
    switch (currentStep) {
      case 'welcome':
        return true;
      case 'gender':
        return formData.gender !== '';
      case 'age':
        return formData.age !== '' && parseInt(formData.age) > 0;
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

  return (
    <ImageBackground
      source={{ uri: 'https://images.pexels.com/photos/4162449/pexels-photo-4162449.jpeg?auto=compress&cs=tinysrgb&w=1200' }}
      style={styles.backgroundImage}
      blurRadius={2}
    >
      <SafeAreaView style={styles.container}>
        <LinearGradient
          colors={['rgba(102, 126, 234, 0.95)', 'rgba(118, 75, 162, 0.95)']}
          style={styles.header}
        >
          <View style={styles.progressContainer}>
            <View style={styles.progressBar}>
              <View style={[styles.progressFill, { width: `${progress}%` }]} />
            </View>
            <Text style={styles.progressText}>
              {currentStepIndex + 1} of {steps.length}
            </Text>
          </View>
        </LinearGradient>

        <ScrollView style={styles.content} contentContainerStyle={styles.contentContainer}>
          <View style={styles.stepWrapper}>
            {renderStep()}
          </View>
        </ScrollView>

        <View style={styles.footer}>
          {currentStep !== 'welcome' && (
            <TouchableOpacity style={styles.backButton} onPress={handleBack}>
              <Text style={styles.backButtonText}>Back</Text>
            </TouchableOpacity>
          )}
          <TouchableOpacity
            style={[styles.nextButton, !canProceed() && styles.nextButtonDisabled]}
            onPress={handleNext}
            disabled={!canProceed() || loading}
          >
            <LinearGradient
              colors={canProceed() ? ['#667eea', '#764ba2'] : ['#ccc', '#999']}
              style={styles.nextButtonGradient}
            >
              <Text style={styles.nextButtonText}>
                {currentStep === 'diet' ? 'Complete' : 'Next'}
              </Text>
              <ChevronRight size={20} color="#fff" />
            </LinearGradient>
          </TouchableOpacity>
        </View>
      </SafeAreaView>
    </ImageBackground>
  );
}

const styles = StyleSheet.create({
  backgroundImage: {
    flex: 1,
    width: '100%',
    height: '100%',
  },
  container: {
    flex: 1,
    backgroundColor: 'rgba(255, 255, 255, 0.85)',
  },
  header: {
    paddingTop: 20,
    paddingBottom: 24,
    paddingHorizontal: 20,
  },
  progressContainer: {
    gap: 8,
  },
  progressBar: {
    height: 8,
    backgroundColor: 'rgba(255, 255, 255, 0.3)',
    borderRadius: 4,
    overflow: 'hidden',
  },
  progressFill: {
    height: '100%',
    backgroundColor: '#fff',
    borderRadius: 4,
  },
  progressText: {
    fontSize: 14,
    fontWeight: '600',
    color: '#fff',
    textAlign: 'center',
  },
  content: {
    flex: 1,
  },
  contentContainer: {
    flexGrow: 1,
    justifyContent: 'center',
    padding: 20,
  },
  stepWrapper: {
    backgroundColor: 'rgba(255, 255, 255, 0.95)',
    borderRadius: 24,
    padding: 20,
    marginHorizontal: 4,
    shadowColor: '#000',
    shadowOffset: { width: 0, height: 4 },
    shadowOpacity: 0.15,
    shadowRadius: 12,
    elevation: 6,
  },
  stepContainer: {
    alignItems: 'center',
    gap: 16,
  },
  iconCircle: {
    width: 140,
    height: 140,
    borderRadius: 70,
    justifyContent: 'center',
    alignItems: 'center',
    marginBottom: 16,
  },
  stepTitle: {
    fontSize: 28,
    fontWeight: 'bold',
    color: '#1a1a1a',
    textAlign: 'center',
  },
  stepSubtitle: {
    fontSize: 16,
    color: '#666',
    textAlign: 'center',
    marginBottom: 16,
  },
  featureList: {
    width: '100%',
    gap: 12,
    marginTop: 24,
  },
  featureItem: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: 12,
  },
  featureText: {
    fontSize: 16,
    color: '#333',
    fontWeight: '500',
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
  input: {
    width: '100%',
    backgroundColor: '#fff',
    borderRadius: 16,
    padding: 20,
    fontSize: 18,
    color: '#1a1a1a',
    borderWidth: 2,
    borderColor: '#e0e0e0',
    textAlign: 'center',
    fontWeight: '600',
    marginTop: 8,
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
  footer: {
    flexDirection: 'row',
    padding: 20,
    gap: 12,
    backgroundColor: '#fff',
    borderTopWidth: 1,
    borderTopColor: '#e0e0e0',
  },
  backButton: {
    paddingVertical: 16,
    paddingHorizontal: 24,
    borderRadius: 12,
    borderWidth: 2,
    borderColor: '#e0e0e0',
  },
  backButtonText: {
    fontSize: 16,
    fontWeight: '700',
    color: '#666',
  },
  nextButton: {
    flex: 1,
    borderRadius: 12,
    overflow: 'hidden',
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
});
