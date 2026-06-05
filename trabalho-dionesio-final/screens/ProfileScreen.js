import React, { useState } from 'react';
import {
  View, Text, StyleSheet, TouchableOpacity,
  SafeAreaView, ScrollView, Alert, TextInput
} from 'react-native';

export default function ProfileScreen({ navigate, tasks }) {
  const [name, setName] = useState('Estudante');
  const [editingName, setEditingName] = useState(false);
  const [tempName, setTempName] = useState(name);

  const completed = tasks.filter(t => t.completed).length;
  const pending = tasks.filter(t => !t.completed).length;
  const total = tasks.length;
  const rate = total > 0 ? Math.round((completed / total) * 100) : 0;

  const highPriority = tasks.filter(t => t.priority === 'Alta' && !t.completed).length;

  const categoryStats = ['Trabalho', 'Estudo', 'Pessoal'].map(cat => ({
    cat,
    count: tasks.filter(t => t.category === cat).length,
    done: tasks.filter(t => t.category === cat && t.completed).length,
  }));

  const catEmoji = { Trabalho: '💼', Estudo: '📚', Pessoal: '🏠' };

  const saveName = () => {
    if (tempName.trim()) setName(tempName.trim());
    setEditingName(false);
  };

  const handleAbout = () => {
    Alert.alert(
      'Sobre o TaskMaster',
      'TaskMaster v1.0\nGerenciador de Tarefas pessoais.\n\nDesenvolvido com React Native e Expo.',
      [{ text: 'OK' }]
    );
  };

  return (
    <SafeAreaView style={styles.container}>
      {/* Header */}
      <View style={styles.header}>
        <TouchableOpacity onPress={() => navigate('Home')} style={styles.backBtn}>
          <Text style={styles.backArrow}>←</Text>
        </TouchableOpacity>
        <Text style={styles.headerTitle}>Perfil</Text>
        <View style={{ width: 40 }} />
      </View>

      <ScrollView contentContainerStyle={styles.content}>
        {/* Avatar & Name */}
        <View style={styles.profileCard}>
          <View style={styles.avatar}>
            <Text style={styles.avatarText}>{name[0]?.toUpperCase()}</Text>
          </View>
          {editingName ? (
            <View style={styles.nameEditRow}>
              <TextInput
                style={styles.nameInput}
                value={tempName}
                onChangeText={setTempName}
                autoFocus
                maxLength={24}
              />
              <TouchableOpacity onPress={saveName} style={styles.saveNameBtn}>
                <Text style={styles.saveNameText}>✓</Text>
              </TouchableOpacity>
            </View>
          ) : (
            <TouchableOpacity onPress={() => { setTempName(name); setEditingName(true); }}>
              <Text style={styles.profileName}>{name} ✏️</Text>
            </TouchableOpacity>
          )}
          <Text style={styles.profileSub}>{total} tarefas cadastradas</Text>
        </View>

        {/* Stats Row */}
        <View style={styles.statsRow}>
          {[
            { label: 'Total', value: total, color: '#A0A0FF' },
            { label: 'Feitas', value: completed, color: '#2ED573' },
            { label: 'Pendentes', value: pending, color: '#FFA502' },
            { label: 'Alta Prio.', value: highPriority, color: '#FF4757' },
          ].map(s => (
            <View key={s.label} style={styles.statCard}>
              <Text style={[styles.statNumber, { color: s.color }]}>{s.value}</Text>
              <Text style={styles.statLabel}>{s.label}</Text>
            </View>
          ))}
        </View>

        {/* Completion Rate */}
        <View style={styles.rateCard}>
          <View style={styles.rateHeader}>
            <Text style={styles.rateTitle}>Taxa de Conclusão</Text>
            <Text style={styles.ratePercent}>{rate}%</Text>
          </View>
          <View style={styles.rateBar}>
            <View style={[styles.rateFill, { width: `${rate}%` }]} />
          </View>
          <Text style={styles.rateHint}>
            {rate >= 75 ? '🔥 Ótimo desempenho!' : rate >= 40 ? '💪 Continue assim!' : '🚀 Vamos lá!'}
          </Text>
        </View>

        {/* Category Breakdown */}
        <Text style={styles.sectionTitle}>Por Categoria</Text>
        {categoryStats.map(({ cat, count, done }) => (
          <View key={cat} style={styles.catCard}>
            <Text style={styles.catEmoji}>{catEmoji[cat]}</Text>
            <View style={{ flex: 1 }}>
              <View style={styles.catRow}>
                <Text style={styles.catName}>{cat}</Text>
                <Text style={styles.catCount}>{done}/{count}</Text>
              </View>
              <View style={styles.catBar}>
                <View style={[
                  styles.catFill,
                  { width: count > 0 ? `${(done / count) * 100}%` : '0%' }
                ]} />
              </View>
            </View>
          </View>
        ))}

        {/* About Button */}
        <TouchableOpacity style={styles.aboutBtn} onPress={handleAbout}>
          <Text style={styles.aboutText}>ℹ️  Sobre o App</Text>
        </TouchableOpacity>
      </ScrollView>
    </SafeAreaView>
  );
}

