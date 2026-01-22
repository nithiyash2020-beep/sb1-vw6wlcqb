import { useState } from 'react';
import { View, Text, ScrollView, StyleSheet, SafeAreaView, TouchableOpacity, Switch } from 'react-native';
import { LinearGradient } from 'expo-linear-gradient';
import Header from '@/components/Header';
import { Activity, Clock, Zap } from 'lucide-react-native';

export default function MoveMeScreen() {
  const [enabled, setEnabled] = useState(true);
  const [interval, setInterval] = useState(60);
  const [startTime, setStartTime] = useState('7:00 AM');
  const [endTime, setEndTime] = useState('6:00 PM');

  return (
    <SafeAreaView style={styles.container}>
      <LinearGradient
        colors={['#43e97b', '#38f9d7']}
        start={{ x: 0, y: 0 }}
        end={{ x: 1, y: 0 }}
        style={styles.headerGradient}
      >
        <Header title="Move Me" showSearch={false} />
        <View style={styles.heroSection}>
          <View style={styles.iconContainer}>
            <LinearGradient
              colors={['#fff', 'rgba(255, 255, 255, 0.8)']}
              style={styles.iconCircle}
            >
              <Activity size={64} color="#43e97b" strokeWidth={2.5} />
            </LinearGradient>
          </View>
          <Text style={styles.title}>Activity Reminder</Text>
          <Text style={styles.subtitle}>
            Get notifications to move and stay active throughout the day
          </Text>
        </View>
      </LinearGradient>
      <ScrollView style={styles.content} showsVerticalScrollIndicator={false}>

        <View style={styles.settingCard}>
          <View style={styles.settingRow}>
            <Text style={styles.settingLabel}>Enable Reminders</Text>
            <Switch
              value={enabled}
              onValueChange={setEnabled}
              trackColor={{ false: '#3d3d3d', true: '#1e88e5' }}
              thumbColor="#fff"
            />
          </View>
        </View>

        <View style={styles.settingCard}>
          <View style={styles.settingHeader}>
            <Clock size={20} color="#1976D2" />
            <Text style={styles.settingTitle}>Schedule</Text>
          </View>
          <View style={styles.timeRow}>
            <Text style={styles.timeLabel}>Start Time</Text>
            <TouchableOpacity style={styles.timeButton}>
              <Text style={styles.timeText}>{startTime}</Text>
            </TouchableOpacity>
          </View>
          <View style={styles.timeRow}>
            <Text style={styles.timeLabel}>End Time</Text>
            <TouchableOpacity style={styles.timeButton}>
              <Text style={styles.timeText}>{endTime}</Text>
            </TouchableOpacity>
          </View>
        </View>

        <View style={styles.settingCard}>
          <Text style={styles.settingTitle}>Reminder Interval</Text>
          <Text style={styles.intervalText}>Every {interval} minutes</Text>
          <View style={styles.intervalButtons}>
            <TouchableOpacity
              style={[styles.intervalButton, interval === 30 && styles.intervalButtonActive]}
              onPress={() => setInterval(30)}
            >
              <Text style={[styles.intervalButtonText, interval === 30 && styles.intervalButtonTextActive]}>
                30 min
              </Text>
            </TouchableOpacity>
            <TouchableOpacity
              style={[styles.intervalButton, interval === 60 && styles.intervalButtonActive]}
              onPress={() => setInterval(60)}
            >
              <Text style={[styles.intervalButtonText, interval === 60 && styles.intervalButtonTextActive]}>
                60 min
              </Text>
            </TouchableOpacity>
            <TouchableOpacity
              style={[styles.intervalButton, interval === 90 && styles.intervalButtonActive]}
              onPress={() => setInterval(90)}
            >
              <Text style={[styles.intervalButtonText, interval === 90 && styles.intervalButtonTextActive]}>
                90 min
              </Text>
            </TouchableOpacity>
          </View>
        </View>

        <View style={styles.settingCard}>
          <Text style={styles.infoText}>
            Regular movement helps improve circulation, reduce fatigue, and boost productivity.
          </Text>
        </View>
      </ScrollView>
    </SafeAreaView>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: '#f5f5f5',
  },
  headerGradient: {
    paddingBottom: 32,
  },
  heroSection: {
    alignItems: 'center',
    paddingHorizontal: 16,
    paddingBottom: 16,
  },
  iconContainer: {
    marginBottom: 16,
  },
  iconCircle: {
    width: 120,
    height: 120,
    borderRadius: 60,
    justifyContent: 'center',
    alignItems: 'center',
    shadowColor: '#000',
    shadowOffset: { width: 0, height: 4 },
    shadowOpacity: 0.2,
    shadowRadius: 12,
    elevation: 8,
  },
  title: {
    fontSize: 28,
    fontWeight: 'bold',
    color: '#fff',
    textAlign: 'center',
    marginBottom: 8,
    textShadowColor: 'rgba(0, 0, 0, 0.2)',
    textShadowOffset: { width: 0, height: 2 },
    textShadowRadius: 4,
  },
  subtitle: {
    fontSize: 15,
    color: 'rgba(255, 255, 255, 0.95)',
    textAlign: 'center',
    lineHeight: 22,
    paddingHorizontal: 20,
  },
  content: {
    flex: 1,
    padding: 16,
    marginTop: -20,
    backgroundColor: '#f5f5f5',
  },
  settingCard: {
    backgroundColor: '#fff',
    borderRadius: 16,
    padding: 20,
    marginBottom: 16,
    shadowColor: '#000',
    shadowOffset: { width: 0, height: 4 },
    shadowOpacity: 0.1,
    shadowRadius: 8,
    elevation: 5,
  },
  settingRow: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
  },
  settingLabel: {
    fontSize: 16,
    fontWeight: '600',
    color: '#333',
  },
  settingHeader: {
    flexDirection: 'row',
    alignItems: 'center',
    marginBottom: 16,
    gap: 8,
  },
  settingTitle: {
    fontSize: 16,
    fontWeight: '600',
    color: '#333',
  },
  timeRow: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
    marginBottom: 12,
  },
  timeLabel: {
    fontSize: 14,
    color: '#666',
  },
  timeButton: {
    backgroundColor: '#e8f4fd',
    borderRadius: 8,
    paddingHorizontal: 16,
    paddingVertical: 8,
    borderWidth: 1,
    borderColor: '#bbdefb',
  },
  timeText: {
    fontSize: 14,
    fontWeight: '600',
    color: '#1976D2',
  },
  intervalText: {
    fontSize: 18,
    fontWeight: '700',
    color: '#43e97b',
    textAlign: 'center',
    marginBottom: 16,
  },
  intervalButtons: {
    flexDirection: 'row',
    gap: 12,
  },
  intervalButton: {
    flex: 1,
    backgroundColor: '#f5f5f5',
    borderRadius: 8,
    padding: 12,
    alignItems: 'center',
    borderWidth: 1,
    borderColor: '#e0e0e0',
  },
  intervalButtonActive: {
    backgroundColor: '#43e97b',
    borderColor: '#43e97b',
  },
  intervalButtonText: {
    fontSize: 14,
    fontWeight: '600',
    color: '#666',
  },
  intervalButtonTextActive: {
    color: '#fff',
  },
  infoCard: {
    backgroundColor: '#fff',
    borderRadius: 12,
    padding: 16,
    borderLeftWidth: 4,
    borderLeftColor: '#1976D2',
    shadowColor: '#000',
    shadowOffset: { width: 0, height: 2 },
    shadowOpacity: 0.08,
    shadowRadius: 4,
    elevation: 3,
  },
  infoText: {
    fontSize: 14,
    color: '#666',
    lineHeight: 20,
  },
});
