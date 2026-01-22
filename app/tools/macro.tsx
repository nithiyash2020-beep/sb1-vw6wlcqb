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
} from 'react-native';
import { router } from 'expo-router';
import { ArrowLeft, PieChart } from 'lucide-react-native';

export default function MacroCalculatorScreen() {
  const [weight, setWeight] = useState('');
  const [height, setHeight] = useState('');
  const [age, setAge] = useState('');
  const [gender, setGender] = useState<'male' | 'female'>('male');
  const [activityLevel, setActivityLevel] = useState('moderate');
  const [goal, setGoal] = useState<'lose' | 'maintain' | 'gain'>('maintain');
  const [result, setResult] = useState<any>(null);

  const calculateMacros = () => {
    if (!weight || !height || !age) {
      Alert.alert('Missing Information', 'Please fill in all fields');
      return;
    }

    const w = parseFloat(weight);
    const h = parseFloat(height);
    const a = parseFloat(age);

    const bmr =
      gender === 'male'
        ? 10 * w + 6.25 * h - 5 * a + 5
        : 10 * w + 6.25 * h - 5 * a - 161;

    const activityMultipliers: Record<string, number> = {
      sedentary: 1.2,
      light: 1.375,
      moderate: 1.55,
      active: 1.725,
      veryActive: 1.9,
    };

    let tdee = bmr * activityMultipliers[activityLevel];

    if (goal === 'lose') {
      tdee -= 500;
    } else if (goal === 'gain') {
      tdee += 500;
    }

    const protein = w * 2;
    const fat = w * 0.8;
    const proteinCalories = protein * 4;
    const fatCalories = fat * 9;
    const carbsCalories = tdee - proteinCalories - fatCalories;
    const carbs = carbsCalories / 4;

    setResult({
      calories: Math.round(tdee),
      protein: Math.round(protein),
      carbs: Math.round(carbs),
      fat: Math.round(fat),
      proteinPercentage: Math.round((proteinCalories / tdee) * 100),
      carbsPercentage: Math.round((carbsCalories / tdee) * 100),
      fatPercentage: Math.round((fatCalories / tdee) * 100),
    });
  };

  return (
    <SafeAreaView style={styles.container}>
      <View style={styles.header}>
        <TouchableOpacity onPress={() => router.back()}>
          <ArrowLeft size={24} color="#1976D2" />
        </TouchableOpacity>
        <Text style={styles.headerTitle}>Macro Calculator</Text>
        <View style={{ width: 24 }} />
      </View>

      <ScrollView style={styles.content} showsVerticalScrollIndicator={false}>
        <View style={styles.card}>
          <Text style={styles.sectionTitle}>Your Goal</Text>
          <View style={styles.goalButtons}>
            <TouchableOpacity
              style={[styles.goalButton, goal === 'lose' && styles.goalButtonActive]}
              onPress={() => setGoal('lose')}
            >
              <Text style={[styles.goalButtonText, goal === 'lose' && styles.goalButtonTextActive]}>
                Weight Loss
              </Text>
            </TouchableOpacity>
            <TouchableOpacity
              style={[styles.goalButton, goal === 'maintain' && styles.goalButtonActive]}
              onPress={() => setGoal('maintain')}
            >
              <Text
                style={[styles.goalButtonText, goal === 'maintain' && styles.goalButtonTextActive]}
              >
                Maintain
              </Text>
            </TouchableOpacity>
            <TouchableOpacity
              style={[styles.goalButton, goal === 'gain' && styles.goalButtonActive]}
              onPress={() => setGoal('gain')}
            >
              <Text style={[styles.goalButtonText, goal === 'gain' && styles.goalButtonTextActive]}>
                Muscle Gain
              </Text>
            </TouchableOpacity>
          </View>

          <Text style={styles.sectionTitle}>Personal Info</Text>
          <View style={styles.genderButtons}>
            <TouchableOpacity
              style={[styles.genderButton, gender === 'male' && styles.genderButtonActive]}
              onPress={() => setGender('male')}
            >
              <Text
                style={[styles.genderButtonText, gender === 'male' && styles.genderButtonTextActive]}
              >
                Male
              </Text>
            </TouchableOpacity>
            <TouchableOpacity
              style={[styles.genderButton, gender === 'female' && styles.genderButtonActive]}
              onPress={() => setGender('female')}
            >
              <Text
                style={[
                  styles.genderButtonText,
                  gender === 'female' && styles.genderButtonTextActive,
                ]}
              >
                Female
              </Text>
            </TouchableOpacity>
          </View>

          <Text style={styles.label}>Weight (kg)</Text>
          <TextInput
            style={styles.input}
            value={weight}
            onChangeText={setWeight}
            keyboardType="numeric"
            placeholder="Enter weight"
            placeholderTextColor="#999"
          />

          <Text style={styles.label}>Height (cm)</Text>
          <TextInput
            style={styles.input}
            value={height}
            onChangeText={setHeight}
            keyboardType="numeric"
            placeholder="Enter height"
            placeholderTextColor="#999"
          />

          <Text style={styles.label}>Age</Text>
          <TextInput
            style={styles.input}
            value={age}
            onChangeText={setAge}
            keyboardType="numeric"
            placeholder="Enter age"
            placeholderTextColor="#999"
          />

          <Text style={styles.label}>Activity Level</Text>
          <View style={styles.activityButtons}>
            {[
              { key: 'sedentary', label: 'Sedentary' },
              { key: 'light', label: 'Light' },
              { key: 'moderate', label: 'Moderate' },
              { key: 'active', label: 'Active' },
              { key: 'veryActive', label: 'Very Active' },
            ].map((item) => (
              <TouchableOpacity
                key={item.key}
                style={[
                  styles.activityButton,
                  activityLevel === item.key && styles.activityButtonActive,
                ]}
                onPress={() => setActivityLevel(item.key)}
              >
                <Text
                  style={[
                    styles.activityButtonText,
                    activityLevel === item.key && styles.activityButtonTextActive,
                  ]}
                >
                  {item.label}
                </Text>
              </TouchableOpacity>
            ))}
          </View>

          <TouchableOpacity style={styles.calculateButton} onPress={calculateMacros}>
            <Text style={styles.calculateButtonText}>Calculate Macros</Text>
          </TouchableOpacity>
        </View>

        {result && (
          <View style={styles.resultCard}>
            <View style={styles.resultHeader}>
              <PieChart size={32} color="#1976D2" />
              <Text style={styles.resultTitle}>Your Daily Macros</Text>
            </View>

            <View style={styles.calorieCard}>
              <Text style={styles.calorieLabel}>Daily Calories</Text>
              <Text style={styles.calorieValue}>{result.calories} kcal</Text>
            </View>

            <View style={styles.macroGrid}>
              <View style={[styles.macroCard, { backgroundColor: '#FFF3E0' }]}>
                <Text style={[styles.macroValue, { color: '#F57C00' }]}>{result.protein}g</Text>
                <Text style={styles.macroLabel}>Protein</Text>
                <Text style={styles.macroPercentage}>{result.proteinPercentage}%</Text>
              </View>

              <View style={[styles.macroCard, { backgroundColor: '#E8F5E9' }]}>
                <Text style={[styles.macroValue, { color: '#388E3C' }]}>{result.carbs}g</Text>
                <Text style={styles.macroLabel}>Carbs</Text>
                <Text style={styles.macroPercentage}>{result.carbsPercentage}%</Text>
              </View>

              <View style={[styles.macroCard, { backgroundColor: '#E3F2FD' }]}>
                <Text style={[styles.macroValue, { color: '#1976D2' }]}>{result.fat}g</Text>
                <Text style={styles.macroLabel}>Fat</Text>
                <Text style={styles.macroPercentage}>{result.fatPercentage}%</Text>
              </View>
            </View>

            <View style={styles.infoBox}>
              <Text style={styles.infoText}>
                These macros are calculated based on your goal and activity level. Adjust as needed
                based on your progress.
              </Text>
            </View>
          </View>
        )}
      </ScrollView>
    </SafeAreaView>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: '#f8f9fa',
  },
  header: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'space-between',
    paddingHorizontal: 16,
    paddingVertical: 12,
    backgroundColor: '#fff',
    borderBottomWidth: 1,
    borderBottomColor: '#e0e0e0',
  },
  headerTitle: {
    fontSize: 18,
    fontWeight: '700',
    color: '#1a1a1a',
  },
  content: {
    flex: 1,
  },
  card: {
    backgroundColor: '#fff',
    margin: 16,
    padding: 20,
    borderRadius: 16,
    shadowColor: '#000',
    shadowOffset: { width: 0, height: 2 },
    shadowOpacity: 0.08,
    shadowRadius: 4,
    elevation: 3,
  },
  sectionTitle: {
    fontSize: 16,
    fontWeight: '700',
    color: '#1a1a1a',
    marginBottom: 12,
    marginTop: 8,
  },
  goalButtons: {
    flexDirection: 'row',
    gap: 8,
    marginBottom: 20,
  },
  goalButton: {
    flex: 1,
    paddingVertical: 12,
    paddingHorizontal: 8,
    borderRadius: 12,
    backgroundColor: '#f0f0f0',
    alignItems: 'center',
  },
  goalButtonActive: {
    backgroundColor: '#1976D2',
  },
  goalButtonText: {
    fontSize: 13,
    fontWeight: '600',
    color: '#666',
  },
  goalButtonTextActive: {
    color: '#fff',
  },
  genderButtons: {
    flexDirection: 'row',
    gap: 12,
    marginBottom: 20,
  },
  genderButton: {
    flex: 1,
    paddingVertical: 12,
    paddingHorizontal: 20,
    borderRadius: 12,
    backgroundColor: '#f0f0f0',
    alignItems: 'center',
  },
  genderButtonActive: {
    backgroundColor: '#1976D2',
  },
  genderButtonText: {
    fontSize: 15,
    fontWeight: '600',
    color: '#666',
  },
  genderButtonTextActive: {
    color: '#fff',
  },
  label: {
    fontSize: 14,
    fontWeight: '600',
    color: '#333',
    marginBottom: 8,
    marginTop: 12,
  },
  input: {
    borderWidth: 1,
    borderColor: '#e0e0e0',
    borderRadius: 12,
    padding: 14,
    fontSize: 16,
    color: '#1a1a1a',
    backgroundColor: '#fafafa',
  },
  activityButtons: {
    gap: 8,
    marginTop: 4,
  },
  activityButton: {
    paddingVertical: 12,
    paddingHorizontal: 16,
    borderRadius: 12,
    backgroundColor: '#f0f0f0',
    alignItems: 'center',
  },
  activityButtonActive: {
    backgroundColor: '#1976D2',
  },
  activityButtonText: {
    fontSize: 14,
    fontWeight: '600',
    color: '#666',
  },
  activityButtonTextActive: {
    color: '#fff',
  },
  calculateButton: {
    backgroundColor: '#1976D2',
    paddingVertical: 16,
    borderRadius: 12,
    alignItems: 'center',
    marginTop: 24,
    shadowColor: '#1976D2',
    shadowOffset: { width: 0, height: 4 },
    shadowOpacity: 0.3,
    shadowRadius: 8,
    elevation: 5,
  },
  calculateButtonText: {
    color: '#fff',
    fontSize: 16,
    fontWeight: '700',
  },
  resultCard: {
    backgroundColor: '#fff',
    margin: 16,
    marginTop: 0,
    padding: 20,
    borderRadius: 16,
    shadowColor: '#000',
    shadowOffset: { width: 0, height: 2 },
    shadowOpacity: 0.08,
    shadowRadius: 4,
    elevation: 3,
  },
  resultHeader: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: 12,
    marginBottom: 20,
  },
  resultTitle: {
    fontSize: 18,
    fontWeight: '700',
    color: '#1a1a1a',
  },
  calorieCard: {
    backgroundColor: '#E3F2FD',
    padding: 20,
    borderRadius: 12,
    alignItems: 'center',
    marginBottom: 20,
  },
  calorieLabel: {
    fontSize: 14,
    fontWeight: '600',
    color: '#1976D2',
    marginBottom: 8,
  },
  calorieValue: {
    fontSize: 32,
    fontWeight: 'bold',
    color: '#1976D2',
  },
  macroGrid: {
    flexDirection: 'row',
    gap: 12,
    marginBottom: 20,
  },
  macroCard: {
    flex: 1,
    padding: 16,
    borderRadius: 12,
    alignItems: 'center',
  },
  macroValue: {
    fontSize: 24,
    fontWeight: 'bold',
    marginBottom: 4,
  },
  macroLabel: {
    fontSize: 12,
    color: '#666',
    marginBottom: 4,
  },
  macroPercentage: {
    fontSize: 11,
    color: '#999',
  },
  infoBox: {
    backgroundColor: '#FFF3E0',
    padding: 16,
    borderRadius: 12,
  },
  infoText: {
    fontSize: 13,
    color: '#666',
    lineHeight: 18,
    textAlign: 'center',
  },
});
