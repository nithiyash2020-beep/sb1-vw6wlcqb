import { useState } from 'react';
import { View, Text, ScrollView, StyleSheet, SafeAreaView, TouchableOpacity, Alert } from 'react-native';
import { router } from 'expo-router';
import { ArrowLeft, CreditCard } from 'lucide-react-native';
import { useAuth } from '@/contexts/AuthContext';
import { supabase } from '@/lib/supabase';

const timeSlots = [
  { time: '9.00 to 9.15 am', value: '9:00-9:15' },
  { time: '9.15 to 9.30 am', value: '9:15-9:30' },
  { time: '9.30 to 9.45 am', value: '9:30-9:45' },
  { time: '9.45 to 10.00 am', value: '9:45-10:00' },
  { time: '10.00 to 10.15 am', value: '10:00-10:15' },
  { time: '10.15 to 10.30 am', value: '10:15-10:30' },
];

export default function DoctorConsultationScreen() {
  const [consultationType, setConsultationType] = useState<'book_appointment' | 'quick_care'>('book_appointment');
  const [selectedSlot, setSelectedSlot] = useState('');
  const [showPayment, setShowPayment] = useState(false);
  const [loading, setLoading] = useState(false);
  const { user } = useAuth();

  const handleConfirmSlot = () => {
    if (!selectedSlot) {
      Alert.alert('Error', 'Please select a time slot');
      return;
    }
    setShowPayment(true);
  };

  const handlePayment = async () => {
    if (!selectedSlot || !user) return;

    setLoading(true);
    const tomorrow = new Date();
    tomorrow.setDate(tomorrow.getDate() + 1);

    const { error } = await supabase.from('doctor_appointments').insert({
      user_id: user.id,
      appointment_type: consultationType,
      appointment_date: tomorrow.toISOString().split('T')[0],
      time_slot: selectedSlot,
      status: 'scheduled',
      payment_method: 'upi',
      payment_status: 'completed',
    });

    setLoading(false);
    if (!error) {
      Alert.alert('Success', 'Appointment booked successfully!');
      router.back();
    } else {
      Alert.alert('Error', 'Failed to book appointment');
    }
  };

  return (
    <SafeAreaView style={styles.container}>
      <View style={styles.header}>
        <TouchableOpacity onPress={() => router.back()}>
          <ArrowLeft size={24} color="#2196F3" />
        </TouchableOpacity>
        <Text style={styles.headerTitle}>Doctor Consultation</Text>
        <View style={{ width: 24 }} />
      </View>

      <ScrollView style={styles.content} showsVerticalScrollIndicator={false}>
        <View style={styles.card}>
          <Text style={styles.cardTitle}>Consultation Type</Text>
          <View style={styles.typeContainer}>
            <TouchableOpacity
              style={[
                styles.typeButton,
                consultationType === 'book_appointment' && styles.typeButtonActive,
              ]}
              onPress={() => setConsultationType('book_appointment')}
            >
              <Text
                style={[
                  styles.typeText,
                  consultationType === 'book_appointment' && styles.typeTextActive,
                ]}
              >
                book an{'\n'}appointment
              </Text>
            </TouchableOpacity>
            <TouchableOpacity
              style={[
                styles.typeButton,
                consultationType === 'quick_care' && styles.typeButtonActive,
              ]}
              onPress={() => setConsultationType('quick_care')}
            >
              <Text
                style={[
                  styles.typeText,
                  consultationType === 'quick_care' && styles.typeTextActive,
                ]}
              >
                quick care
              </Text>
            </TouchableOpacity>
          </View>

          <Text style={styles.slotsTitle}>Select Time Slot</Text>
          <View style={styles.slotsGrid}>
            {timeSlots.map((slot) => (
              <TouchableOpacity
                key={slot.value}
                style={[
                  styles.slotButton,
                  selectedSlot === slot.value && styles.slotButtonActive,
                ]}
                onPress={() => setSelectedSlot(slot.value)}
              >
                <Text
                  style={[
                    styles.slotText,
                    selectedSlot === slot.value && styles.slotTextActive,
                  ]}
                >
                  {slot.time}
                </Text>
              </TouchableOpacity>
            ))}
          </View>

          {!showPayment ? (
            <TouchableOpacity
              style={[styles.confirmButton, !selectedSlot && styles.confirmButtonDisabled]}
              onPress={handleConfirmSlot}
              disabled={!selectedSlot}
            >
              <Text style={styles.confirmButtonText}>Confirm Slot</Text>
            </TouchableOpacity>
          ) : (
            <TouchableOpacity
              style={styles.paymentButton}
              onPress={handlePayment}
              disabled={loading}
            >
              <CreditCard size={20} color="#fff" />
              <Text style={styles.paymentButtonText}>
                {loading ? 'Processing...' : 'Proceed to Payment'}
              </Text>
            </TouchableOpacity>
          )}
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
    borderBottomWidth: 2,
    borderBottomColor: '#2196F3',
  },
  headerTitle: {
    fontSize: 18,
    fontWeight: '700',
    color: '#2196F3',
  },
  content: {
    flex: 1,
    padding: 16,
  },
  card: {
    backgroundColor: '#fff',
    borderRadius: 16,
    padding: 20,
    borderWidth: 2,
    borderColor: '#2196F3',
    shadowColor: '#2196F3',
    shadowOffset: { width: 0, height: 3 },
    shadowOpacity: 0.15,
    shadowRadius: 8,
    elevation: 4,
  },
  cardTitle: {
    fontSize: 16,
    fontWeight: '700',
    color: '#1a1a1a',
    marginBottom: 16,
  },
  typeContainer: {
    flexDirection: 'row',
    gap: 16,
    marginBottom: 32,
  },
  typeButton: {
    flex: 1,
    backgroundColor: '#f5f5f5',
    borderRadius: 16,
    paddingVertical: 32,
    paddingHorizontal: 16,
    alignItems: 'center',
    justifyContent: 'center',
    borderWidth: 2,
    borderColor: '#f5f5f5',
  },
  typeButtonActive: {
    backgroundColor: '#fff',
    borderColor: '#2196F3',
  },
  typeText: {
    fontSize: 14,
    fontWeight: '500',
    color: '#666',
    textAlign: 'center',
    lineHeight: 20,
  },
  typeTextActive: {
    color: '#1a1a1a',
    fontWeight: '600',
  },
  slotsTitle: {
    fontSize: 14,
    fontWeight: '600',
    color: '#1a1a1a',
    marginBottom: 12,
  },
  slotsGrid: {
    gap: 12,
    marginBottom: 24,
  },
  slotButton: {
    backgroundColor: '#f5f5f5',
    borderRadius: 12,
    padding: 16,
    alignItems: 'center',
    borderWidth: 2,
    borderColor: '#f5f5f5',
  },
  slotButtonActive: {
    backgroundColor: '#fff',
    borderColor: '#2196F3',
  },
  slotText: {
    fontSize: 13,
    fontWeight: '500',
    color: '#666',
  },
  slotTextActive: {
    color: '#1a1a1a',
    fontWeight: '600',
  },
  confirmButton: {
    backgroundColor: '#2196F3',
    borderRadius: 12,
    padding: 16,
    alignItems: 'center',
    shadowColor: '#2196F3',
    shadowOffset: { width: 0, height: 4 },
    shadowOpacity: 0.3,
    shadowRadius: 8,
    elevation: 4,
  },
  confirmButtonDisabled: {
    backgroundColor: '#e0e0e0',
    shadowOpacity: 0,
  },
  confirmButtonText: {
    color: '#fff',
    fontSize: 16,
    fontWeight: '700',
  },
  paymentButton: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'center',
    gap: 8,
    backgroundColor: '#4CAF50',
    borderRadius: 12,
    padding: 16,
    shadowColor: '#4CAF50',
    shadowOffset: { width: 0, height: 4 },
    shadowOpacity: 0.3,
    shadowRadius: 8,
    elevation: 4,
  },
  paymentButtonText: {
    color: '#fff',
    fontSize: 16,
    fontWeight: '700',
  },
});