const styles = StyleSheet.create({
  container: { flex: 1, backgroundColor: '#1A1A2E' },
  header: { flexDirection: 'row', alignItems: 'center', justifyContent: 'space-between', paddingHorizontal: 20, paddingVertical: 16 },
  backBtn: { width: 40, height: 40, borderRadius: 20, backgroundColor: '#16213E', justifyContent: 'center', alignItems: 'center' },
  backArrow: { color: '#FFF', fontSize: 20, fontWeight: 'bold' },
  headerTitle: { color: '#FFF', fontSize: 20, fontWeight: '700' },
  content: { paddingHorizontal: 20, paddingBottom: 40 },
  profileCard: { alignItems: 'center', backgroundColor: '#16213E', borderRadius: 20, padding: 28, marginBottom: 16 },
  avatar: { width: 72, height: 72, borderRadius: 36, backgroundColor: '#E94560', justifyContent: 'center', alignItems: 'center', marginBottom: 14 },
  avatarText: { fontSize: 30, fontWeight: '800', color: '#FFF' },
  profileName: { fontSize: 20, fontWeight: '700', color: '#FFF', marginBottom: 4 },
  profileSub: { fontSize: 13, color: '#888' },
  nameEditRow: { flexDirection: 'row', alignItems: 'center', gap: 8, marginBottom: 4 },
  nameInput: { backgroundColor: '#1A1A2E', color: '#FFF', fontSize: 18, fontWeight: '700', borderRadius: 10, paddingHorizontal: 12, paddingVertical: 6, minWidth: 140 },
  saveNameBtn: { backgroundColor: '#2ED573', borderRadius: 10, paddingHorizontal: 14, paddingVertical: 8 },
  saveNameText: { color: '#FFF', fontSize: 16, fontWeight: '700' },
  statsRow: { flexDirection: 'row', gap: 10, marginBottom: 16 },
  statCard: { flex: 1, backgroundColor: '#16213E', borderRadius: 14, padding: 14, alignItems: 'center' },
  statNumber: { fontSize: 22, fontWeight: '800' },
  statLabel: { fontSize: 10, color: '#888', marginTop: 4, textAlign: 'center' },
  rateCard: { backgroundColor: '#16213E', borderRadius: 16, padding: 18, marginBottom: 20 },
  rateHeader: { flexDirection: 'row', justifyContent: 'space-between', marginBottom: 12 },
  rateTitle: { color: '#FFF', fontSize: 15, fontWeight: '700' },
  ratePercent: { color: '#E94560', fontSize: 18, fontWeight: '800' },
  rateBar: { height: 10, backgroundColor: '#2A2A4A', borderRadius: 5, overflow: 'hidden', marginBottom: 10 },
  rateFill: { height: '100%', backgroundColor: '#E94560', borderRadius: 5 },
  rateHint: { color: '#888', fontSize: 13 },
  sectionTitle: { color: '#A0A0B0', fontSize: 12, fontWeight: '700', textTransform: 'uppercase', marginBottom: 10 },
  catCard: { flexDirection: 'row', alignItems: 'center', backgroundColor: '#16213E', borderRadius: 14, padding: 14, marginBottom: 10, gap: 12 },
  catEmoji: { fontSize: 22 },
  catRow: { flexDirection: 'row', justifyContent: 'space-between', marginBottom: 8 },
  catName: { color: '#FFF', fontSize: 14, fontWeight: '600' },
  catCount: { color: '#888', fontSize: 13 },
  catBar: { height: 6, backgroundColor: '#2A2A4A', borderRadius: 3, overflow: 'hidden' },
  catFill: { height: '100%', backgroundColor: '#A0A0FF', borderRadius: 3 },
  aboutBtn: { marginTop: 16, backgroundColor: '#16213E', borderRadius: 14, paddingVertical: 16, alignItems: 'center' },
  aboutText: { color: '#A0A0B0', fontSize: 15, fontWeight: '600' },
});
