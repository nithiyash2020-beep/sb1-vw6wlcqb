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
import { ArrowLeft, Dumbbell } from 'lucide-react-native';

export default function OneRMCalculatorScreen() {
  const [weight, setWeight] = useState('');
  const [reps, setReps] = useState('');
  const [result, setResult] = useState<any>(null);

  const calculate1RM = () => {
    if (!weight || !reps) {
      Alert.alert('Missing Information', 'Please enter weight and reps');
      return;
    }

    const w = parseFloat(weight);
    const r = parseInt(reps);

    if (r < 1 || r > 12) {
      Alert.alert('Invalid Reps', 'Please enter reps between 1 and 12');
      return;
    }

    const oneRM = r === 1 ? w : w * (1 + r / 30);

    const percentages = [
      { percent: 100, label: '1 Rep Max' },
      { percent: 95, label: '95%' },
      { percent: 90, label: '90%' },
      { percent: 85, label: '85%' },
      { percent: 80, label: '80%' },
      { percent: 75, label: '75%' },
      { percent: 70, label: '70%' },
      { percent: 65, label: '65%' },
      { percent: 60, label: '60%' },
    ];

    const calculations = percentages.map((p) => ({
      percent: p.percent,
      label: p.label,
      weight: Math.round(oneRM * (p.percent / 100)),
    }));

    setResult({
      oneRM: Math.round(oneRM),
      calculations,
    });
  };

  return (
    <SafeAreaView style={styles.container}>
      <View style={styles.header}>
        <TouchableOpacity onPress={() => router.back()}>
          <ArrowLeft size={24} color="#1976D2" />
        </TouchableOpacity>
        <Text style={styles.headerTitle}>1RM Calculator</Text>
        <View style={{ width: 24 }} />
      </View>

      <ScrollView style={styles.content} showsVerticalScrollIndicator={false}>
        <View style={styles.infoCard}>
          <Dumbbell size={20} color="#1976D2" />
          <Text style={styles.infoText}>
            Calculate your one-rep max (1RM) - the maximum weight you can lift for one repetition
          </Text>
        </View>

        <View style={styles.card}>
          <Text style={styles.label}>Weight Lifted (kg)</Text>
          <TextInput
            style={styles.input}
            value={weight}
            onChangeText={setWeight}
            keyboardType="numeric"
            placeholder="Enter weight"
            placeholderTextColor="#999"
          />

          <Text style={styles.label}>Repetitions Performed</Text>
          <TextInput
            style={styles.input}
            value={reps}
            onChangeText={setReps}
            keyboardType="numeric"
            placeholder="Enter reps (1-12)"
            placeholderTextColor="#999"
          />

          <TouchableOpacity style={styles.calculateButton} onPress={calculate1RM}>
            <Text style={styles.calculateButtonText}>Calculate 1RM</Text>
          </TouchableOpacity>
        </View>

        {result && (
          <>
            <View style={styles.resultCard}>
              <Text style={styles.resultTitle}>Your 1 Rep Max</Text>
              <Text style={styles.resultValue}>{result.oneRM} kg</Text>
              <Text style={styles.resultSubtitle}>
                Based on {reps} reps at {weight} kg
              </Text>
            </View>

            <View style={styles.tableCard}>
              <Text style={styles.tableTitle}>Training Percentages</Text>
              <Text style={styles.tableSubtitle}>
                Use these percentages for your training program
              </Text>

              {result.calculations.map((item: any, index: number) => (
                <View
                  key={index}
                  style={[
                    styles.tableRow,
                    index === 0 && styles.tableRowFirst,
                    index === result.calculations.length - 1 && styles.tableRowLast,
                  ]}
                >
                  <View style={styles.tableRowLeft}>
                    <Text style={styles.tablePercentLabel}>{item.label}</Text>
                    {index === 0 && <Text style={styles.tableMaxBadge}>MAX</Text>}
                  </View>
                  <Text style={styles.tableWeightValue}>{item.weight} kg</Text>
                </View>
              ))}
            </View>

            <View style={styles.guideCard}>
              <Text style={styles.guideTitle}>Training Guidelines</Text>
              <View style={styles.guideItem}>
                <Text style={styles.guidePercent}>90-100%</Text>
                <Text style={styles.guideText}>Strength: 1-3 reps</Text>
              </View>
              <View style={styles.guideItem}>
                <Text style={styles.guidePercent}>75-85%</Text>
                <Text style={styles.guideText}>Power: 3-6 reps</Text>
              </View>
              <View style={styles.guideItem}>
                <Text style={styles.guidePercent}>65-75%</Text>
                <Text style={styles.guideText}>Hypertrophy: 6-12 reps</Text>
              </View>
              <View style={styles.guideItem}>
                <Text style={styles.guidePercent}>60-70%</Text>
                <Text style={styles.guideText}>Endurance: 12+ reps</Text>
              </View>
            </View>
          </>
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
    backgroundColor: '#1976D2',
    margin: 16,
    marginTop: 0,
    padding: 24,
    borderRadius: 16,
    alignItems: 'center',
    shadowColor: '#000',
    shadowOffset: { width: 0, height: 4 },
    shadowOpacity: 0.15,
    shadowRadius: 8,
    elevation: 5,
  },
  resultTitle: {
    fontSize: 16,
    fontWeight: '600',
    color: '#E3F2FD',
    marginBottom: 12,
  },
  resultValue: {
    fontSize: 52,
    fontWeight: 'bold',
    color: '#fff',
    marginBottom: 8,
  },
  resultSubtitle: {
    fontSize: 14,
    color: '#E3F2FD',
  },
  tableCard: {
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
  tableTitle: {
    fontSize: 18,
    fontWeight: '700',
    color: '#1a1a1a',
    marginBottom: 4,
  },
  tableSubtitle: {
    fontSize: 13,
    color: '#666',
    marginBottom: 16,
  },
  tableRow: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
    paddingVertical: 14,
    paddingHorizontal: 16,
    backgroundColor: '#f8f9fa',
    marginBottom: 2,
  },
  tableRowFirst: {
    borderTopLeftRadius: 12,
    borderTopRightRadius: 12,
    backgroundColor: '#E3F2FD',
  },
  tableRowLast: {
    borderBottomLeftRadius: 12,
    borderBottomRightRadius: 12,
  },
  tableRowLeft: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: 8,
  },
  tablePercentLabel: {
    fontSize: 15,
    fontWeight: '600',
    color: '#1a1a1a',
  },
  tableMaxBadge: {
    fontSize: 10,
    fontWeight: '700',
    color: '#1976D2',
    backgroundColor: '#fff',
    paddingHorizontal: 8,
    paddingVertical: 2,
    borderRadius: 8,
  },
  tableWeightValue: {
    fontSize: 16,
    fontWeight: '700',
    color: '#1976D2',
  },
  guideCard: {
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
  guideTitle: {
    fontSize: 16,
    fontWeight: '700',
    color: '#1a1a1a',
    marginBottom: 16,
  },
  guideItem: {
    flexDirection: 'row',
    alignItems: 'center',
    paddingVertical: 12,
    borderBottomWidth: 1,
    borderBottomColor: '#f0f0f0',
  },
  guidePercent: {
    fontSize: 14,
    fontWeight: '700',
    color: '#1976D2',
    width: 80,
  },
  guideText: {
    flex: 1,
    fontSize: 14,
    color: '#666',
  },
});
