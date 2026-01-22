import { useState, useEffect } from 'react';
import { View, Text, ScrollView, StyleSheet, SafeAreaView, TouchableOpacity, Image, Linking, Alert, TextInput } from 'react-native';
import { router } from 'expo-router';
import { ArrowLeft, ChevronRight, User, Settings, Package, Shield, HelpCircle, FileText, Users, LogOut, Star, Info, Activity, Lock, Bell, Gauge, Moon } from 'lucide-react-native';
import { useAuth } from '@/contexts/AuthContext';
import { supabase } from '@/lib/supabase';

interface MenuItemProps {
  icon: any;
  label: string;
  onPress: () => void;
  subtitle?: string;
}

interface UserProfile {
  full_name: string;
  gender: string;
  date_of_birth: string | null;
  height_cm: number | null;
  weight_kg: number | null;
  target_weight_kg: number | null;
  food_preference: string;
  fitness_level: string;
  phone_number: string | null;
  avatar_url: string | null;
  dark_mode: boolean;
  notifications_enabled: boolean;
  unit_system: string;
}

function MenuItem({ icon: Icon, label, onPress, subtitle }: MenuItemProps) {
  return (
    <TouchableOpacity style={styles.menuItem} onPress={onPress}>
      <View style={styles.menuItemLeft}>
        <View style={styles.iconCircle}>
          <Icon size={18} color="#2196F3" />
        </View>
        <View>
          <Text style={styles.menuItemText}>{label}</Text>
          {subtitle && <Text style={styles.menuItemSubtitle}>{subtitle}</Text>}
        </View>
      </View>
      <ChevronRight size={20} color="#bbb" />
    </TouchableOpacity>
  );
}

function ProfileField({ label, value }: { label: string; value: string }) {
  return (
    <View style={styles.profileField}>
      <Text style={styles.profileFieldLabel}>{label}</Text>
      <Text style={styles.profileFieldValue}>{value || 'Not set'}</Text>
    </View>
  );
}

