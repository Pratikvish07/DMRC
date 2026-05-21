import * as FileSystem from 'expo-file-system/legacy';
import * as ImagePicker from 'expo-image-picker';
import { Platform } from 'react-native';

export type AssignmentItem = {
  id: string;
  course: string;
  batch: string;
  subject: string;
  title: string;
  due: string;
};

export type PickedAnswer = {
  name: string;
  uri: string;
  sizeLabel: string;
};

export const sampleAssignments: AssignmentItem[] = [
  {
    id: 'a1',
    course: 'Professional Training',
    batch: 'Batch 12',
    subject: 'Project Management',
    title: 'Assignment 1: Plan',
    due: '2026-06-10',
  },
  {
    id: 'a2',
    course: 'Design Thinking',
    batch: 'Batch 12',
    subject: 'UX Basics',
    title: 'Assignment 2: User Interview',
    due: '2026-06-12',
  },
];

export async function downloadAssignmentBrief(assignment: AssignmentItem) {
  const fileName = `${slugify(assignment.title)}.txt`;
  const contents = [
    'DMRC LMS Assignment Brief',
    '',
    `Title: ${assignment.title}`,
    `Course: ${assignment.course}`,
    `Batch: ${assignment.batch}`,
    `Subject: ${assignment.subject}`,
    `Due Date: ${assignment.due}`,
    '',
    'Instructions:',
    '1. Review the assignment scope carefully.',
    '2. Prepare your answer and supporting files.',
    '3. Upload your final response from the student portal.',
  ].join('\n');

  if (Platform.OS === 'web' && typeof document !== 'undefined') {
    const blob = new Blob([contents], { type: 'text/plain;charset=utf-8' });
    const blobUrl = URL.createObjectURL(blob);
    const link = document.createElement('a');

    link.href = blobUrl;
    link.download = fileName;
    document.body.appendChild(link);
    link.click();
    document.body.removeChild(link);
    window.setTimeout(() => URL.revokeObjectURL(blobUrl), 1000);

    return {
      fileName,
      message: `${fileName} download started in your browser.`,
    };
  }

  const targetUri = `${FileSystem.documentDirectory ?? ''}${fileName}`;

  if (!targetUri) {
    throw new Error('File storage is not available on this device.');
  }

  await FileSystem.writeAsStringAsync(targetUri, contents, {
    encoding: FileSystem.EncodingType.UTF8,
  });

  return {
    fileName,
    uri: targetUri,
    message: `Saved ${fileName} to app storage.`,
  };
}

export async function pickAssignmentAnswer(): Promise<PickedAnswer | null> {
  if (Platform.OS === 'web') {
    return pickFileOnWeb();
  }

  const permission = await ImagePicker.requestMediaLibraryPermissionsAsync();
  if (!permission.granted) {
    throw new Error('Media library permission is required to upload an answer.');
  }

  const picked = await ImagePicker.launchImageLibraryAsync({
    mediaTypes: ['images', 'videos'],
    allowsMultipleSelection: false,
    quality: 1,
  });

  if (picked.canceled || !picked.assets?.length) {
    return null;
  }

  const asset = picked.assets[0];

  return {
    name: asset.fileName || `selected-${Date.now()}`,
    uri: asset.uri,
    sizeLabel: formatFileSize(asset.fileSize ?? 0),
  };
}

function pickFileOnWeb(): Promise<PickedAnswer | null> {
  return new Promise((resolve, reject) => {
    if (typeof document === 'undefined') {
      resolve(null);
      return;
    }

    const input = document.createElement('input');
    input.type = 'file';
    input.accept = '.pdf,.doc,.docx,.txt,image/*,application/pdf,text/plain';
    input.style.display = 'none';
    let cleanedUp = false;

    const cleanup = () => {
      if (cleanedUp) {
        return;
      }
      cleanedUp = true;

      if (document.body.contains(input)) {
        document.body.removeChild(input);
      }
    };

    input.addEventListener('change', () => {
      const selectedFile = input.files?.[0];
      cleanup();

      if (!selectedFile) {
        resolve(null);
        return;
      }

      resolve({
        name: selectedFile.name,
        uri: URL.createObjectURL(selectedFile),
        sizeLabel: formatFileSize(selectedFile.size),
      });
    });

    input.addEventListener('error', () => {
      cleanup();
      reject(new Error('Unable to open the file picker.'));
    });

    document.body.appendChild(input);
    input.click();
  });
}

function slugify(value: string) {
  return value
    .toLowerCase()
    .replace(/[^a-z0-9]+/g, '-')
    .replace(/(^-|-$)/g, '');
}

function formatFileSize(size: number) {
  if (!size) {
    return '0 KB';
  }

  if (size < 1024 * 1024) {
    return `${Math.max(1, Math.round(size / 1024))} KB`;
  }

  return `${(size / (1024 * 1024)).toFixed(1)} MB`;
}
