import React, { useState } from 'react';
import {
  Pressable,
  ScrollView,
  StyleSheet,
  Text,
  TextInput,
  View,
  useWindowDimensions,
} from 'react-native';

import {
  Ionicons,
  MaterialCommunityIcons,
} from '@expo/vector-icons';

import { LinearGradient } from 'expo-linear-gradient';

export default function RaiseTicket() {
  const { width } = useWindowDimensions();

  const isCompact = width < 420;

  const [description, setDescription] = useState('');

  return (
    <LinearGradient
      colors={['#081120', '#0F172A', '#003B70']}
      style={styles.page}
    >
      {/* Background Effects */}
      <View style={styles.circleTop} />
      <View style={styles.circleBottom} />

      <ScrollView
        showsVerticalScrollIndicator={false}
        contentContainerStyle={[
          styles.container,
          isCompact
            ? styles.containerCompact
            : styles.containerWide,
        ]}
      >
        {/* HERO SECTION */}
        <LinearGradient
          colors={['#C8102E', '#991B1B']}
          style={styles.heroCard}
        >
          <View style={styles.heroContent}>
            <View style={{ flex: 1 }}>
              <Text style={styles.heroEyebrow}>
                SUPPORT CENTER
              </Text>

              <Text style={styles.heroTitle}>
                Raise a Ticket
              </Text>

              <Text style={styles.heroSubtitle}>
                Submit your academic, technical, or
                support-related issues and get quick
                assistance from the support team.
              </Text>
            </View>

            <View style={styles.heroIcon}>
              <MaterialCommunityIcons
                name="ticket-confirmation-outline"
                size={42}
                color="#fff"
              />
            </View>
          </View>
        </LinearGradient>

        {/* FORM CARD */}
        <View style={styles.formCard}>
          {/* Ticket Type */}
          <Text style={styles.label}>
            Ticket Type
          </Text>

          <View style={styles.inputCard}>
            <Ionicons
              name="help-circle-outline"
              size={20}
              color="#C8102E"
            />

            <Text style={styles.inputText}>
              Academic Doubt
            </Text>
          </View>

          {/* Priority */}
          <Text style={styles.label}>
            Priority
          </Text>

          <View style={styles.priorityRow}>
            <View style={styles.priorityBadge}>
              <Text style={styles.priorityText}>
                Medium
              </Text>
            </View>
          </View>

          {/* Description */}
          <Text style={styles.label}>
            Description
          </Text>

          <View style={styles.textAreaCard}>
            <TextInput
              multiline
              value={description}
              onChangeText={setDescription}
              placeholder="Describe your issue in detail..."
              placeholderTextColor="#94A3B8"
              style={styles.textArea}
            />
          </View>

          {/* Attachment Box */}
          <Text style={styles.label}>
            Attachment
          </Text>

          <Pressable style={styles.attachmentCard}>
            <Ionicons
              name="cloud-upload-outline"
              size={24}
              color="#2563EB"
            />

            <Text style={styles.attachmentText}>
              Upload Screenshot or Document
            </Text>
          </Pressable>

          {/* Submit Button */}
          <Pressable style={styles.submitButton}>
            <LinearGradient
              colors={['#C8102E', '#991B1B']}
              style={styles.submitGradient}
            >
              <Ionicons
                name="send"
                size={18}
                color="#fff"
              />

              <Text style={styles.submitText}>
                Submit Ticket
              </Text>
            </LinearGradient>
          </Pressable>
        </View>

        {/* INFO CARD */}
        <View style={styles.infoCard}>
          <View style={styles.infoHeader}>
            <Ionicons
              name="information-circle-outline"
              size={22}
              color="#2563EB"
            />

            <Text style={styles.infoTitle}>
              Support Guidelines
            </Text>
          </View>

          <Text style={styles.infoText}>
            • Provide detailed information for faster
            resolution.
          </Text>

          <Text style={styles.infoText}>
            • Attach screenshots if applicable.
          </Text>

          <Text style={styles.infoText}>
            • Support team usually responds within
            24 hours.
          </Text>
        </View>
      </ScrollView>
    </LinearGradient>
  );
}

