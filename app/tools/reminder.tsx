import { useState } from 'react';
import {
  View,
  Text,
  ScrollView,
  StyleSheet,
  SafeAreaView,
  TouchableOpacity,
  Switch,
  Alert,
} from 'react-native';
import { router } from 'expo-router';
import { ArrowLeft, Bell, Droplets, Apple, Dumbbell, Moon } from 'lucide-react-native';

interface Reminder {
  id: string;
  title: string;
  description: string;
  icon: any;
  color: string;
  enabled: boolean;
  time: string;
}

export default function ReminderScreen() {
  const [reminders, setReminders] = useState<Reminder[]>([
    {
      id: '1',
      title: 'Water Intake',
      description: 'Stay hydrated throughout the day',
      icon: Droplets,
      color: '#2196F3',
      enabled: true,
      time: 'Every 2 hours',
    },
    {
      id: '2',
      title: 'Meal Time',
      description: 'Log your meals and track nutrition',
      icon: Apple,
      color: '#4CAF50',
      enabled: true,
      time: '8:00 AM, 1:00 PM, 7:00 PM',
    },
    {
      id: '3',
      title: 'Workout',
      description: 'Time for your daily exercise',
      icon: Dumbbell,
      color: '#FF9800',
      enabled: false,
      time: '6:00 AM',
    },
    {
      id: '4',
      title: 'Sleep',
      description: 'Get ready for bed',
      icon: Moon,
      color: '#9C27B0',
      enabled: true,
      time: '10:00 PM',
    },
  ]);

  const toggleReminder = (id: string) => {
    setReminders((prev) =>
      prev.map((reminder) =>
        reminder.id === id ? { ...reminder, enabled: !reminder.enabled } : reminder
      )
    );
    Alert.alert('Reminder Updated', 'Your reminder has been updated successfully');
  };

  return (
    <SafeAreaView style={styles.container}>
      <View style={styles.header}>
        <TouchableOpacity onPress={() => router.back()}>
          <ArrowLeft size={24} color="#1976D2" />
        </TouchableOpacity>
        <Text style={styles.headerTitle}>Reminders</Text>
        <View style={{ width: 24 }} />
      </View>

      <ScrollView style={styles.content} showsVerticalScrollIndicator={false}>
        <View style={styles.infoCard}>
          <Bell size={20} color="#1976D2" />
          <Text style={styles.infoText}>
            Set up reminders to help you stay on track with your health goals
          </Text>
        </View>

        <View style={styles.remindersList}>
          {reminders.map((reminder) => (
            <View key={reminder.id} style={styles.reminderCard}>
              <View
                style={[
                  styles.reminderIconContainer,
                  { backgroundColor: reminder.color + '20' },
                ]}
              >
                <reminder.icon size={28} color={reminder.color} />
              </View>

              <View style={styles.reminderInfo}>
                <Text style={styles.reminderTitle}>{reminder.title}</Text>
                <Text style={styles.reminderDescription}>{reminder.description}</Text>
                <Text style={styles.reminderTime}>{reminder.time}</Text>
              </View>

              <Switch
                value={reminder.enabled}
                onValueChange={() => toggleReminder(reminder.id)}
                trackColor={{ false: '#e0e0e0', true: reminder.color + '60' }}
                thumbColor={reminder.enabled ? reminder.color : '#f4f3f4'}
              />
            </View>
          ))}
        </View>

        <TouchableOpacity style={styles.addButton}>
          <Bell size={20} color="#1976D2" />
          <Text style={styles.addButtonText}>Add Custom Reminder</Text>
        </TouchableOpacity>

        <View style={styles.tipsCard}>
          <Text style={styles.tipsTitle}>Reminder Tips</Text>
          <View style={styles.tipItem}>
            <Text style={styles.tipBullet}>•</Text>
            <Text style={styles.tipText}>Enable notifications in your device settings</Text>
          </View>
          <View style={styles.tipItem}>
            <Text style={styles.tipBullet}>•</Text>
            <Text style={styles.tipText}>Set realistic times that fit your schedule</Text>
          </View>
          <View style={styles.tipItem}>
            <Text style={styles.tipBullet}>•</Text>
            <Text style={styles.tipText}>Start with a few key reminders and add more gradually</Text>
          </View>
          <View style={styles.tipItem}>
            <Text style={styles.tipBullet}>•</Text>
            <Text style={styles.tipText}>
              Adjust reminder times based on your daily routine
            </Text>
          </View>
        </View>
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
  remindersList: {
    padding: 16,
    paddingTop: 8,
    gap: 12,
  },
  reminderCard: {
    flexDirection: 'row',
    alignItems: 'center',
    backgroundColor: '#fff',
    padding: 16,
    borderRadius: 16,
    shadowColor: '#000',
    shadowOffset: { width: 0, height: 2 },
    shadowOpacity: 0.08,
    shadowRadius: 4,
    elevation: 3,
  },
  reminderIconContainer: {
    width: 56,
    height: 56,
    borderRadius: 12,
    justifyContent: 'center',
    alignItems: 'center',
    marginRight: 12,
  },
  reminderInfo: {
    flex: 1,
    marginRight: 12,
  },
  reminderTitle: {
    fontSize: 16,
    fontWeight: '700',
    color: '#1a1a1a',
    marginBottom: 4,
  },
  reminderDescription: {
    fontSize: 13,
    color: '#666',
    marginBottom: 6,
  },
  reminderTime: {
    fontSize: 12,
    color: '#999',
    fontWeight: '500',
  },
  addButton: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'center',
    gap: 8,
    margin: 16,
    marginTop: 8,
    paddingVertical: 16,
    backgroundColor: '#fff',
    borderRadius: 12,
    borderWidth: 2,
    borderColor: '#1976D2',
    borderStyle: 'dashed',
  },
  addButtonText: {
    fontSize: 15,
    fontWeight: '700',
    color: '#1976D2',
  },
  tipsCard: {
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
  tipsTitle: {
    fontSize: 16,
    fontWeight: '700',
    color: '#1a1a1a',
    marginBottom: 16,
  },
  tipItem: {
    flexDirection: 'row',
    marginBottom: 12,
  },
  tipBullet: {
    fontSize: 16,
    color: '#1976D2',
    marginRight: 8,
    fontWeight: '700',
  },
  tipText: {
    flex: 1,
    fontSize: 14,
    color: '#666',
    lineHeight: 20,
  },
});
