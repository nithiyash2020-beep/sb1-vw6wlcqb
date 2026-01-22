import { useState } from 'react';
import { View, Text, ScrollView, StyleSheet, SafeAreaView, TouchableOpacity, TextInput, Alert } from 'react-native';
import { router } from 'expo-router';
import { ArrowLeft, Users } from 'lucide-react-native';
import { useAuth } from '@/contexts/AuthContext';
import { supabase } from '@/lib/supabase';

export default function CreateGroupScreen() {
  const { user } = useAuth();
  const [groupName, setGroupName] = useState('');
  const [groupType, setGroupType] = useState('custom');
  const [loading, setLoading] = useState(false);

  const createGroup = async () => {
    if (!groupName.trim() || !user) {
      Alert.alert('Error', 'Please enter a group name');
      return;
    }

    setLoading(true);

    const { data: chatRoom, error: roomError } = await supabase
      .from('chat_rooms')
      .insert({
        name: groupName,
        type: groupType,
        created_by: user.id,
      })
      .select()
      .single();

    if (roomError || !chatRoom) {
      Alert.alert('Error', 'Failed to create group');
      setLoading(false);
      return;
    }

    const { error: participantError } = await supabase
      .from('chat_participants')
      .insert({
        chat_room_id: chatRoom.id,
        user_id: user.id,
        role: 'admin',
      });

    const { error: groupError } = await supabase
      .from('groups')
      .insert({
        group_name: groupName,
        group_type: groupType,
        created_by: user.id,
      });

    setLoading(false);

    if (participantError || groupError) {
      Alert.alert('Error', 'Failed to complete group setup');
    } else {
      Alert.alert('Success', 'Group created successfully!');
      router.back();
    }
  };

  return (
    <SafeAreaView style={styles.container}>
      <View style={styles.header}>
        <TouchableOpacity onPress={() => router.back()}>
          <ArrowLeft size={24} color="#1a1a1a" />
        </TouchableOpacity>
        <Text style={styles.headerTitle}>Create Group</Text>
        <View style={{ width: 24 }} />
      </View>

      <ScrollView style={styles.content} showsVerticalScrollIndicator={false}>
        <View style={styles.iconContainer}>
          <View style={styles.groupIconLarge}>
            <Users size={48} color="#2196F3" />
          </View>
        </View>

        <View style={styles.form}>
          <View style={styles.inputGroup}>
            <Text style={styles.label}>Group Name</Text>
            <TextInput
              style={styles.input}
              placeholder="Enter group name"
              placeholderTextColor="#999"
              value={groupName}
              onChangeText={setGroupName}
            />
          </View>

          <View style={styles.inputGroup}>
            <Text style={styles.label}>Group Type</Text>
            <View style={styles.typeGrid}>
              {[
                { value: 'family', label: 'Family', color: '#FF9800' },
                { value: 'kids', label: 'Kids', color: '#4CAF50' },
                { value: 'adults', label: 'Adults', color: '#2196F3' },
                { value: 'friends', label: 'Friends', color: '#9C27B0' },
                { value: 'custom', label: 'Custom', color: '#607D8B' },
              ].map((type) => (
                <TouchableOpacity
                  key={type.value}
                  style={[
                    styles.typeCard,
                    groupType === type.value && {
                      backgroundColor: type.color,
                      borderColor: type.color,
                    },
                  ]}
                  onPress={() => setGroupType(type.value)}
                >
                  <Users
                    size={24}
                    color={groupType === type.value ? '#fff' : type.color}
                  />
                  <Text
                    style={[
                      styles.typeLabel,
                      groupType === type.value && styles.typeLabelActive,
                    ]}
                  >
                    {type.label}
                  </Text>
                </TouchableOpacity>
              ))}
            </View>
          </View>

          <TouchableOpacity
            style={[styles.createButton, loading && styles.createButtonDisabled]}
            onPress={createGroup}
            disabled={loading}
          >
            <Text style={styles.createButtonText}>
              {loading ? 'Creating...' : 'Create Group'}
            </Text>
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
  iconContainer: {
    alignItems: 'center',
    paddingVertical: 32,
  },
  groupIconLarge: {
    width: 100,
    height: 100,
    borderRadius: 50,
    backgroundColor: '#E3F2FD',
    justifyContent: 'center',
    alignItems: 'center',
  },
  form: {
    padding: 16,
  },
  inputGroup: {
    marginBottom: 24,
  },
  label: {
    fontSize: 14,
    fontWeight: '600',
    color: '#1a1a1a',
    marginBottom: 8,
  },
  input: {
    backgroundColor: '#f5f5f5',
    borderRadius: 12,
    padding: 14,
    fontSize: 15,
    color: '#1a1a1a',
    borderWidth: 1,
    borderColor: '#e0e0e0',
  },
  typeGrid: {
    flexDirection: 'row',
    flexWrap: 'wrap',
    gap: 12,
  },
  typeCard: {
    flex: 1,
    minWidth: '45%',
    backgroundColor: '#f5f5f5',
    borderRadius: 12,
    padding: 20,
    alignItems: 'center',
    gap: 8,
    borderWidth: 2,
    borderColor: '#e0e0e0',
  },
  typeLabel: {
    fontSize: 14,
    fontWeight: '600',
    color: '#666',
  },
  typeLabelActive: {
    color: '#fff',
  },
  createButton: {
    backgroundColor: '#2196F3',
    borderRadius: 12,
    padding: 16,
    alignItems: 'center',
    marginTop: 16,
    shadowColor: '#2196F3',
    shadowOffset: { width: 0, height: 4 },
    shadowOpacity: 0.3,
    shadowRadius: 8,
    elevation: 4,
  },
  createButtonDisabled: {
    opacity: 0.6,
  },
  createButtonText: {
    fontSize: 16,
    fontWeight: '700',
    color: '#fff',
  },
});
