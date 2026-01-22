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
import { ArrowLeft, Target, TrendingDown, TrendingUp, Activity } from 'lucide-react-native';

type Goal = 'lose' | 'maintain' | 'gain';

export default function GoalCalculatorScreen() {
  const [currentWeight, setCurrentWeight] = useState('');
  const [targetWeight, setTargetWeight] = useState('');
  const [height, setHeight] = useState('');
  const [age, setAge] = useState('');
  const [gender, setGender] = useState<'male' | 'female'>('male');
  const [activityLevel, setActivityLevel] = useState('moderate');
  const [goal, setGoal] = useState<Goal>('lose');
  const [result, setResult] = useState<any>(null);

  const calculateGoal = () => {
    if (!currentWeight || !targetWeight || !height || !age) {
      Alert.alert('Missing Information', 'Please fill in all fields');
      return;
    }

    const weight = parseFloat(currentWeight);
    const target = parseFloat(targetWeight);
    const heightCm = parseFloat(height);
    const ageNum = parseFloat(age);

    const bmr =
      gender === 'male'
        ? 10 * weight + 6.25 * heightCm - 5 * ageNum + 5
        : 10 * weight + 6.25 * heightCm - 5 * ageNum - 161;

    const activityMultipliers: Record<string, number> = {
      sedentary: 1.2,
      light: 1.375,
      moderate: 1.55,
      active: 1.725,
      veryActive: 1.9,
    };

    const tdee = bmr * activityMultipliers[activityLevel];
    const weightDiff = Math.abs(target - weight);
    const weeksToGoal = Math.ceil(weightDiff / 0.5);

    let dailyCalories = tdee;
    if (target < weight) {
      dailyCalories = tdee - 500;
    } else if (target > weight) {
      dailyCalories = tdee + 500;
    }

    setResult({
      bmr: Math.round(bmr),
      tdee: Math.round(tdee),
      dailyCalories: Math.round(dailyCalories),
      weightDiff: weightDiff.toFixed(1),
      weeksToGoal,
      goalType: target < weight ? 'lose' : target > weight ? 'gain' : 'maintain',
    });
  };

  return (
    <SafeAreaView style={styles.container}>
      <View style={styles.header}>
        <TouchableOpacity onPress={() => router.back()}>
          <ArrowLeft size={24} color="#1976D2" />
        </TouchableOpacity>
        <Text style={styles.headerTitle}>Goal Calculator</Text>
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
              <TrendingDown size={20} color={goal === 'lose' ? '#fff' : '#EF5350'} />
              <Text style={[styles.goalButtonText, goal === 'lose' && styles.goalButtonTextActive]}>
                Lose Weight
              </Text>
            </TouchableOpacity>
            <TouchableOpacity
              style={[styles.goalButton, goal === 'maintain' && styles.goalButtonActive]}
              onPress={() => setGoal('maintain')}
            >
              <Activity size={20} color={goal === 'maintain' ? '#fff' : '#FFA726'} />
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
              <TrendingUp size={20} color={goal === 'gain' ? '#fff' : '#66BB6A'} />
              <Text style={[styles.goalButtonText, goal === 'gain' && styles.goalButtonTextActive]}>
                Gain Weight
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

          <Text style={styles.label}>Current Weight (kg)</Text>
          <TextInput
            style={styles.input}
            value={currentWeight}
            onChangeText={setCurrentWeight}
            keyboardType="numeric"
            placeholder="Enter current weight"
            placeholderTextColor="#999"
          />

          <Text style={styles.label}>Target Weight (kg)</Text>
          <TextInput
            style={styles.input}
            value={targetWeight}
            onChangeText={setTargetWeight}
            keyboardType="numeric"
            placeholder="Enter target weight"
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

          <TouchableOpacity style={styles.calculateButton} onPress={calculateGoal}>
            <Text style={styles.calculateButtonText}>Calculate Plan</Text>
          </TouchableOpacity>
        </View>

        {result && (
          <View style={styles.resultCard}>
            <View style={styles.resultHeader}>
              <Target size={32} color="#1976D2" />
              <Text style={styles.resultTitle}>Your Personalized Plan</Text>
            </View>

            <View style={styles.statsGrid}>
              <View style={styles.statCard}>
                <Text style={styles.statLabel}>Weight to {result.goalType}</Text>
                <Text style={styles.statValue}>{result.weightDiff} kg</Text>
              </View>
              <View style={styles.statCard}>
                <Text style={styles.statLabel}>Time to Goal</Text>
                <Text style={styles.statValue}>{result.weeksToGoal} weeks</Text>
              </View>
            </View>

            <View style={styles.calorieCard}>
              <Text style={styles.calorieTitle}>Daily Calorie Target</Text>
              <Text style={styles.calorieValue}>{result.dailyCalories} kcal</Text>
              <View style={styles.calorieDetails}>
                <View style={styles.calorieDetail}>
                  <Text style={styles.calorieDetailLabel}>BMR</Text>
                  <Text style={styles.calorieDetailValue}>{result.bmr} kcal</Text>
                </View>
                <View style={styles.calorieDetail}>
                  <Text style={styles.calorieDetailLabel}>TDEE</Text>
                  <Text style={styles.calorieDetailValue}>{result.tdee} kcal</Text>
                </View>
              </View>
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
    flexDirection: 'column',
    alignItems: 'center',
    gap: 6,
    paddingVertical: 12,
    paddingHorizontal: 8,
    borderRadius: 12,
    backgroundColor: '#f0f0f0',
    borderWidth: 2,
    borderColor: 'transparent',
  },
  goalButtonActive: {
    backgroundColor: '#1976D2',
    borderColor: '#1976D2',
  },
  goalButtonText: {
    fontSize: 12,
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
  statsGrid: {
    flexDirection: 'row',
    gap: 12,
    marginBottom: 20,
  },
  statCard: {
    flex: 1,
    backgroundColor: '#f8f9fa',
    padding: 16,
    borderRadius: 12,
    alignItems: 'center',
  },
  statLabel: {
    fontSize: 13,
    color: '#666',
    marginBottom: 8,
    textAlign: 'center',
  },
  statValue: {
    fontSize: 20,
    fontWeight: 'bold',
    color: '#1976D2',
  },
  calorieCard: {
    backgroundColor: '#E3F2FD',
    padding: 20,
    borderRadius: 12,
    alignItems: 'center',
  },
  calorieTitle: {
    fontSize: 14,
    fontWeight: '600',
    color: '#1976D2',
    marginBottom: 8,
  },
  calorieValue: {
    fontSize: 36,
    fontWeight: 'bold',
    color: '#1976D2',
    marginBottom: 16,
  },
  calorieDetails: {
    flexDirection: 'row',
    gap: 24,
  },
  calorieDetail: {
    alignItems: 'center',
  },
  calorieDetailLabel: {
    fontSize: 12,
    color: '#666',
    marginBottom: 4,
  },
  calorieDetailValue: {
    fontSize: 16,
    fontWeight: '700',
    color: '#1976D2',
  },
});
