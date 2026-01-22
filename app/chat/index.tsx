import { useState, useEffect } from 'react';
import { View, Text, ScrollView, StyleSheet, SafeAreaView, TouchableOpacity, TextInput } from 'react-native';
import { router } from 'expo-router';
import { MessageCircle, Users, Trophy, Search, Plus, ArrowLeft } from 'lucide-react-native';
import { useAuth } from '@/contexts/AuthContext';
import { supabase } from '@/lib/supabase';

interface ChatRoom {
  id: string;
  name: string;
  type: string;
  lastMessage?: string;
  unreadCount?: number;
}

interface LeaderboardEntry {
  name: string;
  score: number;
  rank: number;
}

export default function ChatListScreen() {
  const { user } = useAuth();
  const [activeTab, setActiveTab] = useState<'chat' | 'dashboard'>('chat');
  const [chatRooms, setChatRooms] = useState<ChatRoom[]>([]);
  const [leaderboard, setLeaderboard] = useState<LeaderboardEntry[]>([]);
  const [searchQuery, setSearchQuery] = useState('');

  useEffect(() => {
    loadChatRooms();
    loadLeaderboard();
  }, []);

  const loadChatRooms = async () => {
    if (!user) return;

    const { data: participants } = await supabase
      .from('chat_participants')
      .select('chat_room_id, chat_rooms(id, name, type)')
      .eq('user_id', user.id);

    if (participants) {
      const rooms = participants.map((p: any) => ({
        id: p.chat_rooms.id,
        name: p.chat_rooms.name,
        type: p.chat_rooms.type,
        unreadCount: 0,
      }));
      setChatRooms(rooms);
    }
  };

  const loadLeaderboard = async () => {
    const { data } = await supabase
      .from('leaderboard')
      .select('user_id, points, rank, user_profiles(full_name)')
      .order('rank', { ascending: true })
      .limit(10);

    if (data) {
      const entries = data.map((entry: any) => ({
        name: entry.user_profiles?.full_name || 'User',
        score: entry.points,
        rank: entry.rank,
      }));
      setLeaderboard(entries);
    }
  };

  const createNewGroup = () => {
    router.push('/chat/create-group');
  };

  return (
    <SafeAreaView style={styles.container}>
      <View style={styles.header}>
        <TouchableOpacity onPress={() => router.back()}>
          <ArrowLeft size={24} color="#1a1a1a" />
        </TouchableOpacity>
        <Text style={styles.headerTitle}>Chat</Text>
        <TouchableOpacity onPress={createNewGroup}>
          <Plus size={24} color="#2196F3" />
        </TouchableOpacity>
      </View>

      <View style={styles.tabs}>
        <TouchableOpacity
          style={[styles.tab, activeTab === 'chat' && styles.tabActive]}
          onPress={() => setActiveTab('chat')}
        >
          <MessageCircle size={20} color={activeTab === 'chat' ? '#2196F3' : '#666'} />
          <Text style={[styles.tabText, activeTab === 'chat' && styles.tabTextActive]}>Chat</Text>
        </TouchableOpacity>
        <TouchableOpacity
          style={[styles.tab, activeTab === 'dashboard' && styles.tabActive]}
          onPress={() => setActiveTab('dashboard')}
        >
          <Trophy size={20} color={activeTab === 'dashboard' ? '#2196F3' : '#666'} />
          <Text style={[styles.tabText, activeTab === 'dashboard' && styles.tabTextActive]}>Dashboard</Text>
        </TouchableOpacity>
      </View>

      <View style={styles.searchContainer}>
        <Search size={20} color="#999" />
        <TextInput
          style={styles.searchInput}
          placeholder="Search chats..."
          placeholderTextColor="#999"
          value={searchQuery}
          onChangeText={setSearchQuery}
        />
      </View>

      <ScrollView style={styles.content} showsVerticalScrollIndicator={false}>
        {activeTab === 'chat' ? (
          <>
            <View style={styles.section}>
              <Text style={styles.sectionTitle}>Groups</Text>
              <TouchableOpacity style={styles.groupCard} onPress={() => router.push('/chat/group/adults')}>
                <View style={styles.groupIcon}>
                  <Users size={24} color="#2196F3" />
                </View>
                <View style={styles.groupInfo}>
                  <Text style={styles.groupName}>Adults</Text>
                  <Text style={styles.groupMembers}>8 members</Text>
                </View>
              </TouchableOpacity>

              <TouchableOpacity style={styles.groupCard} onPress={() => router.push('/chat/group/kids')}>
                <View style={styles.groupIcon}>
                  <Users size={24} color="#4CAF50" />
                </View>
                <View style={styles.groupInfo}>
                  <Text style={styles.groupName}>Kids</Text>
                  <Text style={styles.groupMembers}>5 members</Text>
                </View>
              </TouchableOpacity>

              <TouchableOpacity style={styles.groupCard} onPress={() => router.push('/chat/group/family')}>
                <View style={styles.groupIcon}>
                  <Users size={24} color="#FF9800" />
                </View>
                <View style={styles.groupInfo}>
                  <Text style={styles.groupName}>Family</Text>
                  <Text style={styles.groupMembers}>6 members</Text>
                </View>
              </TouchableOpacity>

              <TouchableOpacity style={styles.groupCard} onPress={() => router.push('/chat/group/friends')}>
                <View style={styles.groupIcon}>
                  <Users size={24} color="#9C27B0" />
                </View>
                <View style={styles.groupInfo}>
                  <Text style={styles.groupName}>Friends</Text>
                  <Text style={styles.groupMembers}>12 members</Text>
                </View>
              </TouchableOpacity>
            </View>

            <View style={styles.section}>
              <Text style={styles.sectionTitle}>Recent Chats</Text>
              {chatRooms.length === 0 ? (
                <Text style={styles.emptyText}>No chats yet. Create a group to get started!</Text>
              ) : (
                chatRooms.map((room) => (
                  <TouchableOpacity
                    key={room.id}
                    style={styles.chatItem}
                    onPress={() => router.push(`/chat/room/${room.id}`)}
                  >
                    <View style={styles.chatAvatar}>
                      <MessageCircle size={20} color="#fff" />
                    </View>
                    <View style={styles.chatInfo}>
                      <Text style={styles.chatName}>{room.name}</Text>
                      <Text style={styles.chatMessage}>{room.lastMessage || 'No messages yet'}</Text>
                    </View>
                    {room.unreadCount && room.unreadCount > 0 && (
                      <View style={styles.unreadBadge}>
                        <Text style={styles.unreadText}>{room.unreadCount}</Text>
                      </View>
                    )}
                  </TouchableOpacity>
                ))
              )}
            </View>
          </>
        ) : (
          <>
            <View style={styles.section}>
              <Text style={styles.sectionTitle}>Leaderboard</Text>
              <View style={styles.statsGrid}>
                <View style={styles.statCard}>
                  <Text style={styles.statValue}>min 125</Text>
                  <Text style={styles.statLabel}>Top Score</Text>
                </View>
                <View style={styles.statCard}>
                  <Text style={styles.statValue}>120</Text>
                  <Text style={styles.statLabel}>Lavenya</Text>
                </View>
                <View style={styles.statCard}>
                  <Text style={styles.statValue}>100</Text>
                  <Text style={styles.statLabel}>Pavithra</Text>
                </View>
                <View style={styles.statCard}>
                  <Text style={styles.statValue}>95</Text>
                  <Text style={styles.statLabel}>Rajul</Text>
                </View>
                <View style={styles.statCard}>
                  <Text style={styles.statValue}>90</Text>
                  <Text style={styles.statLabel}>Ammu</Text>
                </View>
              </View>
            </View>

            <View style={styles.section}>
              <Text style={styles.sectionTitle}>Medal Transformation</Text>
              <View style={styles.membersList}>
                {['Me', 'Pavithra', 'Jasrane', 'Lavenya', 'Rajul', 'Madhu', 'Nandhlni', 'Karpagavalli', 'Diya'].map((name, index) => (
                  <TouchableOpacity key={index} style={styles.memberItem}>
                    <View style={styles.memberAvatar}>
                      <Text style={styles.memberInitial}>{name.charAt(0)}</Text>
                    </View>
                    <Text style={styles.memberName}>{name}</Text>
                  </TouchableOpacity>
                ))}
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
    fontSize: 24,
    fontWeight: 'bold',
    color: '#1a1a1a',
  },
  tabs: {
    flexDirection: 'row',
    paddingHorizontal: 16,
    paddingVertical: 8,
    borderBottomWidth: 1,
    borderBottomColor: '#f0f0f0',
  },
  tab: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: 8,
    paddingHorizontal: 16,
    paddingVertical: 8,
    borderRadius: 20,
    marginRight: 8,
  },
  tabActive: {
    backgroundColor: '#E3F2FD',
  },
  tabText: {
    fontSize: 14,
    color: '#666',
    fontWeight: '500',
  },
  tabTextActive: {
    color: '#2196F3',
    fontWeight: '600',
  },
  searchContainer: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: 8,
    paddingHorizontal: 16,
    paddingVertical: 12,
    backgroundColor: '#f5f5f5',
    margin: 16,
    borderRadius: 12,
  },
  searchInput: {
    flex: 1,
    fontSize: 15,
    color: '#1a1a1a',
  },
  content: {
    flex: 1,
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
  groupCard: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: 12,
    padding: 16,
    backgroundColor: '#f5f5f5',
    borderRadius: 12,
    marginBottom: 12,
  },
  groupIcon: {
    width: 48,
    height: 48,
    borderRadius: 24,
    backgroundColor: '#fff',
    justifyContent: 'center',
    alignItems: 'center',
  },
  groupInfo: {
    flex: 1,
  },
  groupName: {
    fontSize: 16,
    fontWeight: '600',
    color: '#1a1a1a',
    marginBottom: 4,
  },
  groupMembers: {
    fontSize: 14,
    color: '#666',
  },
  chatItem: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: 12,
    padding: 12,
    borderBottomWidth: 1,
    borderBottomColor: '#f5f5f5',
  },
  chatAvatar: {
    width: 48,
    height: 48,
    borderRadius: 24,
    backgroundColor: '#2196F3',
    justifyContent: 'center',
    alignItems: 'center',
  },
  chatInfo: {
    flex: 1,
  },
  chatName: {
    fontSize: 16,
    fontWeight: '600',
    color: '#1a1a1a',
    marginBottom: 4,
  },
  chatMessage: {
    fontSize: 14,
    color: '#666',
  },
  unreadBadge: {
    backgroundColor: '#2196F3',
    borderRadius: 12,
    minWidth: 24,
    height: 24,
    justifyContent: 'center',
    alignItems: 'center',
    paddingHorizontal: 8,
  },
  unreadText: {
    color: '#fff',
    fontSize: 12,
    fontWeight: 'bold',
  },
  emptyText: {
    textAlign: 'center',
    color: '#999',
    fontSize: 14,
    paddingVertical: 24,
  },
  statsGrid: {
    flexDirection: 'row',
    flexWrap: 'wrap',
    gap: 12,
  },
  statCard: {
    flex: 1,
    minWidth: '45%',
    backgroundColor: '#f5f5f5',
    padding: 16,
    borderRadius: 12,
    alignItems: 'center',
  },
  statValue: {
    fontSize: 24,
    fontWeight: 'bold',
    color: '#2196F3',
    marginBottom: 4,
  },
  statLabel: {
    fontSize: 14,
    color: '#666',
  },
  membersList: {
    gap: 12,
  },
  memberItem: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: 12,
    padding: 12,
    backgroundColor: '#f5f5f5',
    borderRadius: 12,
  },
  memberAvatar: {
    width: 40,
    height: 40,
    borderRadius: 20,
    backgroundColor: '#2196F3',
    justifyContent: 'center',
    alignItems: 'center',
  },
  memberInitial: {
    fontSize: 18,
    fontWeight: 'bold',
    color: '#fff',
  },
  memberName: {
    fontSize: 15,
    fontWeight: '500',
    color: '#1a1a1a',
  },
});
