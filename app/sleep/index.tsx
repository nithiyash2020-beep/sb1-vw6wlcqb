import { useState } from 'react';
import { View, Text, ScrollView, StyleSheet, SafeAreaView, TouchableOpacity, Platform } from 'react-native';
import { router } from 'expo-router';
import { ArrowLeft } from 'lucide-react-native';
import { useAuth } from '@/contexts/AuthContext';
import { supabase } from '@/lib/supabase';

export default function SleepTrackingScreen() {
  const [bedtime, setBedtime] = useState('22:00');
  const [wakeTime, setWakeTime] = useState('06:00');
  const [quality, setQuality] = useState<'good' | 'ok' | 'bad'>('ok');
  const [awakening, setAwakening] = useState('0');
  const [loading, setLoading] = useState(false);
  const { user } = useAuth();

  const qualities = [
    { value: 'good', label: 'Good', color: '#1e88e5' },
    { value: 'ok', label: 'OK', color: '#f39c12' },
    { value: 'bad', label: 'Bad', color: '#e74c3c' },
  ];

  const handleSave = async () => {
    if (!user) return;

    setLoading(true);
    const today = new Date().toISOString().split('T')[0];
    const bedtimeDate = new Date(`${today}T${bedtime}:00`);
    const wakeTimeDate = new Date(`${today}T${wakeTime}:00`);

    if (wakeTimeDate < bedtimeDate) {
      wakeTimeDate.setDate(wakeTimeDate.getDate() + 1);
    }

    const { error } = await supabase.from('sleep_logs').insert({
      user_id: user.id,
      sleep_date: today,
      bedtime: bedtimeDate.toISOString(),
      wake_time: wakeTimeDate.toISOString(),
      quality,
      awakening_count: parseInt(awakening) || 0,
    });

    setLoading(false);
    if (!error) {
      router.back();
    }
  };

  return (
    <SafeAreaView style={styles.container}>
      <View style={styles.header}>
        <TouchableOpacity onPress={() => router.back()}>
          <ArrowLeft size={24} color="#1976D2" />
        </TouchableOpacity>
        <Text style={styles.headerTitle}>Sleep Tracking</Text>
        <View style={{ width: 24 }} />
      </View>

      <ScrollView style={styles.content} showsVerticalScrollIndicator={false}>
        <View style={styles.section}>
          <Text style={styles.label}>Bedtime</Text>
          <TouchableOpacity style={styles.timeButton}>
            <Text style={styles.timeText}>{bedtime}</Text>
          </TouchableOpacity>
        </View>

        <View style={styles.section}>
          <Text style={styles.label}>Wake up time</Text>
          <TouchableOpacity style={styles.timeButton}>
            <Text style={styles.timeText}>{wakeTime}</Text>
          </TouchableOpacity>
        </View>

        <View style={styles.section}>
          <Text style={styles.label}>Number of awakenings</Text>
          <TouchableOpacity style={styles.timeButton}>
            <Text style={styles.timeText}>{awakening}</Text>
          </TouchableOpacity>
        </View>

        <View style={styles.section}>
          <Text style={styles.label}>Sleep quality</Text>
          <View style={styles.qualityContainer}>
            {qualities.map((q) => (
              <TouchableOpacity
                key={q.value}
                style={[
                  styles.qualityButton,
                  quality === q.value && { backgroundColor: q.color },
                ]}
                onPress={() => setQuality(q.value as any)}
              >
                <Text
                  style={[
                    styles.qualityText,
                    quality === q.value && styles.qualityTextActive,
                  ]}
                >
                  {q.label}
                </Text>
              </TouchableOpacity>
            ))}
          </View>
        </View>

        <TouchableOpacity
          style={styles.saveButton}
          onPress={handleSave}
          disabled={loading}
        >
          <Text style={styles.saveButtonText}>
            {loading ? 'Saving...' : 'Save Sleep Log'}
          </Text>
        </TouchableOpacity>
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
    borderBottomWidth: 1,
    borderBottomColor: '#e0e0e0',
  },
  headerTitle: {
    fontSize: 18,
    fontWeight: '600',
    color: '#333',
  },
  content: {
    flex: 1,
    padding: 16,
  },
  section: {
    marginBottom: 24,
  },
  label: {
    fontSize: 16,
    fontWeight: '600',
    color: '#333',
    marginBottom: 12,
  },
  timeButton: {
    backgroundColor: '#fff',
    borderRadius: 12,
    padding: 16,
    alignItems: 'center',
    shadowColor: '#000',
    shadowOffset: { width: 0, height: 2 },
    shadowOpacity: 0.08,
    shadowRadius: 4,
    elevation: 3,
  },
  timeText: {
    fontSize: 18,
    fontWeight: '600',
    color: '#333',
  },
  qualityContainer: {
    flexDirection: 'row',
    gap: 12,
  },
  qualityButton: {
    flex: 1,
    backgroundColor: '#fff',
    borderRadius: 12,
    padding: 16,
    alignItems: 'center',
    shadowColor: '#000',
    shadowOffset: { width: 0, height: 2 },
    shadowOpacity: 0.08,
    shadowRadius: 4,
    elevation: 3,
  },
  qualityText: {
    fontSize: 14,
    fontWeight: '600',
    color: '#666',
  },
  qualityTextActive: {
    color: '#fff',
  },
  saveButton: {
    backgroundColor: '#6b5b9d',
    borderRadius: 12,
    padding: 16,
    alignItems: 'center',
    marginTop: 16,
  },
  saveButtonText: {
    color: '#fff',
    fontSize: 16,
    fontWeight: '600',
  },
});
