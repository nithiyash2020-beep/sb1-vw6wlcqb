import { useState, useEffect } from 'react';
import { View, Text, ScrollView, StyleSheet, SafeAreaView, TouchableOpacity } from 'react-native';
import { router } from 'expo-router';
import { ArrowLeft, Plus } from 'lucide-react-native';
import { useAuth } from '@/contexts/AuthContext';
import { supabase } from '@/lib/supabase';

interface WaterLog {
  id: string;
  amount_ml: number;
  log_time: string;
}

export default function WaterTrackingScreen() {
  const [logs, setLogs] = useState<WaterLog[]>([]);
  const [totalToday, setTotalToday] = useState(0);
  const dailyGoal = 2000;
  const { user } = useAuth();

  useEffect(() => {
    if (user) {
      loadTodayLogs();
    }
  }, [user]);

  const loadTodayLogs = async () => {
    if (!user) return;

    const today = new Date().toISOString().split('T')[0];
    const { data } = await supabase
      .from('water_logs')
      .select('*')
      .eq('user_id', user.id)
      .eq('log_date', today)
      .order('log_time', { ascending: false });

    if (data) {
      setLogs(data);
      const total = data.reduce((sum, log) => sum + log.amount_ml, 0);
      setTotalToday(total);
    }
  };

  const addWater = async (amount: number) => {
    if (!user) return;

    const { error } = await supabase.from('water_logs').insert({
      user_id: user.id,
      amount_ml: amount,
      log_date: new Date().toISOString().split('T')[0],
      log_time: new Date().toISOString(),
    });

    if (!error) {
      loadTodayLogs();
    }
  };

  const percentage = Math.min((totalToday / dailyGoal) * 100, 100);

  return (
    <SafeAreaView style={styles.container}>
      <View style={styles.header}>
        <TouchableOpacity onPress={() => router.back()}>
          <ArrowLeft size={24} color="#1976D2" />
        </TouchableOpacity>
        <Text style={styles.headerTitle}>Water Tracking</Text>
        <View style={{ width: 24 }} />
      </View>

      <ScrollView style={styles.content} showsVerticalScrollIndicator={false}>
        <View style={styles.glassContainer}>
          <View style={styles.glass}>
            <View style={[styles.water, { height: `${percentage}%` }]} />
          </View>
          <Text style={styles.goalText}>
            {totalToday} / {dailyGoal} ml
          </Text>
        </View>

        <TouchableOpacity style={styles.quickAddButton} onPress={() => addWater(250)}>
          <Plus size={24} color="#fff" />
          <Text style={styles.quickAddText}>Add 250 ml</Text>
        </TouchableOpacity>

        <View style={styles.customAmounts}>
          <TouchableOpacity style={styles.amountButton} onPress={() => addWater(100)}>
            <Text style={styles.amountText}>100 ml</Text>
          </TouchableOpacity>
          <TouchableOpacity style={styles.amountButton} onPress={() => addWater(250)}>
            <Text style={styles.amountText}>250 ml</Text>
          </TouchableOpacity>
          <TouchableOpacity style={styles.amountButton} onPress={() => addWater(500)}>
            <Text style={styles.amountText}>500 ml</Text>
          </TouchableOpacity>
        </View>

        {logs.length > 0 && (
          <>
            <Text style={styles.sectionTitle}>Today's Log</Text>
            {logs.map((log) => (
              <View key={log.id} style={styles.logCard}>
                <View style={styles.logInfo}>
                  <Text style={styles.logAmount}>{log.amount_ml} ml</Text>
                  <Text style={styles.logTime}>
                    {new Date(log.log_time).toLocaleTimeString('en-US', {
                      hour: 'numeric',
                      minute: '2-digit',
                      hour12: true,
                    })}
                  </Text>
                </View>
              </View>
            ))}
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
  glassContainer: {
    alignItems: 'center',
    marginVertical: 32,
  },
  glass: {
    width: 120,
    height: 200,
    borderWidth: 3,
    borderColor: '#4a90e2',
    borderRadius: 12,
    borderTopLeftRadius: 8,
    borderTopRightRadius: 8,
    overflow: 'hidden',
    justifyContent: 'flex-end',
    marginBottom: 16,
  },
  water: {
    backgroundColor: '#4a90e2',
    width: '100%',
  },
  goalText: {
    fontSize: 20,
    fontWeight: 'bold',
    color: '#333',
  },
  quickAddButton: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'center',
    backgroundColor: '#4a90e2',
    borderRadius: 12,
    padding: 16,
    marginBottom: 16,
    gap: 8,
  },
  quickAddText: {
    fontSize: 16,
    fontWeight: '600',
    color: '#fff',
  },
  customAmounts: {
    flexDirection: 'row',
    gap: 12,
    marginBottom: 32,
  },
  amountButton: {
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
  amountText: {
    fontSize: 14,
    fontWeight: '600',
    color: '#333',
  },
  sectionTitle: {
    fontSize: 18,
    fontWeight: '600',
    color: '#333',
    marginBottom: 16,
  },
  logCard: {
    backgroundColor: '#fff',
    borderRadius: 12,
    padding: 16,
    marginBottom: 12,
    shadowColor: '#000',
    shadowOffset: { width: 0, height: 2 },
    shadowOpacity: 0.08,
    shadowRadius: 4,
    elevation: 3,
  },
  logInfo: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
  },
  logAmount: {
    fontSize: 16,
    fontWeight: '600',
    color: '#4a90e2',
  },
  logTime: {
    fontSize: 14,
    color: '#666',
  },
});
