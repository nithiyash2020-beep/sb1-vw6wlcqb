import { useState, useEffect } from 'react';
import { View, Text, ScrollView, StyleSheet, SafeAreaView, TouchableOpacity, TextInput, Alert } from 'react-native';
import { router, useLocalSearchParams } from 'expo-router';
import { ArrowLeft, Plus, Trophy, Target, Users, Activity } from 'lucide-react-native';
import { useAuth } from '@/contexts/AuthContext';
import { supabase } from '@/lib/supabase';

interface Challenge {
  id: string;
  challenge_name: string;
  challenge_type: string;
  target_value: number;
  end_date: string;
  participants: number;
}

export default function ChallengesScreen() {
  const { type } = useLocalSearchParams<{ type: string }>();
  const { user } = useAuth();
  const [challenges, setChallenges] = useState<Challenge[]>([]);
  const [showCreateForm, setShowCreateForm] = useState(false);
  const [newChallenge, setNewChallenge] = useState({
    name: '',
    type: 'meal',
    target: '',
  });

  useEffect(() => {
    loadChallenges();
  }, []);

  const loadChallenges = async () => {
    const { data } = await supabase
      .from('challenges')
      .select('*')
      .order('created_at', { ascending: false });

    if (data) {
      setChallenges(data as any);
    }
  };

  const createChallenge = async () => {
    if (!user || !newChallenge.name || !newChallenge.target) {
      Alert.alert('Error', 'Please fill in all fields');
      return;
    }

    const endDate = new Date();
    endDate.setDate(endDate.getDate() + 30);

    const { error } = await supabase.from('challenges').insert({
      created_by: user.id,
      challenge_name: newChallenge.name,
      challenge_type: newChallenge.type,
      target_value: parseFloat(newChallenge.target),
      end_date: endDate.toISOString().split('T')[0],
      is_group: true,
    });

    if (error) {
      Alert.alert('Error', 'Failed to create challenge');
    } else {
      Alert.alert('Success', 'Challenge created successfully');
      setShowCreateForm(false);
      setNewChallenge({ name: '', type: 'meal', target: '' });
      loadChallenges();
    }
  };

  const joinChallenge = async (challengeId: string) => {
    if (!user) return;

    const { error } = await supabase.from('challenge_participants').insert({
      challenge_id: challengeId,
      user_id: user.id,
    });

    if (error) {
      Alert.alert('Error', 'Failed to join challenge');
    } else {
      Alert.alert('Success', 'You have joined the challenge!');
    }
  };

  const getGroupColor = () => {
    switch (type) {
      case 'adults': return '#2196F3';
      case 'kids': return '#4CAF50';
      case 'family': return '#FF9800';
      case 'friends': return '#9C27B0';
      default: return '#2196F3';
    }
  };

  return (
    <SafeAreaView style={styles.container}>
      <View style={styles.header}>
        <TouchableOpacity onPress={() => router.back()}>
          <ArrowLeft size={24} color="#1a1a1a" />
        </TouchableOpacity>
        <Text style={styles.headerTitle}>Challenges</Text>
        <TouchableOpacity onPress={() => setShowCreateForm(!showCreateForm)}>
          <Plus size={24} color={getGroupColor()} />
        </TouchableOpacity>
      </View>

      <ScrollView style={styles.content} showsVerticalScrollIndicator={false}>
        {showCreateForm && (
          <View style={styles.createForm}>
            <Text style={styles.formTitle}>Create New Challenge</Text>

            <View style={styles.inputGroup}>
              <Text style={styles.label}>Challenge Name</Text>
              <TextInput
                style={styles.input}
                placeholder="Enter challenge name"
                placeholderTextColor="#999"
                value={newChallenge.name}
                onChangeText={(text) => setNewChallenge({ ...newChallenge, name: text })}
              />
            </View>

            <View style={styles.inputGroup}>
              <Text style={styles.label}>Challenge Type</Text>
              <View style={styles.typeButtons}>
                {['meal', 'exercise', 'water', 'sleep', 'meditation'].map((t) => (
                  <TouchableOpacity
                    key={t}
                    style={[
                      styles.typeButton,
                      newChallenge.type === t && { backgroundColor: getGroupColor() },
                    ]}
                    onPress={() => setNewChallenge({ ...newChallenge, type: t })}
                  >
                    <Text
                      style={[
                        styles.typeButtonText,
                        newChallenge.type === t && styles.typeButtonTextActive,
                      ]}
                    >
                      {t.charAt(0).toUpperCase() + t.slice(1)}
                    </Text>
                  </TouchableOpacity>
                ))}
              </View>
            </View>

            <View style={styles.inputGroup}>
              <Text style={styles.label}>Target Value</Text>
              <TextInput
                style={styles.input}
                placeholder="Enter target (e.g., 10 for 10 glasses of water)"
                placeholderTextColor="#999"
                value={newChallenge.target}
                onChangeText={(text) => setNewChallenge({ ...newChallenge, target: text })}
                keyboardType="numeric"
              />
            </View>

            <View style={styles.formActions}>
              <TouchableOpacity
                style={styles.cancelButton}
                onPress={() => setShowCreateForm(false)}
              >
                <Text style={styles.cancelButtonText}>Cancel</Text>
              </TouchableOpacity>
              <TouchableOpacity
                style={[styles.createButton, { backgroundColor: getGroupColor() }]}
                onPress={createChallenge}
              >
                <Text style={styles.createButtonText}>Create</Text>
              </TouchableOpacity>
            </View>
          </View>
        )}

        <View style={styles.section}>
          <Text style={styles.sectionTitle}>Active Challenges</Text>
          {challenges.length === 0 ? (
            <View style={styles.emptyState}>
              <Trophy size={48} color="#ccc" />
              <Text style={styles.emptyText}>No challenges yet</Text>
              <Text style={styles.emptySubtext}>Create a challenge to get started!</Text>
            </View>
          ) : (
            challenges.map((challenge) => (
              <View key={challenge.id} style={styles.challengeCard}>
                <View style={styles.challengeHeader}>
                  <View style={[styles.challengeIcon, { backgroundColor: getGroupColor() + '20' }]}>
                    <Target size={24} color={getGroupColor()} />
                  </View>
                  <View style={styles.challengeInfo}>
                    <Text style={styles.challengeName}>{challenge.challenge_name}</Text>
                    <Text style={styles.challengeType}>
                      {challenge.challenge_type.charAt(0).toUpperCase() + challenge.challenge_type.slice(1)} Challenge
                    </Text>
                  </View>
                </View>

                <View style={styles.challengeStats}>
                  <View style={styles.stat}>
                    <Activity size={16} color="#666" />
                    <Text style={styles.statText}>Target: {challenge.target_value}</Text>
                  </View>
                  <View style={styles.stat}>
                    <Users size={16} color="#666" />
                    <Text style={styles.statText}>{challenge.participants || 0} joined</Text>
                  </View>
                </View>

                <View style={styles.challengeActions}>
                  <TouchableOpacity
                    style={[styles.actionButton, { borderColor: getGroupColor() }]}
                    onPress={() => router.push(`/chat/challenge-detail/${challenge.id}`)}
                  >
                    <Text style={[styles.actionButtonText, { color: getGroupColor() }]}>View Details</Text>
                  </TouchableOpacity>
                  <TouchableOpacity
                    style={[styles.joinButton, { backgroundColor: getGroupColor() }]}
                    onPress={() => joinChallenge(challenge.id)}
                  >
                    <Text style={styles.joinButtonText}>Join</Text>
                  </TouchableOpacity>
                </View>
              </View>
            ))
          )}
        </View>

        <View style={styles.section}>
          <Text style={styles.sectionTitle}>Quick Actions</Text>
          <TouchableOpacity style={styles.quickAction}>
            <Target size={20} color="#2196F3" />
            <Text style={styles.quickActionText}>Give Access to Members</Text>
          </TouchableOpacity>
          <TouchableOpacity style={styles.quickAction}>
            <Activity size={20} color="#2196F3" />
            <Text style={styles.quickActionText}>Enter Meal Progress</Text>
          </TouchableOpacity>
          <TouchableOpacity style={styles.quickAction}>
            <Users size={20} color="#2196F3" />
            <Text style={styles.quickActionText}>Set Challenge Blocks</Text>
          </TouchableOpacity>
          <TouchableOpacity style={styles.quickAction}>
            <Trophy size={20} color="#2196F3" />
            <Text style={styles.quickActionText}>Progress Share</Text>
          </TouchableOpacity>
        </View>
      </ScrollView>
    </SafeAreaView>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: '#fff',
  },
  header: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'space-between',
    paddingHorizontal: 16,
    paddingVertical: 12,
    borderBottomWidth: 1,
    borderBottomColor: '#f0f0f0',
  },
  headerTitle: {
    fontSize: 18,
    fontWeight: 'bold',
    color: '#1a1a1a',
  },
  content: {
    flex: 1,
  },
  createForm: {
    backgroundColor: '#f5f5f5',
    padding: 16,
    margin: 16,
    borderRadius: 12,
  },
  formTitle: {
    fontSize: 18,
    fontWeight: 'bold',
    color: '#1a1a1a',
    marginBottom: 16,
  },
  inputGroup: {
    marginBottom: 16,
  },
  label: {
    fontSize: 14,
    fontWeight: '600',
    color: '#1a1a1a',
    marginBottom: 8,
  },
  input: {
    backgroundColor: '#fff',
    borderRadius: 12,
    padding: 14,
    fontSize: 15,
    color: '#1a1a1a',
    borderWidth: 1,
    borderColor: '#e0e0e0',
  },
  typeButtons: {
    flexDirection: 'row',
    flexWrap: 'wrap',
    gap: 8,
  },
  typeButton: {
    backgroundColor: '#fff',
    borderRadius: 20,
    paddingHorizontal: 16,
    paddingVertical: 8,
    borderWidth: 1,
    borderColor: '#e0e0e0',
  },
  typeButtonText: {
    fontSize: 14,
    color: '#666',
    fontWeight: '500',
  },
  typeButtonTextActive: {
    color: '#fff',
  },
  formActions: {
    flexDirection: 'row',
    gap: 12,
    marginTop: 8,
  },
  cancelButton: {
    flex: 1,
    padding: 14,
    borderRadius: 12,
    backgroundColor: '#fff',
    borderWidth: 1,
    borderColor: '#e0e0e0',
    alignItems: 'center',
  },
  cancelButtonText: {
    fontSize: 15,
    fontWeight: '600',
    color: '#666',
  },
  createButton: {
    flex: 1,
    padding: 14,
    borderRadius: 12,
    alignItems: 'center',
  },
  createButtonText: {
    fontSize: 15,
    fontWeight: '600',
    color: '#fff',
  },
  section: {
    padding: 16,
  },
  sectionTitle: {
    fontSize: 16,
    fontWeight: 'bold',
    color: '#1a1a1a',
    marginBottom: 12,
  },
  emptyState: {
    alignItems: 'center',
    paddingVertical: 48,
  },
  emptyText: {
    fontSize: 16,
    fontWeight: '600',
    color: '#999',
    marginTop: 16,
  },
  emptySubtext: {
    fontSize: 14,
    color: '#999',
    marginTop: 4,
  },
  challengeCard: {
    backgroundColor: '#f5f5f5',
    borderRadius: 12,
    padding: 16,
    marginBottom: 12,
  },
  challengeHeader: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: 12,
    marginBottom: 12,
  },
  challengeIcon: {
    width: 48,
    height: 48,
    borderRadius: 24,
    justifyContent: 'center',
    alignItems: 'center',
  },
  challengeInfo: {
    flex: 1,
  },
  challengeName: {
    fontSize: 16,
    fontWeight: '600',
    color: '#1a1a1a',
    marginBottom: 4,
  },
  challengeType: {
    fontSize: 14,
    color: '#666',
  },
  challengeStats: {
    flexDirection: 'row',
    gap: 16,
    marginBottom: 12,
  },
  stat: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: 6,
  },
  statText: {
    fontSize: 13,
    color: '#666',
  },
  challengeActions: {
    flexDirection: 'row',
    gap: 8,
  },
  actionButton: {
    flex: 1,
    padding: 10,
    borderRadius: 8,
    alignItems: 'center',
    borderWidth: 1,
  },
  actionButtonText: {
    fontSize: 14,
    fontWeight: '600',
  },
  joinButton: {
    flex: 1,
    padding: 10,
    borderRadius: 8,
    alignItems: 'center',
  },
  joinButtonText: {
    fontSize: 14,
    fontWeight: '600',
    color: '#fff',
  },
  quickAction: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: 12,
    padding: 16,
    backgroundColor: '#f5f5f5',
    borderRadius: 12,
    marginBottom: 8,
  },
  quickActionText: {
    fontSize: 15,
    fontWeight: '500',
    color: '#1a1a1a',
  },
});
