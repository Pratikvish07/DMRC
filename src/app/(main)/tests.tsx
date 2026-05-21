import React, { useState } from 'react';

import {
  Pressable,
  ScrollView,
  StyleSheet,
  Text,
  View,
  useWindowDimensions,
} from 'react-native';

import {
  Ionicons,
  MaterialCommunityIcons,
} from '@expo/vector-icons';

import { LinearGradient } from 'expo-linear-gradient';

const sampleQuestions = [
  {
    id: 'q1',
    text: 'What is the main goal of project management?',
    options: [
      'Deliver on time',
      'Cut costs',
      'Hire staff',
      'Avoid meetings',
    ],
    answer: 0,
  },
  {
    id: 'q2',
    text: 'Design thinking primarily focuses on?',
    options: [
      'Business KPIs',
      'User needs',
      'Sales',
      'Infrastructure',
    ],
    answer: 1,
  },
];

export default function TestsScreen() {
  const [index, setIndex] = useState(0);

  const [selected, setSelected] = useState<number | null>(
    null
  );

  const [submitted, setSubmitted] =
    useState(false);

  const { width } = useWindowDimensions();

  const isCompact = width < 420;

  const q = sampleQuestions[index];

  const onSubmit = () => {
    setSubmitted(true);
  };

  const onNext = () => {
    setSelected(null);

    setSubmitted(false);

    setIndex((i) =>
      Math.min(i + 1, sampleQuestions.length - 1)
    );
  };

  const isLastQuestion =
    index === sampleQuestions.length - 1;

  return (
    <LinearGradient
      colors={['#081120', '#0F172A', '#003B70']}
      style={styles.page}
    >
      {/* Background Effects */}
      <View style={styles.circleTop} />
      <View style={styles.circleBottom} />

      <ScrollView
        contentContainerStyle={[
          styles.container,
          isCompact
            ? styles.containerCompact
            : styles.containerWide,
        ]}
        showsVerticalScrollIndicator={false}
      >
        {/* HERO SECTION */}
        <LinearGradient
          colors={['#C8102E', '#991B1B']}
          style={styles.heroCard}
        >
          <View style={styles.heroContent}>
            <View style={{ flex: 1 }}>
              <Text style={styles.heroEyebrow}>
                ONLINE ASSESSMENT
              </Text>

              <Text style={styles.heroTitle}>
                Make Test
              </Text>

              <Text style={styles.heroSubtitle}>
                Attempt MCQ based assessments,
                evaluate your knowledge and track
                your performance with instant result
                feedback.
              </Text>
            </View>

            <View style={styles.heroIcon}>
              <MaterialCommunityIcons
                name="clipboard-check"
                size={42}
                color="#fff"
              />
            </View>
          </View>
        </LinearGradient>

        {/* QUESTION CARD */}
        <View style={styles.questionCard}>
          {/* TOP BAR */}
          <View style={styles.questionHeader}>
            <View style={styles.questionBadge}>
              <Text style={styles.questionBadgeText}>
                Question{' '}
                {String(index + 1).padStart(2, '0')}
              </Text>
            </View>

            <View style={styles.progressBadge}>
              <Text style={styles.progressBadgeText}>
                {index + 1}/
                {sampleQuestions.length}
              </Text>
            </View>
          </View>

          {/* QUESTION */}
          <Text style={styles.questionText}>
            {q.text}
          </Text>

          {/* OPTIONS */}
          <View style={styles.optionsWrapper}>
            {q.options.map((opt, i) => {
              const isSelected = selected === i;

              const isCorrect =
                submitted && i === q.answer;

              const isWrongChoice =
                submitted &&
                isSelected &&
                selected !== q.answer;

              return (
                <Pressable
                  key={i}
                  onPress={() =>
                    !submitted && setSelected(i)
                  }
                  style={[
                    styles.optionCard,

                    isSelected &&
                      styles.optionCardSelected,

                    isCorrect &&
                      styles.optionCardCorrect,

                    isWrongChoice &&
                      styles.optionCardWrong,
                  ]}
                >
                  {/* OPTION ICON */}
                  <View
                    style={[
                      styles.optionCircle,

                      isSelected &&
                        styles.optionCircleSelected,

                      isCorrect &&
                        styles.optionCircleCorrect,

                      isWrongChoice &&
                        styles.optionCircleWrong,
                    ]}
                  >
                    {isCorrect ? (
                      <Ionicons
                        name="checkmark"
                        size={14}
                        color="#fff"
                      />
                    ) : isWrongChoice ? (
                      <Ionicons
                        name="close"
                        size={14}
                        color="#fff"
                      />
                    ) : (
                      <Text
                        style={
                          styles.optionCircleText
                        }
                      >
                        {String.fromCharCode(
                          65 + i
                        )}
                      </Text>
                    )}
                  </View>

                  {/* OPTION TEXT */}
                  <Text
                    style={[
                      styles.optionText,

                      isSelected &&
                        styles.optionTextSelected,

                      isCorrect &&
                        styles.optionTextCorrect,

                      isWrongChoice &&
                        styles.optionTextWrong,
                    ]}
                  >
                    {opt}
                  </Text>
                </Pressable>
              );
            })}
          </View>

          {/* SUBMIT */}
          {!submitted ? (
            <Pressable
              onPress={onSubmit}
              disabled={selected === null}
              style={[
                styles.submitButtonWrapper,
                selected === null &&
                  styles.submitDisabled,
              ]}
            >
              <LinearGradient
                colors={['#C8102E', '#991B1B']}
                style={styles.submitGradient}
              >
                <Ionicons
                  name="paper-plane"
                  size={18}
                  color="#fff"
                />

                <Text style={styles.submitText}>
                  Submit Answer
                </Text>
              </LinearGradient>
            </Pressable>
          ) : (
            <View style={styles.resultWrapper}>
              {/* RESULT */}
              <View
                style={[
                  styles.resultBanner,

                  selected === q.answer
                    ? styles.resultSuccess
                    : styles.resultError,
                ]}
              >
                <Ionicons
                  name={
                    selected === q.answer
                      ? 'checkmark-circle'
                      : 'alert-circle'
                  }
                  size={18}
                  color={
                    selected === q.answer
                      ? '#16A34A'
                      : '#DC2626'
                  }
                />

                <Text style={styles.resultText}>
                  {selected === q.answer
                    ? 'Correct Answer! Excellent work.'
                    : 'Incorrect Answer. Keep practicing.'}
                </Text>
              </View>

              {/* NEXT */}
              {!isLastQuestion ? (
                <Pressable
                  onPress={onNext}
                  style={styles.nextButton}
                >
                  <Text style={styles.nextButtonText}>
                    Next Question
                  </Text>

                  <Ionicons
                    name="arrow-forward"
                    size={16}
                    color="#fff"
                  />
                </Pressable>
              ) : (
                <View style={styles.completeCard}>
                  <Ionicons
                    name="trophy"
                    size={20}
                    color="#F59E0B"
                  />

                  <Text
                    style={styles.completeText}
                  >
                    You have completed this sample
                    test.
                  </Text>
                </View>
              )}
            </View>
          )}
        </View>

        {/* FOOTER NOTE */}
        <View style={styles.noteCard}>
          <Ionicons
            name="information-circle-outline"
            size={18}
            color="#2563EB"
          />

          <Text style={styles.noteText}>
            Test responses are currently stored
            locally for demo purposes. Backend
            integration can be connected next.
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

  questionCard: {
    backgroundColor: 'rgba(255,255,255,0.96)',
    borderRadius: 30,
    padding: 22,

    shadowColor: '#000',
    shadowOpacity: 0.14,
    shadowRadius: 22,
    shadowOffset: {
      width: 0,
      height: 10,
    },

    elevation: 10,
  },

  questionHeader: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    marginBottom: 22,
  },

  questionBadge: {
    backgroundColor: '#FDECEC',
    paddingHorizontal: 16,
    paddingVertical: 10,
    borderRadius: 18,
  },

  questionBadgeText: {
    color: '#C8102E',
    fontWeight: '900',
    fontSize: 13,
  },

  progressBadge: {
    backgroundColor: '#EFF6FF',
    paddingHorizontal: 16,
    paddingVertical: 10,
    borderRadius: 18,
  },

  progressBadgeText: {
    color: '#2563EB',
    fontWeight: '900',
    fontSize: 13,
  },

  questionText: {
    color: '#0F172A',
    fontSize: 26,
    lineHeight: 38,
    fontWeight: '900',
    marginBottom: 24,
  },

  optionsWrapper: {
    marginBottom: 12,
  },

  optionCard: {
    flexDirection: 'row',
    alignItems: 'center',
    backgroundColor: '#F8FAFC',
    borderWidth: 1,
    borderColor: '#E2E8F0',
    borderRadius: 22,
    padding: 16,
    marginBottom: 14,
  },

  optionCardSelected: {
    borderColor: '#2563EB',
    backgroundColor: '#EFF6FF',
  },

  optionCardCorrect: {
    borderColor: '#16A34A',
    backgroundColor: '#ECFDF5',
  },

  optionCardWrong: {
    borderColor: '#DC2626',
    backgroundColor: '#FEF2F2',
  },

  optionCircle: {
    width: 42,
    height: 42,
    borderRadius: 16,
    backgroundColor: '#E2E8F0',
    justifyContent: 'center',
    alignItems: 'center',
    marginRight: 14,
  },

  optionCircleSelected: {
    backgroundColor: '#2563EB',
  },

  optionCircleCorrect: {
    backgroundColor: '#16A34A',
  },

  optionCircleWrong: {
    backgroundColor: '#DC2626',
  },

  optionCircleText: {
    color: '#0F172A',
    fontWeight: '900',
    fontSize: 14,
  },

  optionText: {
    flex: 1,
    color: '#0F172A',
    fontWeight: '700',
    fontSize: 15,
    lineHeight: 24,
  },

  optionTextSelected: {
    color: '#2563EB',
  },

  optionTextCorrect: {
    color: '#16A34A',
  },

  optionTextWrong: {
    color: '#DC2626',
  },

  submitButtonWrapper: {
    marginTop: 12,
    borderRadius: 20,
    overflow: 'hidden',
  },

  submitDisabled: {
    opacity: 0.5,
  },

  submitGradient: {
    flexDirection: 'row',
    justifyContent: 'center',
    alignItems: 'center',
    paddingVertical: 18,
  },

  submitText: {
    color: '#fff',
    fontWeight: '900',
    fontSize: 16,
    marginLeft: 10,
  },

  resultWrapper: {
    marginTop: 18,
  },

  resultBanner: {
    flexDirection: 'row',
    alignItems: 'center',
    borderRadius: 20,
    padding: 16,
  },

  resultSuccess: {
    backgroundColor: '#ECFDF5',
  },

  resultError: {
    backgroundColor: '#FEF2F2',
  },

  resultText: {
    marginLeft: 10,
    fontWeight: '800',
    fontSize: 14,
    color: '#0F172A',
    flex: 1,
  },

  nextButton: {
    marginTop: 18,
    backgroundColor: '#003B70',
    borderRadius: 18,
    paddingVertical: 16,
    flexDirection: 'row',
    justifyContent: 'center',
    alignItems: 'center',
  },

  nextButtonText: {
    color: '#fff',
    fontWeight: '900',
    fontSize: 15,
    marginRight: 8,
  },

  completeCard: {
    marginTop: 18,
    backgroundColor: '#FFF7ED',
    borderRadius: 18,
    padding: 16,
    flexDirection: 'row',
    alignItems: 'center',
  },

  completeText: {
    marginLeft: 10,
    color: '#9A3412',
    fontWeight: '800',
    fontSize: 14,
  },

  noteCard: {
    marginTop: 18,
    backgroundColor: 'rgba(255,255,255,0.96)',
    borderRadius: 24,
    padding: 18,
    flexDirection: 'row',

    shadowColor: '#000',
    shadowOpacity: 0.12,
    shadowRadius: 18,
    shadowOffset: {
      width: 0,
      height: 8,
    },

    elevation: 8,
  },

  noteText: {
    marginLeft: 10,
    flex: 1,
    color: '#475569',
    lineHeight: 22,
    fontSize: 13,
    fontWeight: '600',
  },
});