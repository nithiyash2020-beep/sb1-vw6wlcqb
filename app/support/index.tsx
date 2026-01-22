import { View, Text, ScrollView, StyleSheet, SafeAreaView, TouchableOpacity, Linking, Alert } from 'react-native';
import { router } from 'expo-router';
import { LinearGradient } from 'expo-linear-gradient';
import { ChevronLeft, Phone, MessageCircle, Mail, HelpCircle } from 'lucide-react-native';

const SUPPORT_PHONE = '+919159411698';
const SUPPORT_WHATSAPP = '919159411698';
const SUPPORT_EMAIL = 'support@reviveout.com';

export default function HelpAndSupportScreen() {
  const callSupport = async () => {
    const phoneUrl = `tel:${SUPPORT_PHONE}`;
    try {
      const supported = await Linking.canOpenURL(phoneUrl);
      if (supported) {
        await Linking.openURL(phoneUrl);
      } else {
        Alert.alert('Error', 'Cannot make phone calls on this device');
      }
    } catch (error) {
      Alert.alert('Error', 'Could not initiate call');
    }
  };

  const openWhatsApp = async () => {
    const whatsappUrl = `whatsapp://send?phone=${SUPPORT_WHATSAPP}&text=Hello, I need help with Revive Out`;
    try {
      const supported = await Linking.canOpenURL(whatsappUrl);
      if (supported) {
        await Linking.openURL(whatsappUrl);
      } else {
        Alert.alert('WhatsApp not installed', 'Please install WhatsApp to use this feature');
      }
    } catch (error) {
      Alert.alert('Error', 'Could not open WhatsApp');
    }
  };

  const sendEmail = async () => {
    const emailUrl = `mailto:${SUPPORT_EMAIL}?subject=Support Request&body=Hello, I need help with...`;
    try {
      const supported = await Linking.canOpenURL(emailUrl);
      if (supported) {
        await Linking.openURL(emailUrl);
      } else {
        Alert.alert('Error', 'Cannot send email on this device');
      }
    } catch (error) {
      Alert.alert('Error', 'Could not open email client');
    }
  };

  return (
    <SafeAreaView style={styles.container}>
      <LinearGradient
        colors={['#667eea', '#764ba2']}
        style={styles.header}
      >
        <View style={styles.headerContent}>
          <TouchableOpacity onPress={() => router.back()} style={styles.backButton}>
            <ChevronLeft size={28} color="#fff" strokeWidth={2.5} />
          </TouchableOpacity>
          <Text style={styles.headerTitle}>Help & Support</Text>
          <View style={styles.placeholder} />
        </View>
      </LinearGradient>

      <ScrollView style={styles.content} contentContainerStyle={styles.contentContainer}>
        <View style={styles.introCard}>
          <HelpCircle size={64} color="#667eea" strokeWidth={2} />
          <Text style={styles.introTitle}>We're Here to Help!</Text>
          <Text style={styles.introText}>
            Have questions or need assistance? Our support team is available 24/7 to help you with any concerns.
          </Text>
        </View>

        <Text style={styles.sectionTitle}>Contact Us</Text>

        <TouchableOpacity style={styles.contactCard} onPress={callSupport}>
          <LinearGradient
            colors={['#43e97b', '#38f9d7']}
            style={styles.contactGradient}
          >
            <View style={styles.iconCircle}>
              <Phone size={32} color="#fff" strokeWidth={2.5} />
            </View>
            <View style={styles.contactInfo}>
              <Text style={styles.contactTitle}>Call Us</Text>
              <Text style={styles.contactSubtitle}>Speak with our experts</Text>
              <Text style={styles.contactDetail}>{SUPPORT_PHONE}</Text>
            </View>
          </LinearGradient>
        </TouchableOpacity>

        <TouchableOpacity style={styles.contactCard} onPress={openWhatsApp}>
          <LinearGradient
            colors={['#25D366', '#128C7E']}
            style={styles.contactGradient}
          >
            <View style={styles.iconCircle}>
              <MessageCircle size={32} color="#fff" strokeWidth={2.5} />
            </View>
            <View style={styles.contactInfo}>
              <Text style={styles.contactTitle}>WhatsApp Chat</Text>
              <Text style={styles.contactSubtitle}>Get instant support</Text>
              <Text style={styles.contactDetail}>Chat now</Text>
            </View>
          </LinearGradient>
        </TouchableOpacity>

        <TouchableOpacity style={styles.contactCard} onPress={sendEmail}>
          <LinearGradient
            colors={['#667eea', '#764ba2']}
            style={styles.contactGradient}
          >
            <View style={styles.iconCircle}>
              <Mail size={32} color="#fff" strokeWidth={2.5} />
            </View>
            <View style={styles.contactInfo}>
              <Text style={styles.contactTitle}>Email Us</Text>
              <Text style={styles.contactSubtitle}>Send us a message</Text>
              <Text style={styles.contactDetail}>{SUPPORT_EMAIL}</Text>
            </View>
          </LinearGradient>
        </TouchableOpacity>

        <Text style={styles.sectionTitle}>Frequently Asked Questions</Text>

        <View style={styles.faqCard}>
          <Text style={styles.faqQuestion}>How do I change my subscription plan?</Text>
          <Text style={styles.faqAnswer}>
            Go to Profile Settings and select "Current Package" to view and manage your subscription options.
          </Text>
        </View>

        <View style={styles.faqCard}>
          <Text style={styles.faqQuestion}>Can I get a refund?</Text>
          <Text style={styles.faqAnswer}>
            Refund requests are evaluated on a case-by-case basis. Please contact our support team with your order details.
          </Text>
        </View>

        <View style={styles.faqCard}>
          <Text style={styles.faqQuestion}>How do I connect with a coach?</Text>
          <Text style={styles.faqAnswer}>
            Navigate to the Coach section from the home page to browse available coaches and select one that matches your goals.
          </Text>
        </View>

        <View style={styles.faqCard}>
          <Text style={styles.faqQuestion}>Is my health data secure?</Text>
          <Text style={styles.faqAnswer}>
            Yes, we use industry-standard encryption to protect your data. Read our Privacy Policy for more details.
          </Text>
        </View>

        <View style={styles.footer}>
          <Text style={styles.footerText}>
            Support Hours: Available 24/7{'\n'}
            Average Response Time: Within 2 hours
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
  header: {
    paddingTop: 16,
    paddingBottom: 20,
    paddingHorizontal: 20,
  },
  headerContent: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'space-between',
  },
  backButton: {
    padding: 4,
  },
  headerTitle: {
    fontSize: 20,
    fontWeight: 'bold',
    color: '#fff',
  },
  placeholder: {
    width: 36,
  },
  content: {
    flex: 1,
  },
  contentContainer: {
    padding: 20,
  },
  introCard: {
    backgroundColor: '#fff',
    borderRadius: 20,
    padding: 32,
    alignItems: 'center',
    marginBottom: 24,
    shadowColor: '#000',
    shadowOffset: { width: 0, height: 4 },
    shadowOpacity: 0.1,
    shadowRadius: 12,
    elevation: 5,
  },
  introTitle: {
    fontSize: 24,
    fontWeight: 'bold',
    color: '#1a1a1a',
    marginTop: 16,
    marginBottom: 8,
  },
  introText: {
    fontSize: 15,
    color: '#666',
    textAlign: 'center',
    lineHeight: 22,
  },
  sectionTitle: {
    fontSize: 20,
    fontWeight: 'bold',
    color: '#1a1a1a',
    marginTop: 8,
    marginBottom: 16,
  },
  contactCard: {
    borderRadius: 16,
    overflow: 'hidden',
    marginBottom: 16,
    shadowColor: '#000',
    shadowOffset: { width: 0, height: 4 },
    shadowOpacity: 0.15,
    shadowRadius: 12,
    elevation: 6,
  },
  contactGradient: {
    flexDirection: 'row',
    alignItems: 'center',
    padding: 20,
    gap: 16,
  },
  iconCircle: {
    width: 64,
    height: 64,
    borderRadius: 32,
    backgroundColor: 'rgba(255, 255, 255, 0.25)',
    justifyContent: 'center',
    alignItems: 'center',
  },
  contactInfo: {
    flex: 1,
  },
  contactTitle: {
    fontSize: 18,
    fontWeight: 'bold',
    color: '#fff',
    marginBottom: 4,
  },
  contactSubtitle: {
    fontSize: 14,
    color: 'rgba(255, 255, 255, 0.9)',
    marginBottom: 6,
  },
  contactDetail: {
    fontSize: 15,
    fontWeight: '700',
    color: '#fff',
    letterSpacing: 0.5,
  },
  faqCard: {
    backgroundColor: '#fff',
    borderRadius: 16,
    padding: 20,
    marginBottom: 12,
    shadowColor: '#000',
    shadowOffset: { width: 0, height: 2 },
    shadowOpacity: 0.08,
    shadowRadius: 8,
    elevation: 2,
  },
  faqQuestion: {
    fontSize: 16,
    fontWeight: 'bold',
    color: '#1a1a1a',
    marginBottom: 8,
  },
  faqAnswer: {
    fontSize: 14,
    color: '#666',
    lineHeight: 22,
  },
  footer: {
    marginTop: 24,
    marginBottom: 20,
    padding: 20,
    backgroundColor: '#fff',
    borderRadius: 16,
    borderLeftWidth: 4,
    borderLeftColor: '#667eea',
  },
  footerText: {
    fontSize: 14,
    color: '#666',
    lineHeight: 22,
    textAlign: 'center',
  },
});
