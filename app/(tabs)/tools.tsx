import { View, Text, ScrollView, StyleSheet, SafeAreaView, TouchableOpacity, ImageBackground } from 'react-native';
import { router } from 'expo-router';
import { LinearGradient } from 'expo-linear-gradient';
import {
  TrendingUp,
  Apple,
  Dumbbell,
  Calculator,
  Droplets,
  Target,
  PieChart,
  Flame,
  Calendar,
  Bell,
  ChevronRight,
  Gift,
} from 'lucide-react-native';

interface ToolCardProps {
  title: string;
  icon: any;
  color: string;
  bgColor: string;
  onPress: () => void;
}

function ToolCard({ title, icon: Icon, color, bgColor, onPress }: ToolCardProps) {
  return (
    <TouchableOpacity style={styles.toolCard} onPress={onPress}>
      <View style={[styles.toolIconContainer, { backgroundColor: bgColor }]}>
        <Icon size={36} color={color} strokeWidth={2} />
      </View>
      <Text style={styles.toolTitle} numberOfLines={2}>{title}</Text>
    </TouchableOpacity>
  );
}

export default function ToolsScreen() {
  return (
    <SafeAreaView style={styles.container}>
      <ScrollView style={styles.content} showsVerticalScrollIndicator={false}>
        <View style={styles.topSection}>
          <TouchableOpacity style={styles.viewHealthButton} onPress={() => router.push('/reports')}>
            <Text style={styles.viewHealthButtonText}>View My Health</Text>
            <ChevronRight size={20} color="#333" />
          </TouchableOpacity>

          <LinearGradient
            colors={['#0a4d5c', '#0f6b7d', '#147a8f']}
            start={{ x: 0, y: 0 }}
            end={{ x: 1, y: 1 }}
            style={styles.referralCard}
          >
            <View style={styles.referralContent}>
              <View style={styles.referralTextSection}>
                <Text style={styles.referralTitle}>Refer. Earn. Repeat.</Text>
                <Text style={styles.referralSubtitle}>
                  An unlimited reward system{'\n'}with exceptional returns.
                </Text>
                <TouchableOpacity style={styles.referNowButton}>
                  <Text style={styles.referNowButtonText}>Refer Now</Text>
                </TouchableOpacity>
              </View>
              <View style={styles.referralImageSection}>
                <View style={styles.giftIconContainer}>
                  <Gift size={60} color="#FFD700" strokeWidth={1.5} />
                  <View style={styles.sparkle1} />
                  <View style={styles.sparkle2} />
                  <View style={styles.sparkle3} />
                </View>
              </View>
            </View>
          </LinearGradient>
        </View>

        <View style={styles.toolsSection}>
          <Text style={styles.sectionTitle}>Tools</Text>
          <View style={styles.toolsGrid}>
            <ToolCard
              title="Progress Tracker"
              icon={TrendingUp}
              color="#E91E63"
              bgColor="#FCE4EC"
              onPress={() => router.push('/reports')}
            />
            <ToolCard
              title="Diet Tool"
              icon={Apple}
              color="#4CAF50"
              bgColor="#E8F5E9"
              onPress={() => router.push('/meal-plan')}
            />
            <ToolCard
              title="Training Tool"
              icon={Dumbbell}
              color="#2196F3"
              bgColor="#E3F2FD"
              onPress={() => router.push('/exercise')}
            />
            <ToolCard
              title="BMR Calculator"
              icon={Calculator}
              color="#00BCD4"
              bgColor="#E0F7FA"
              onPress={() => router.push('/tools/bmr')}
            />
            <ToolCard
              title="Body Fat %"
              icon={Droplets}
              color="#FFA726"
              bgColor="#FFF3E0"
              onPress={() => router.push('/tools/body-fat')}
            />
            <ToolCard
              title="Goal Calculator"
              icon={Target}
              color="#EF5350"
              bgColor="#FFEBEE"
              onPress={() => router.push('/tools/goal')}
            />
            <ToolCard
              title="Macro Calculator"
              icon={PieChart}
              color="#AB47BC"
              bgColor="#F3E5F5"
              onPress={() => router.push('/tools/macro')}
            />
            <ToolCard
              title="Calorie Burn"
              icon={Flame}
              color="#FF7043"
              bgColor="#FBE9E7"
              onPress={() => router.push('/tools/calorie')}
            />
            <ToolCard
              title="1RM Calculator"
              icon={Dumbbell}
              color="#5C6BC0"
              bgColor="#E8EAF6"
              onPress={() => router.push('/tools/1rm')}
            />
            <ToolCard
              title="Reminder"
              icon={Bell}
              color="#26A69A"
              bgColor="#E0F2F1"
              onPress={() => router.push('/tools/reminder')}
            />
          </View>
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
  content: {
    flex: 1,
  },
  topSection: {
    padding: 16,
    paddingTop: 8,
  },
  viewHealthButton: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'center',
    backgroundColor: '#E8E8E8',
    paddingVertical: 14,
    paddingHorizontal: 20,
    borderRadius: 25,
    marginBottom: 16,
    alignSelf: 'center',
  },
  viewHealthButtonText: {
    fontSize: 16,
    fontWeight: '600',
    color: '#333',
    marginRight: 4,
  },
  referralCard: {
    borderRadius: 20,
    padding: 20,
    marginBottom: 8,
    shadowColor: '#000',
    shadowOffset: { width: 0, height: 4 },
    shadowOpacity: 0.15,
    shadowRadius: 8,
    elevation: 5,
  },
  referralContent: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
  },
  referralTextSection: {
    flex: 1,
    paddingRight: 16,
  },
  referralTitle: {
    fontSize: 24,
    fontWeight: 'bold',
    color: '#fff',
    marginBottom: 8,
  },
  referralSubtitle: {
    fontSize: 14,
    color: '#E0E0E0',
    marginBottom: 16,
    lineHeight: 20,
  },
  referNowButton: {
    backgroundColor: '#fff',
    paddingVertical: 12,
    paddingHorizontal: 24,
    borderRadius: 25,
    alignSelf: 'flex-start',
  },
  referNowButtonText: {
    fontSize: 15,
    fontWeight: '700',
    color: '#0a4d5c',
  },
  referralImageSection: {
    width: 120,
    height: 120,
    justifyContent: 'center',
    alignItems: 'center',
  },
  giftIconContainer: {
    position: 'relative',
    width: 100,
    height: 100,
    justifyContent: 'center',
    alignItems: 'center',
  },
  sparkle1: {
    position: 'absolute',
    top: 10,
    right: 5,
    width: 12,
    height: 12,
    backgroundColor: '#FFD700',
    borderRadius: 6,
    opacity: 0.8,
  },
  sparkle2: {
    position: 'absolute',
    top: 30,
    right: -5,
    width: 8,
    height: 8,
    backgroundColor: '#FFA500',
    borderRadius: 4,
    opacity: 0.6,
  },
  sparkle3: {
    position: 'absolute',
    bottom: 20,
    left: 5,
    width: 10,
    height: 10,
    backgroundColor: '#FFEB3B',
    borderRadius: 5,
    opacity: 0.7,
  },
  toolsSection: {
    backgroundColor: '#fff',
    borderTopLeftRadius: 24,
    borderTopRightRadius: 24,
    paddingTop: 20,
    paddingHorizontal: 16,
    minHeight: 400,
  },
  sectionTitle: {
    fontSize: 22,
    fontWeight: 'bold',
    color: '#1a1a1a',
    marginBottom: 20,
  },
  toolsGrid: {
    flexDirection: 'row',
    flexWrap: 'wrap',
    justifyContent: 'flex-start',
    gap: 12,
  },
  toolCard: {
    width: '23%',
    marginBottom: 20,
    alignItems: 'center',
  },
  toolIconContainer: {
    width: 68,
    height: 68,
    borderRadius: 18,
    justifyContent: 'center',
    alignItems: 'center',
    marginBottom: 8,
    shadowColor: '#000',
    shadowOffset: { width: 0, height: 3 },
    shadowOpacity: 0.12,
    shadowRadius: 6,
    elevation: 4,
  },
  toolTitle: {
    fontSize: 11,
    fontWeight: '700',
    color: '#1a1a1a',
    textAlign: 'center',
    lineHeight: 14,
  },
});
