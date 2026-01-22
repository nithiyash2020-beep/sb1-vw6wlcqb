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
import { ArrowLeft, Info } from 'lucide-react-native';

export default function BodyFatCalculatorScreen() {
  const [gender, setGender] = useState<'male' | 'female'>('male');
  const [age, setAge] = useState('');
  const [weight, setWeight] = useState('');
  const [height, setHeight] = useState('');
  const [neck, setNeck] = useState('');
  const [waist, setWaist] = useState('');
  const [hip, setHip] = useState('');
  const [result, setResult] = useState<number | null>(null);

  const calculateBodyFat = () => {
    if (!age || !weight || !height || !neck || !waist) {
      Alert.alert('Missing Information', 'Please fill in all required fields');
      return;
    }

    if (gender === 'female' && !hip) {
      Alert.alert('Missing Information', 'Hip measurement is required for females');
      return;
    }

    const heightCm = parseFloat(height);
    const neckCm = parseFloat(neck);
    const waistCm = parseFloat(waist);
    const hipCm = hip ? parseFloat(hip) : 0;

    let bodyFat = 0;
    if (gender === 'male') {
      bodyFat =
        495 /
          (1.0324 -
            0.19077 * Math.log10(waistCm - neckCm) +
            0.15456 * Math.log10(heightCm)) -
        450;
    } else {
      bodyFat =
        495 /
          (1.29579 -
            0.35004 * Math.log10(waistCm + hipCm - neckCm) +
            0.221 * Math.log10(heightCm)) -
        450;
    }

    setResult(Math.max(0, Math.min(100, bodyFat)));
  };

  const getCategory = (bf: number) => {
    if (gender === 'male') {
      if (bf < 6) return { text: 'Essential Fat', color: '#2196F3' };
      if (bf < 14) return { text: 'Athletes', color: '#4CAF50' };
      if (bf < 18) return { text: 'Fitness', color: '#8BC34A' };
      if (bf < 25) return { text: 'Average', color: '#FFC107' };
      return { text: 'Obese', color: '#F44336' };
    } else {
      if (bf < 14) return { text: 'Essential Fat', color: '#2196F3' };
      if (bf < 21) return { text: 'Athletes', color: '#4CAF50' };
      if (bf < 25) return { text: 'Fitness', color: '#8BC34A' };
      if (bf < 32) return { text: 'Average', color: '#FFC107' };
      return { text: 'Obese', color: '#F44336' };
    }
  };

  return (
    <SafeAreaView style={styles.container}>
      <View style={styles.header}>
        <TouchableOpacity onPress={() => router.back()}>
          <ArrowLeft size={24} color="#1976D2" />
        </TouchableOpacity>
        <Text style={styles.headerTitle}>Body Fat Calculator</Text>
        <View style={{ width: 24 }} />
      </View>

      <ScrollView style={styles.content} showsVerticalScrollIndicator={false}>
        <View style={styles.infoCard}>
          <Info size={20} color="#1976D2" />
          <Text style={styles.infoText}>
            US Navy method - Measure circumferences in centimeters
          </Text>
        </View>

        <View style={styles.card}>
          <Text style={styles.sectionTitle}>Gender</Text>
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

          <Text style={styles.label}>Age (years)</Text>
          <TextInput
            style={styles.input}
            value={age}
            onChangeText={setAge}
            keyboardType="numeric"
            placeholder="Enter age"
            placeholderTextColor="#999"
          />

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

          <Text style={styles.label}>Neck Circumference (cm)</Text>
          <TextInput
            style={styles.input}
            value={neck}
            onChangeText={setNeck}
            keyboardType="numeric"
            placeholder="Measure around neck"
            placeholderTextColor="#999"
          />

          <Text style={styles.label}>Waist Circumference (cm)</Text>
          <TextInput
            style={styles.input}
            value={waist}
            onChangeText={setWaist}
            keyboardType="numeric"
            placeholder="Measure at belly button level"
            placeholderTextColor="#999"
          />

          {gender === 'female' && (
            <>
              <Text style={styles.label}>Hip Circumference (cm)</Text>
              <TextInput
                style={styles.input}
                value={hip}
                onChangeText={setHip}
                keyboardType="numeric"
                placeholder="Measure at widest point"
                placeholderTextColor="#999"
              />
            </>
          )}

          <TouchableOpacity style={styles.calculateButton} onPress={calculateBodyFat}>
            <Text style={styles.calculateButtonText}>Calculate Body Fat %</Text>
          </TouchableOpacity>
        </View>

        {result !== null && (
          <View style={styles.resultCard}>
            <Text style={styles.resultTitle}>Your Body Fat Percentage</Text>
            <Text style={styles.resultValue}>{result.toFixed(1)}%</Text>
            <View
              style={[styles.categoryBadge, { backgroundColor: getCategory(result).color + '20' }]}
            >
              <Text style={[styles.categoryText, { color: getCategory(result).color }]}>
                {getCategory(result).text}
              </Text>
            </View>
            <Text style={styles.resultInfo}>
              Body fat percentage is the proportion of fat to your total body weight.
            </Text>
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
  infoCard: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: 12,
    margin: 16,
    marginBottom: 8,
    padding: 16,
    backgroundColor: '#E3F2FD',
    borderRadius: 12,
  },
  infoText: {
    flex: 1,
    fontSize: 14,
    color: '#1976D2',
    lineHeight: 20,
  },
  card: {
    backgroundColor: '#fff',
    margin: 16,
    marginTop: 8,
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
    padding: 24,
    borderRadius: 16,
    alignItems: 'center',
    shadowColor: '#000',
    shadowOffset: { width: 0, height: 2 },
    shadowOpacity: 0.08,
    shadowRadius: 4,
    elevation: 3,
  },
  resultTitle: {
    fontSize: 16,
    fontWeight: '600',
    color: '#666',
    marginBottom: 12,
  },
  resultValue: {
    fontSize: 48,
    fontWeight: 'bold',
    color: '#1976D2',
    marginBottom: 16,
  },
  categoryBadge: {
    paddingHorizontal: 20,
    paddingVertical: 8,
    borderRadius: 20,
    marginBottom: 16,
  },
  categoryText: {
    fontSize: 15,
    fontWeight: '700',
  },
  resultInfo: {
    fontSize: 14,
    color: '#666',
    textAlign: 'center',
    lineHeight: 20,
  },
});
