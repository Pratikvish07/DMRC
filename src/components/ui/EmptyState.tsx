import { View, Text, Pressable } from 'react-native';
import React from 'react';

type EmptyStateProps = {
  title: string;
  description: string;
  actionLabel?: string;
  onAction?: () => void;
};

export function EmptyState({ title, description, actionLabel, onAction }: EmptyStateProps) {
  return (
    <View style={{ padding: 28, borderRadius: 24, backgroundColor: 'rgba(255,255,255,0.12)', borderColor: 'rgba(255,255,255,0.18)', borderWidth: 1, alignItems: 'center' }}>
      <Text style={{ color: '#F8FAFC', fontSize: 18, fontWeight: '700', textAlign: 'center', marginBottom: 12 }}>{title}</Text>
      <Text style={{ color: '#CBD5E1', textAlign: 'center', marginBottom: 20 }}>{description}</Text>
      {actionLabel && onAction ? (
        <Pressable onPress={onAction} style={{ paddingVertical: 12, paddingHorizontal: 22, backgroundColor: '#208AEF', borderRadius: 16 }}>
          <Text style={{ color: '#fff', fontWeight: '700' }}>{actionLabel}</Text>
        </Pressable>
      ) : null}
    </View>
  );
}
