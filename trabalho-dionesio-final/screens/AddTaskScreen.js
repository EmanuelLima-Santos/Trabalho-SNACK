import React, { useState } from 'react';
import {
  View, Text, StyleSheet, TextInput, TouchableOpacity,
  SafeAreaView, ScrollView, Alert
} from 'react-native';

const CATEGORIES = ['Trabalho', 'Estudo', 'Pessoal'];
const PRIORITIES = ['Alta', 'Média', 'Baixa'];
const priorityColor = { Alta: '#FF4757', Média: '#FFA502', Baixa: '#2ED573' };

export default function AddTaskScreen({ navigate, addTask, task, editTask }) {
  const isEditing = !!task;
  const [title, setTitle] = useState(task?.title || '');
  const [description, setDescription] = useState(task?.description || '');
  const [category, setCategory] = useState(task?.category || 'Trabalho');
  const [priority, setPriority] = useState(task?.priority || 'Média');

  const handleSave = () => {
    if (!title.trim()) {
      Alert.alert('Atenção', 'O título da tarefa é obrigatório!');
      return;
    }
    if (isEditing) {
      editTask({ ...task, title: title.trim(), description: description.trim(), category, priority });
    } else {
      addTask({ title: title.trim(), description: description.trim(), category, priority });
    }
    navigate('Home');
  };

  return (
    <SafeAreaView style={styles.container}>
      {/* Header */}
      <View style={styles.header}>
        <TouchableOpacity onPress={() => navigate('Home')} style={styles.backBtn}>
          <Text style={styles.backArrow}>←</Text>
        </TouchableOpacity>
        <Text style={styles.headerTitle}>{isEditing ? 'Editar Tarefa' : 'Nova Tarefa'}</Text>
        <View style={{ width: 40 }} />
      </View>

      <ScrollView contentContainerStyle={styles.content}>
        {/* Title */}
        <Text style={styles.label}>Título *</Text>
        <TextInput
          style={styles.input}
          placeholder="Ex: Estudar para a prova..."
          placeholderTextColor="#555"
          value={title}
          onChangeText={setTitle}
          maxLength={60}
        />

        {/* Description */}
        <Text style={styles.label}>Descrição</Text>
        <TextInput
          style={[styles.input, styles.textArea]}
          placeholder="Adicione detalhes da tarefa..."
          placeholderTextColor="#555"
          value={description}
          onChangeText={setDescription}
          multiline
          numberOfLines={4}
          textAlignVertical="top"
        />

        {/* Category */}
        <Text style={styles.label}>Categoria</Text>
        <View style={styles.optionsRow}>
          {CATEGORIES.map(cat => (
            <TouchableOpacity
              key={cat}
              style={[styles.optionBtn, category === cat && styles.optionBtnActive]}
              onPress={() => setCategory(cat)}
            >
              <Text style={[styles.optionText, category === cat && styles.optionTextActive]}>{cat}</Text>
            </TouchableOpacity>
          ))}
        </View>

        {/* Priority */}
        <Text style={styles.label}>Prioridade</Text>
        <View style={styles.optionsRow}>
          {PRIORITIES.map(p => (
            <TouchableOpacity
              key={p}
              style={[
                styles.priorityBtn,
                priority === p && { backgroundColor: priorityColor[p] + '33', borderColor: priorityColor[p] }
              ]}
              onPress={() => setPriority(p)}
            >
              <View style={[styles.priorityDot, { backgroundColor: priorityColor[p] }]} />
              <Text style={[styles.priorityBtnText, priority === p && { color: priorityColor[p] }]}>{p}</Text>
            </TouchableOpacity>
          ))}
        </View>

        {/* Summary Card */}
        <View style={styles.summaryCard}>
          <Text style={styles.summaryTitle}>Resumo</Text>
          <Text style={styles.summaryItem}>📌 {title || '(sem título)'}</Text>
          <Text style={styles.summaryItem}>🏷️ {category}  •  ⚡ {priority}</Text>
        </View>

        {/* Save Button */}
        <TouchableOpacity style={styles.saveBtn} onPress={handleSave}>
          <Text style={styles.saveBtnText}>{isEditing ? '💾 Salvar Alterações' : '✅ Criar Tarefa'}</Text>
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
  label: { color: '#A0A0B0', fontSize: 13, fontWeight: '600', marginTop: 20, marginBottom: 8, textTransform: 'uppercase', letterSpacing: 0.8 },
  input: { backgroundColor: '#16213E', borderRadius: 14, color: '#FFF', fontSize: 15, paddingHorizontal: 16, paddingVertical: 14, borderWidth: 1, borderColor: '#2A2A4A' },
  textArea: { height: 100, paddingTop: 14 },
  optionsRow: { flexDirection: 'row', flexWrap: 'wrap', gap: 10 },
  optionBtn: { paddingHorizontal: 18, paddingVertical: 10, borderRadius: 12, backgroundColor: '#16213E', borderWidth: 1, borderColor: '#2A2A4A' },
  optionBtnActive: { backgroundColor: '#E94560', borderColor: '#E94560' },
  optionText: { color: '#888', fontSize: 14, fontWeight: '600' },
  optionTextActive: { color: '#FFF' },
  priorityBtn: { flexDirection: 'row', alignItems: 'center', paddingHorizontal: 18, paddingVertical: 10, borderRadius: 12, backgroundColor: '#16213E', borderWidth: 1, borderColor: '#2A2A4A', gap: 6 },
  priorityDot: { width: 8, height: 8, borderRadius: 4 },
  priorityBtnText: { color: '#888', fontSize: 14, fontWeight: '600' },
  summaryCard: { marginTop: 24, backgroundColor: '#16213E', borderRadius: 16, padding: 18, borderLeftWidth: 4, borderLeftColor: '#E94560' },
  summaryTitle: { color: '#E94560', fontSize: 12, fontWeight: '700', textTransform: 'uppercase', marginBottom: 10 },
  summaryItem: { color: '#CCC', fontSize: 14, marginBottom: 5 },
  saveBtn: { marginTop: 24, backgroundColor: '#E94560', borderRadius: 16, paddingVertical: 16, alignItems: 'center' },
  saveBtnText: { color: '#FFF', fontSize: 16, fontWeight: '700' },
});
