import React from 'react';
import {
  View, Text, StyleSheet, TouchableOpacity,
  SafeAreaView, ScrollView, Alert
} from 'react-native';

const priorityColor = { Alta: '#FF4757', Média: '#FFA502', Baixa: '#2ED573' };
const categoryEmoji = { Trabalho: '💼', Estudo: '📚', Pessoal: '🏠' };

export default function TaskDetailScreen({ navigate, task, completeTask, deleteTask }) {
  if (!task) {
    return (
      <SafeAreaView style={styles.container}>
        <Text style={{ color: '#FFF', textAlign: 'center', marginTop: 40 }}>Tarefa não encontrada.</Text>
      </SafeAreaView>
    );
  }

  const handleDelete = () => {
    Alert.alert(
      'Excluir Tarefa',
      'Tem certeza que deseja excluir esta tarefa?',
      [
        { text: 'Cancelar', style: 'cancel' },
        {
          text: 'Excluir', style: 'destructive',
          onPress: () => { deleteTask(task.id); navigate('Home'); }
        }
      ]
    );
  };

  const createdDate = new Date(task.createdAt).toLocaleDateString('pt-BR', {
    day: '2-digit', month: 'long', year: 'numeric'
  });

  return (
    <SafeAreaView style={styles.container}>
      {/* Header */}
      <View style={styles.header}>
        <TouchableOpacity onPress={() => navigate('Home')} style={styles.backBtn}>
          <Text style={styles.backArrow}>←</Text>
        </TouchableOpacity>
        <Text style={styles.headerTitle}>Detalhes</Text>
        <TouchableOpacity
          style={styles.editBtn}
          onPress={() => navigate('AddTask', { task })}
        >
          <Text style={styles.editIcon}>✏️</Text>
        </TouchableOpacity>
      </View>

      <ScrollView contentContainerStyle={styles.content}>
        {/* Status Banner */}
        <View style={[styles.statusBanner, task.completed ? styles.bannerDone : styles.bannerPending]}>
          <Text style={styles.statusText}>
            {task.completed ? '✅ Concluída' : '⏳ Pendente'}
          </Text>
        </View>

        {/* Title */}
        <Text style={styles.taskTitle}>{task.title}</Text>

        {/* Description */}
        <View style={styles.section}>
          <Text style={styles.sectionLabel}>📝 Descrição</Text>
          <Text style={styles.sectionValue}>
            {task.description || 'Sem descrição adicionada.'}
          </Text>
        </View>

        {/* Info Grid */}
        <View style={styles.infoGrid}>
          <View style={styles.infoCard}>
            <Text style={styles.infoLabel}>Categoria</Text>
            <Text style={styles.infoValue}>
              {categoryEmoji[task.category] || '📌'} {task.category}
            </Text>
          </View>
          <View style={styles.infoCard}>
            <Text style={styles.infoLabel}>Prioridade</Text>
            <Text style={[styles.infoValue, { color: priorityColor[task.priority] }]}>
              ⚡ {task.priority}
            </Text>
          </View>
          <View style={styles.infoCard}>
            <Text style={styles.infoLabel}>Criada em</Text>
            <Text style={styles.infoValue}>📅 {createdDate}</Text>
          </View>
          <View style={styles.infoCard}>
            <Text style={styles.infoLabel}>ID</Text>
            <Text style={styles.infoValue}>#{task.id}</Text>
          </View>
        </View>

        {/* Priority Bar */}
        <View style={styles.prioritySection}>
          <Text style={styles.sectionLabel}>Nível de Prioridade</Text>
          <View style={styles.priorityBar}>
            <View style={[
              styles.priorityFill,
              {
                width: task.priority === 'Alta' ? '100%' : task.priority === 'Média' ? '60%' : '30%',
                backgroundColor: priorityColor[task.priority]
              }
            ]} />
          </View>
        </View>

        {/* Actions */}
        <TouchableOpacity
          style={[styles.actionBtn, task.completed ? styles.actionUndo : styles.actionComplete]}
          onPress={() => { completeTask(task.id); navigate('Home'); }}
        >
          <Text style={styles.actionBtnText}>
            {task.completed ? '↩️ Marcar como Pendente' : '✅ Marcar como Concluída'}
          </Text>
        </TouchableOpacity>

        <TouchableOpacity style={styles.deleteBtn} onPress={handleDelete}>
          <Text style={styles.deleteBtnText}>🗑️ Excluir Tarefa</Text>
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
  editBtn: { width: 40, height: 40, borderRadius: 20, backgroundColor: '#16213E', justifyContent: 'center', alignItems: 'center' },
  editIcon: { fontSize: 18 },
  content: { paddingHorizontal: 20, paddingBottom: 40 },
  statusBanner: { borderRadius: 12, padding: 12, alignItems: 'center', marginBottom: 20 },
  bannerPending: { backgroundColor: '#FFA50222' },
  bannerDone: { backgroundColor: '#2ED57322' },
  statusText: { fontSize: 15, fontWeight: '700', color: '#FFF' },
  taskTitle: { fontSize: 24, fontWeight: '800', color: '#FFF', marginBottom: 20, lineHeight: 32 },
  section: { backgroundColor: '#16213E', borderRadius: 16, padding: 18, marginBottom: 16 },
  sectionLabel: { color: '#A0A0B0', fontSize: 12, fontWeight: '700', textTransform: 'uppercase', marginBottom: 8 },
  sectionValue: { color: '#DDD', fontSize: 15, lineHeight: 22 },
  infoGrid: { flexDirection: 'row', flexWrap: 'wrap', gap: 12, marginBottom: 16 },
  infoCard: { flex: 1, minWidth: '45%', backgroundColor: '#16213E', borderRadius: 14, padding: 14 },
  infoLabel: { color: '#888', fontSize: 11, fontWeight: '700', textTransform: 'uppercase', marginBottom: 6 },
  infoValue: { color: '#FFF', fontSize: 14, fontWeight: '600' },
  prioritySection: { backgroundColor: '#16213E', borderRadius: 16, padding: 18, marginBottom: 16 },
  priorityBar: { height: 8, backgroundColor: '#2A2A4A', borderRadius: 4, marginTop: 10, overflow: 'hidden' },
  priorityFill: { height: '100%', borderRadius: 4 },
  actionBtn: { borderRadius: 16, paddingVertical: 16, alignItems: 'center', marginBottom: 12 },
  actionComplete: { backgroundColor: '#2ED573' },
  actionUndo: { backgroundColor: '#FFA502' },
  actionBtnText: { color: '#FFF', fontSize: 16, fontWeight: '700' },
  deleteBtn: { borderRadius: 16, paddingVertical: 16, alignItems: 'center', backgroundColor: '#FF475722', borderWidth: 1, borderColor: '#FF4757' },
  deleteBtnText: { color: '#FF4757', fontSize: 16, fontWeight: '700' },
});