export default function ProfileScreen() {
  const { user, signOut } = useAuth();
  const [profile, setProfile] = useState<UserProfile | null>(null);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    loadProfile();
  }, []);

  const loadProfile = async () => {
    if (!user) return;

    const { data } = await supabase
      .from('user_profiles')
      .select('*')
      .eq('id', user.id)
      .maybeSingle();

    if (data) {
      setProfile(data);
    }
    setLoading(false);
  };

  const handleLogout = async () => {
    await signOut();
    router.replace('/(auth)/login');
  };

  const handleReviewUs = () => {
    Alert.alert(
      'Review Revive Out',
      'Would you like to rate us on the App Store?',
      [
        { text: 'Maybe Later', style: 'cancel' },
        {
          text: 'Rate Now',
          onPress: () => {
            Linking.openURL('https://apps.apple.com');
          }
        }
      ]
    );
  };

  return (
    <SafeAreaView style={styles.container}>
      <View style={styles.header}>
        <TouchableOpacity onPress={() => router.back()}>
          <ArrowLeft size={24} color="#333" />
        </TouchableOpacity>
        <Text style={styles.headerTitle}>Profile</Text>
        <View style={{ width: 24 }} />
      </View>

      <ScrollView style={styles.content} showsVerticalScrollIndicator={false}>
        <View style={styles.profileSection}>
          <View style={styles.avatar}>
            {profile?.avatar_url ? (
              <Image
                source={{ uri: profile.avatar_url }}
                style={styles.avatarImage}
                resizeMode="cover"
              />
            ) : (
              <User size={50} color="#2196F3" />
            )}
          </View>
          <Text style={styles.name}>{profile?.full_name || 'User'}</Text>
          <Text style={styles.email}>{user?.email}</Text>
        </View>

        <View style={styles.card}>
          <View style={styles.cardHeader}>
            <Text style={styles.cardTitle}>Personal Information</Text>
            <TouchableOpacity onPress={() => router.push('/profile/settings')}>
              <Text style={styles.editLink}>Edit</Text>
            </TouchableOpacity>
          </View>
          <ProfileField label="Name" value={profile?.full_name || ''} />
          <ProfileField label="Gender" value={profile?.gender || ''} />
          <ProfileField label="Height" value={profile?.height_cm ? `${profile.height_cm} cm` : ''} />
          <ProfileField label="Weight" value={profile?.weight_kg ? `${profile.weight_kg} kg` : ''} />
          <ProfileField label="Target Weight" value={profile?.target_weight_kg ? `${profile.target_weight_kg} kg` : ''} />
          <ProfileField label="Date of Birth" value={profile?.date_of_birth || ''} />
          <ProfileField label="Food Preference" value={profile?.food_preference || ''} />
          <ProfileField label="Fitness Level" value={profile?.fitness_level || ''} />
          <ProfileField label="Email" value={user?.email || ''} />
          <ProfileField label="Phone Number" value={profile?.phone_number || ''} />
        </View>

        <View style={styles.menuSection}>
          <Text style={styles.sectionTitle}>Revive Out</Text>
          <MenuItem
            icon={Activity}
            label="Your Metrics"
            onPress={() => {}}
          />
          <MenuItem
            icon={Settings}
            label="Settings"
            onPress={() => router.push('/profile/settings')}
          />
          <MenuItem
            icon={Package}
            label="Package"
            subtitle="Current package"
            onPress={() => router.push('/coach')}
          />
          <MenuItem
            icon={Shield}
            label="Privacy Policy"
            onPress={() => router.push('/legal/privacy')}
          />
          <MenuItem
            icon={HelpCircle}
            label="Help and Support"
            subtitle="FAQ and manual video"
            onPress={() => router.push('/support')}
          />
          <MenuItem
            icon={FileText}
            label="Terms and Condition"
            onPress={() => router.push('/legal/terms')}
          />
          <MenuItem
            icon={Users}
            label="Community Guidelines"
            onPress={() => router.push('/legal/community-guidelines')}
          />
        </View>

        <View style={styles.menuSection}>
          <Text style={styles.sectionTitle}>Settings</Text>
          <MenuItem
            icon={Settings}
            label="Account Settings"
            subtitle="Delete/deactivate account"
            onPress={() => {}}
          />
          <MenuItem
            icon={Lock}
            label="Reset Password"
            onPress={() => {}}
          />
          <MenuItem
            icon={Moon}
            label="Dark Mode"
            onPress={() => {}}
          />
          <MenuItem
            icon={Bell}
            label="Notification"
            onPress={() => {}}
          />
          <MenuItem
            icon={Gauge}
            label="Unit Convertion"
            onPress={() => {}}
          />
        </View>

        <TouchableOpacity style={styles.logoutButton} onPress={handleLogout}>
          <LogOut size={20} color="#e74c3c" />
          <Text style={styles.logoutText}>Log Out</Text>
        </TouchableOpacity>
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
    backgroundColor: '#fff',
    borderBottomWidth: 1,
    borderBottomColor: '#f0f0f0',
  },
  headerTitle: {
    fontSize: 18,
    fontWeight: '700',
    color: '#1a1a1a',
  },
  content: {
    flex: 1,
    backgroundColor: '#fff',
  },
  profileSection: {
    alignItems: 'center',
    padding: 24,
    backgroundColor: '#fff',
    borderBottomWidth: 1,
    borderBottomColor: '#f0f0f0',
  },
  avatar: {
    width: 80,
    height: 80,
    borderRadius: 40,
    justifyContent: 'center',
    alignItems: 'center',
    marginBottom: 12,
    backgroundColor: '#f5f5f5',
    overflow: 'hidden',
  },
  avatarImage: {
    width: '100%',
    height: '100%',
  },
  name: {
    fontSize: 20,
    fontWeight: 'bold',
    color: '#1a1a1a',
    marginBottom: 4,
  },
  email: {
    fontSize: 14,
    color: '#666',
  },
  card: {
    backgroundColor: '#fff',
    padding: 16,
    borderBottomWidth: 1,
    borderBottomColor: '#f0f0f0',
  },
  cardHeader: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
    marginBottom: 16,
  },
  cardTitle: {
    fontSize: 16,
    fontWeight: 'bold',
    color: '#1a1a1a',
  },
  editLink: {
    fontSize: 14,
    color: '#2196F3',
    fontWeight: '600',
  },
  profileField: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    paddingVertical: 12,
    borderBottomWidth: 1,
    borderBottomColor: '#f5f5f5',
  },
  profileFieldLabel: {
    fontSize: 14,
    color: '#666',
    flex: 1,
  },
  profileFieldValue: {
    fontSize: 14,
    color: '#1a1a1a',
    fontWeight: '500',
    flex: 1,
    textAlign: 'right',
  },
  menuSection: {
    padding: 16,
    backgroundColor: '#fff',
    borderBottomWidth: 8,
    borderBottomColor: '#f5f5f5',
  },
  sectionTitle: {
    fontSize: 12,
    fontWeight: '700',
    color: '#999',
    marginBottom: 12,
    textTransform: 'uppercase',
    letterSpacing: 0.5,
  },
  menuItem: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'space-between',
    paddingVertical: 14,
    borderBottomWidth: 1,
    borderBottomColor: '#f5f5f5',
  },
  menuItemLeft: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: 12,
    flex: 1,
  },
  iconCircle: {
    width: 36,
    height: 36,
    borderRadius: 18,
    backgroundColor: '#E3F2FD',
    justifyContent: 'center',
    alignItems: 'center',
  },
  menuItemText: {
    fontSize: 15,
    color: '#1a1a1a',
    fontWeight: '500',
  },
  menuItemSubtitle: {
    fontSize: 12,
    color: '#999',
    marginTop: 2,
  },
  logoutButton: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'center',
    gap: 8,
    margin: 16,
    padding: 16,
    borderRadius: 12,
    backgroundColor: '#fff',
    borderWidth: 1,
    borderColor: '#e74c3c',
  },
  logoutText: {
    fontSize: 16,
    fontWeight: '600',
    color: '#e74c3c',
  },
});
