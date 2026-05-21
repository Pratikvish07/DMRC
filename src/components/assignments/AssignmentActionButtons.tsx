import React, { useState } from 'react';
import { Alert, Pressable, StyleSheet, Text, View } from 'react-native';
import { Ionicons } from '@expo/vector-icons';
import { AppColors } from '@/constants/colors';
import { AssignmentItem, PickedAnswer, downloadAssignmentBrief, pickAssignmentAnswer } from '@/services/assignments';

type AssignmentActionButtonsProps = {
  assignment: AssignmentItem;
  accent?: string;
};

export function AssignmentActionButtons({
  assignment,
  accent = AppColors.cyan,
}: AssignmentActionButtonsProps) {
  const [isDownloading, setIsDownloading] = useState(false);
  const [isUploading, setIsUploading] = useState(false);
  const [uploadedAnswer, setUploadedAnswer] = useState<PickedAnswer | null>(null);

  const handleDownload = async () => {
    try {
      setIsDownloading(true);
      const result = await downloadAssignmentBrief(assignment);
      Alert.alert('Download ready', result.message);
    } catch (error) {
      const message = error instanceof Error ? error.message : 'Unable to download the assignment right now.';
      Alert.alert('Download failed', message);
    } finally {
      setIsDownloading(false);
    }
  };

  const handleUpload = async () => {
    try {
      setIsUploading(true);
      const selected = await pickAssignmentAnswer();

      if (!selected) {
        return;
      }

      setUploadedAnswer(selected);
      Alert.alert('Answer attached', `${selected.name} selected successfully.`);
    } catch (error) {
      const message = error instanceof Error ? error.message : 'Unable to select a file right now.';
      Alert.alert('Upload failed', message);
    } finally {
      setIsUploading(false);
    }
  };

  return (
    <View style={styles.wrap}>
      <View style={styles.row}>
        <Pressable
          style={[styles.button, styles.downloadButton]}
          disabled={isDownloading}
          onPress={handleDownload}
        >
          <Ionicons name="download-outline" size={16} color={AppColors.cyan} />
          <Text style={styles.downloadText}>{isDownloading ? 'Downloading...' : 'Download'}</Text>
        </Pressable>

        <Pressable
          style={[styles.button, styles.uploadButton, { borderColor: `${accent}66` }]}
          disabled={isUploading}
          onPress={handleUpload}
        >
          <Ionicons name="cloud-upload-outline" size={16} color={accent} />
          <Text style={[styles.uploadText, { color: accent }]}>
            {isUploading ? 'Selecting...' : uploadedAnswer ? 'Replace File' : 'Upload Answer'}
          </Text>
        </Pressable>
      </View>

      {uploadedAnswer ? (
        <View style={styles.attachmentPill}>
          <Ionicons name="document-text-outline" size={14} color={AppColors.accentGreen} />
          <Text numberOfLines={1} style={styles.attachmentText}>
            {uploadedAnswer.name}
          </Text>
          <Text style={styles.attachmentMeta}>{uploadedAnswer.sizeLabel}</Text>
        </View>
      ) : null}
    </View>
  );
}

const styles = StyleSheet.create({
  wrap: {
    marginTop: 14,
  },
  row: {
    flexDirection: 'row',
    flexWrap: 'wrap',
    gap: 10,
  },
  button: {
    minHeight: 42,
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'center',
    paddingHorizontal: 14,
    borderRadius: 14,
    borderWidth: 1,
  },
  downloadButton: {
    borderColor: 'rgba(86,221,249,0.35)',
    backgroundColor: 'rgba(86,221,249,0.08)',
  },
  uploadButton: {
    backgroundColor: 'rgba(255,255,255,0.04)',
  },
  downloadText: {
    color: AppColors.cyan,
    fontWeight: '700',
    marginLeft: 8,
  },
  uploadText: {
    fontWeight: '700',
    marginLeft: 8,
  },
  attachmentPill: {
    marginTop: 10,
    flexDirection: 'row',
    alignItems: 'center',
    paddingHorizontal: 12,
    paddingVertical: 10,
    borderRadius: 12,
    backgroundColor: 'rgba(16,185,129,0.12)',
    borderWidth: 1,
    borderColor: 'rgba(16,185,129,0.22)',
  },
  attachmentText: {
    flex: 1,
    color: AppColors.white,
    fontSize: 12,
    fontWeight: '700',
    marginLeft: 8,
    marginRight: 8,
  },
  attachmentMeta: {
    color: AppColors.gray100,
    fontSize: 11,
  },
});