const styles = StyleSheet.create({
  page: {
    flex: 1,
  },

  container: {
    paddingTop: 20,
    paddingBottom: 120,
  },

  containerCompact: {
    paddingHorizontal: 14,
  },

  containerWide: {
    paddingHorizontal: 18,
  },

  circleTop: {
    position: 'absolute',
    width: 260,
    height: 260,
    borderRadius: 200,
    backgroundColor: 'rgba(200,16,46,0.16)',
    top: -80,
    right: -60,
  },

  circleBottom: {
    position: 'absolute',
    width: 240,
    height: 240,
    borderRadius: 200,
    backgroundColor: 'rgba(255,255,255,0.04)',
    bottom: -60,
    left: -60,
  },

  heroCard: {
    borderRadius: 30,
    padding: 26,
    marginBottom: 24,

    shadowColor: '#C8102E',
    shadowOpacity: 0.35,
    shadowRadius: 24,
    shadowOffset: {
      width: 0,
      height: 12,
    },

    elevation: 12,
  },

  heroContent: {
    flexDirection: 'row',
    alignItems: 'center',
  },

  heroEyebrow: {
    color: 'rgba(255,255,255,0.75)',
    fontSize: 12,
    fontWeight: '700',
    letterSpacing: 1.2,
    marginBottom: 10,
  },

  heroTitle: {
    color: '#fff',
    fontSize: 32,
    fontWeight: '900',
  },

  heroSubtitle: {
    color: 'rgba(255,255,255,0.82)',
    marginTop: 14,
    lineHeight: 22,
    fontSize: 15,
    width: '95%',
  },

  heroIcon: {
    width: 86,
    height: 86,
    borderRadius: 24,
    backgroundColor: 'rgba(255,255,255,0.14)',
    justifyContent: 'center',
    alignItems: 'center',
    marginLeft: 14,
  },

  formCard: {
    backgroundColor: 'rgba(255,255,255,0.96)',
    borderRadius: 30,
    padding: 22,
    marginBottom: 20,

    shadowColor: '#000',
    shadowOpacity: 0.14,
    shadowRadius: 22,
    shadowOffset: {
      width: 0,
      height: 10,
    },

    elevation: 10,
  },

  label: {
    color: '#0F172A',
    fontSize: 15,
    fontWeight: '800',
    marginBottom: 12,
    marginTop: 10,
  },

  inputCard: {
    flexDirection: 'row',
    alignItems: 'center',
    backgroundColor: '#F8FAFC',
    borderRadius: 18,
    padding: 16,
    borderWidth: 1,
    borderColor: '#E2E8F0',
  },

  inputText: {
    color: '#0F172A',
    fontSize: 15,
    fontWeight: '700',
    marginLeft: 12,
  },

  priorityRow: {
    flexDirection: 'row',
    marginBottom: 6,
  },

  priorityBadge: {
    backgroundColor: '#FEF3C7',
    paddingHorizontal: 16,
    paddingVertical: 10,
    borderRadius: 30,
  },

  priorityText: {
    color: '#D97706',
    fontWeight: '800',
    fontSize: 13,
  },

  textAreaCard: {
    backgroundColor: '#F8FAFC',
    borderRadius: 20,
    borderWidth: 1,
    borderColor: '#E2E8F0',
    padding: 16,
  },

  textArea: {
    minHeight: 120,
    color: '#0F172A',
    fontSize: 15,
    textAlignVertical: 'top',
  },

  attachmentCard: {
    backgroundColor: '#EFF6FF',
    borderRadius: 20,
    paddingVertical: 24,
    justifyContent: 'center',
    alignItems: 'center',
    borderWidth: 1,
    borderStyle: 'dashed',
    borderColor: '#93C5FD',
    marginBottom: 24,
  },

  attachmentText: {
    color: '#2563EB',
    fontWeight: '700',
    marginTop: 10,
    fontSize: 14,
  },

  submitButton: {
    borderRadius: 22,
    overflow: 'hidden',
  },

  submitGradient: {
    flexDirection: 'row',
    justifyContent: 'center',
    alignItems: 'center',
    paddingVertical: 18,
  },

  submitText: {
    color: '#fff',
    fontWeight: '800',
    fontSize: 16,
    marginLeft: 10,
  },

  infoCard: {
    backgroundColor: 'rgba(255,255,255,0.96)',
    borderRadius: 26,
    padding: 22,

    shadowColor: '#000',
    shadowOpacity: 0.12,
    shadowRadius: 18,
    shadowOffset: {
      width: 0,
      height: 8,
    },

    elevation: 8,
  },

  infoHeader: {
    flexDirection: 'row',
    alignItems: 'center',
    marginBottom: 14,
  },

  infoTitle: {
    color: '#0F172A',
    fontWeight: '900',
    fontSize: 17,
    marginLeft: 10,
  },

  infoText: {
    color: '#64748B',
    fontSize: 14,
    lineHeight: 24,
    marginBottom: 8,
  },
});