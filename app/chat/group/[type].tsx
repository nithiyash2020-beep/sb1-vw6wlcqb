import { useState, useEffect } from 'react';
import { View, Text, ScrollView, StyleSheet, SafeAreaView, TouchableOpacity, TextInput, KeyboardAvoidingView, Platform } from 'react-native';
import { router, useLocalSearchParams } from 'expo-router';
import { ArrowLeft, Send, Plus, MoreVertical } from 'lucide-react-native';
import { useAuth } from '@/contexts/AuthContext';
import { supabase } from '@/lib/supabase';

interface Message {
  id: string;
  content: string;
  sender_id: string;
  sender_name: string;
  created_at: string;
}

export default function GroupChatScreen() {
  const { type } = useLocalSearchParams<{ type: string }>();
  const { user } = useAuth();
  const [messages, setMessages] = useState<Message[]>([]);
  const [newMessage, setNewMessage] = useState('');
  const [chatRoomId, setChatRoomId] = useState<string | null>(null);

  useEffect(() => {
    loadOrCreateChatRoom();
  }, [type]);

  useEffect(() => {
    if (chatRoomId) {
      loadMessages();
      subscribeToMessages();
    }
  }, [chatRoomId]);

  const loadOrCreateChatRoom = async () => {
    if (!user) return;

    const { data: existingRoom } = await supabase
      .from('chat_rooms')
      .select('id')
      .eq('type', type)
      .eq('name', type)
      .maybeSingle();

    if (existingRoom) {
      setChatRoomId(existingRoom.id);
    } else {
      const { data: newRoom } = await supabase
        .from('chat_rooms')
        .insert({
          name: type || 'Group',
          type: type,
          created_by: user.id,
        })
        .select()
        .single();

      if (newRoom) {
        setChatRoomId(newRoom.id);
        await supabase.from('chat_participants').insert({
          chat_room_id: newRoom.id,
          user_id: user.id,
          role: 'admin',
        });
      }
    }
  };

  const loadMessages = async () => {
    if (!chatRoomId) return;

    const { data } = await supabase
      .from('messages')
      .select('id, content, sender_id, created_at, user_profiles(full_name)')
      .eq('chat_room_id', chatRoomId)
      .order('created_at', { ascending: true });

    if (data) {
      const formattedMessages = data.map((msg: any) => ({
        id: msg.id,
        content: msg.content,
        sender_id: msg.sender_id,
        sender_name: msg.user_profiles?.full_name || 'User',
        created_at: msg.created_at,
      }));
      setMessages(formattedMessages);
    }
  };

  const subscribeToMessages = () => {
    if (!chatRoomId) return;

    const subscription = supabase
      .channel(`chat:${chatRoomId}`)
      .on('postgres_changes', {
        event: 'INSERT',
        schema: 'public',
        table: 'messages',
        filter: `chat_room_id=eq.${chatRoomId}`,
      }, (payload) => {
        loadMessages();
      })
      .subscribe();

    return () => {
      subscription.unsubscribe();
    };
  };

  const sendMessage = async () => {
    if (!newMessage.trim() || !chatRoomId || !user) return;

    await supabase.from('messages').insert({
      chat_room_id: chatRoomId,
      sender_id: user.id,
      content: newMessage.trim(),
    });

    setNewMessage('');
  };

  const openChallenges = () => {
    router.push(`/chat/challenges/${type}`);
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
      <View style={[styles.header, { borderBottomColor: getGroupColor() }]}>
        <TouchableOpacity onPress={() => router.back()}>
          <ArrowLeft size={24} color="#1a1a1a" />
        </TouchableOpacity>
        <View style={styles.headerCenter}>
          <Text style={styles.headerTitle}>{type?.charAt(0).toUpperCase() + type?.slice(1)}</Text>
          <Text style={styles.headerSubtitle}>8 members</Text>
        </View>
        <TouchableOpacity onPress={openChallenges}>
          <MoreVertical size={24} color="#1a1a1a" />
        </TouchableOpacity>
      </View>

      <TouchableOpacity style={[styles.challengeButton, { backgroundColor: getGroupColor() }]} onPress={openChallenges}>
        <Plus size={20} color="#fff" />
        <Text style={styles.challengeButtonText}>Create Challenge</Text>
      </TouchableOpacity>

      <KeyboardAvoidingView
        style={styles.chatContainer}
        behavior={Platform.OS === 'ios' ? 'padding' : undefined}
        keyboardVerticalOffset={90}
      >
        <ScrollView style={styles.messagesContainer} showsVerticalScrollIndicator={false}>
          {messages.length === 0 ? (
            <View style={styles.emptyState}>
              <Text style={styles.emptyText}>No messages yet. Start the conversation!</Text>
            </View>
          ) : (
            messages.map((message) => (
              <View
                key={message.id}
                style={[
                  styles.messageItem,
                  message.sender_id === user?.id ? styles.myMessage : styles.otherMessage,
                ]}
              >
                {message.sender_id !== user?.id && (
                  <Text style={styles.senderName}>{message.sender_name}</Text>
                )}
                <View
                  style={[
                    styles.messageBubble,
                    message.sender_id === user?.id ? styles.myMessageBubble : styles.otherMessageBubble,
                  ]}
                >
                  <Text
                    style={[
                      styles.messageText,
                      message.sender_id === user?.id ? styles.myMessageText : styles.otherMessageText,
                    ]}
                  >
                    {message.content}
                  </Text>
                </View>
                <Text style={styles.messageTime}>
                  {new Date(message.created_at).toLocaleTimeString('en-US', {
                    hour: '2-digit',
                    minute: '2-digit',
                  })}
                </Text>
              </View>
            ))
          )}
        </ScrollView>

        <View style={styles.inputContainer}>
          <TextInput
            style={styles.input}
            placeholder="Type a message..."
            placeholderTextColor="#999"
            value={newMessage}
            onChangeText={setNewMessage}
            multiline
          />
          <TouchableOpacity style={[styles.sendButton, { backgroundColor: getGroupColor() }]} onPress={sendMessage}>
            <Send size={20} color="#fff" />
          </TouchableOpacity>
        </View>
      </KeyboardAvoidingView>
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
    borderBottomWidth: 3,
  },
  headerCenter: {
    flex: 1,
    alignItems: 'center',
  },
  headerTitle: {
    fontSize: 18,
    fontWeight: 'bold',
    color: '#1a1a1a',
  },
  headerSubtitle: {
    fontSize: 12,
    color: '#666',
    marginTop: 2,
  },
  challengeButton: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'center',
    gap: 8,
    margin: 16,
    padding: 12,
    borderRadius: 12,
  },
  challengeButtonText: {
    color: '#fff',
    fontSize: 15,
    fontWeight: '600',
  },
  chatContainer: {
    flex: 1,
  },
  messagesContainer: {
    flex: 1,
    padding: 16,
  },
  emptyState: {
    flex: 1,
    justifyContent: 'center',
    alignItems: 'center',
    paddingVertical: 48,
  },
  emptyText: {
    fontSize: 14,
    color: '#999',
    textAlign: 'center',
  },
  messageItem: {
    marginBottom: 16,
  },
  myMessage: {
    alignItems: 'flex-end',
  },
  otherMessage: {
    alignItems: 'flex-start',
  },
  senderName: {
    fontSize: 12,
    fontWeight: '600',
    color: '#666',
    marginBottom: 4,
    marginLeft: 8,
  },
  messageBubble: {
    maxWidth: '75%',
    padding: 12,
    borderRadius: 16,
  },
  myMessageBubble: {
    backgroundColor: '#2196F3',
    borderBottomRightRadius: 4,
  },
  otherMessageBubble: {
    backgroundColor: '#f5f5f5',
    borderBottomLeftRadius: 4,
  },
  messageText: {
    fontSize: 15,
    lineHeight: 20,
  },
  myMessageText: {
    color: '#fff',
  },
  otherMessageText: {
    color: '#1a1a1a',
  },
  messageTime: {
    fontSize: 11,
    color: '#999',
    marginTop: 4,
    marginHorizontal: 8,
  },
  inputContainer: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: 8,
    padding: 16,
    borderTopWidth: 1,
    borderTopColor: '#f0f0f0',
    backgroundColor: '#fff',
  },
  input: {
    flex: 1,
    backgroundColor: '#f5f5f5',
    borderRadius: 24,
    paddingHorizontal: 16,
    paddingVertical: 10,
    fontSize: 15,
    color: '#1a1a1a',
    maxHeight: 100,
  },
  sendButton: {
    width: 44,
    height: 44,
    borderRadius: 22,
    justifyContent: 'center',
    alignItems: 'center',
  },
});
