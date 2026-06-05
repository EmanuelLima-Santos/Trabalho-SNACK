import React from 'react';
import {
  View, Text, StyleSheet, FlatList, TouchableOpacity,
  SafeAreaView, Alert
} from 'react-native';

const priorityColor = { Alta: '#FF4757', Média: '#FFA502', Baixa: '#2ED573' };

export default function CompletedScreen({ navigate, tasks, completeTask, deleteTask }) {
  const completedTasks = tasks.filter(t => t.completed);

  const handleClearAll = () => {
    if (completedTasks.length === 0) return;
    Alert.alert(
      'Limpar Concluídas',
      'Deseja excluir todas as tarefas concluídas?',
      [
        { text: 'Cancelar', style: 'cancel' },
        {
          text: 'Limpar', style: 'destructive',
          onPress: () => completedTasks.forEach(t => deleteTask(t.id))
        }
      ]
    );
  };

  return (
    <SafeAreaView style={styles.container}>
      {/* Header */}
      <View style={styles.header}>
        <TouchableOpacity onPress={() => navigate('Home')} style={styles.backBtn}>
          <Text style={styles.backArrow}>←</Text>
        </TouchableOpacity>
        <Text style={styles.headerTitle}>Concluídas</Text>
        <TouchableOpacity onPress={handleClearAll}>
          <Text style={styles.clearText}>Limpar</Text>
        </TouchableOpacity>
      </View>

      {/* Stats Card */}
      <View style={styles.statsCard}>
        <View style={styles.statItem}>
          <Text style={styles.statNumber}>{completedTasks.length}</Text>
          <Text style={styles.statLabel}>Concluídas</Text>
        </View>
        <View style={styles.statDivider} />
        <View style={styles.statItem}>
          <Text style={styles.statNumber}>{tasks.filter(t => !t.completed).length}</Text>
          <Text style={styles.statLabel}>Pendentes</Text>
        </View>
        <View style={styles.statDivider} />
        <View style={styles.statItem}>
          <Text style={styles.statNumber}>
            {tasks.length > 0 ? Math.round((completedTasks.length / tasks.length) * 100) : 0}%
          </Text>
          <Text style={styles.statLabel}>Taxa</Text>
        </View>
      </View>

      {/* Progress Bar */}
      <View style={styles.progressContainer}>
        <Text style={styles.progressLabel}>Progresso geral</Text>
        <View style={styles.progressBar}>
          <View
            style={[
              styles.progressFill,
              { width: `${tasks.length > 0 ? (completedTasks.length / tasks.length) * 100 : 0}%` }
            ]}
          />
        </View>
      </View>

      {/* List */}
      <FlatList
        data={completedTasks}
        keyExtractor={item => item.id}
        contentContainerStyle={{ paddingHorizontal: 20, paddingBottom: 30 }}
        ListEmptyComponent={
          <View style={styles.emptyContainer}>
            <Text style={styles.emptyIcon}>🎯</Text>
            <Text style={styles.emptyText}>Nenhuma tarefa concluída ainda.</Text>
            <Text style={styles.emptySubtext}>Conclua suas tarefas para vê-las aqui!</Text>
          </View>
        }
        renderItem={({ item }) => (
          <View style={styles.card}>
            <View style={styles.cardLeft}>
              <View style={styles.checkboxDone}>
                <Text style={styles.checkmark}>✓</Text>
              </View>
              <View style={{ flex: 1 }}>
                <Text style={styles.cardTitle}>{item.title}</Text>
                {item.description ? (
                  <Text style={styles.cardDesc} numberOfLines={1}>{item.description}</Text>
                ) : null}
                <View style={styles.cardMeta}>
                  <View style={[styles.priorityBadge, { backgroundColor: priorityColor[item.priority] + '33' }]}>
                    <Text style={[styles.priorityText, { color: priorityColor[item.priority] }]}>
                      {item.priority}
                    </Text>
                  </View>
                  <Text style={styles.categoryTag}>{item.category}</Text>
                </View>
              </View>
            </View>
            <View style={styles.cardActions}>
              <TouchableOpacity onPress={() => completeTask(item.id)} style={styles.undoBtn}>
                <Text style={styles.undoIcon}>↩️</Text>
              </TouchableOpacity>
              <TouchableOpacity onPress={() => deleteTask(item.id)} style={styles.deleteBtn}>
                <Text style={styles.deleteIcon}>🗑️</Text>
              </TouchableOpacity>
            </View>
          </View>
        )}
      />
    </SafeAreaView>
  );
}

const styles = StyleSheet.create({
  container: { flex: 1, backgroundColor: '#1A1A2E' },
  header: { flexDirection: 'row', alignItems: 'center', justifyContent: 'space-between', paddingHorizontal: 20, paddingVertical: 16 },
  backBtn: { width: 40, height: 40, borderRadius: 20, backgroundColor: '#16213E', justifyContent: 'center', alignItems: 'center' },
  backArrow: { color: '#FFF', fontSize: 20, fontWeight: 'bold' },
  headerTitle: { color: '#FFF', fontSize: 20, fontWeight: '700' },
  clearText: { color: '#FF4757', fontSize: 14, fontWeight: '600' },
  statsCard: { flexDirection: 'row', backgroundColor: '#16213E', marginHorizontal: 20, borderRadius: 18, padding: 20, marginBottom: 16, alignItems: 'center', justifyContent: 'space-around' },
  statItem: { alignItems: 'center' },
  statNumber: { fontSize: 26, fontWeight: '800', color: '#E94560' },
  statLabel: { fontSize: 12, color: '#888', marginTop: 4 },
  statDivider: { width: 1, height: 40, backgroundColor: '#2A2A4A' },
  progressContainer: { paddingHorizontal: 20, marginBottom: 16 },
  progressLabel: { color: '#888', fontSize: 12, marginBottom: 8 },
  progressBar: { height: 8, backgroundColor: '#16213E', borderRadius: 4, overflow: 'hidden' },
  progressFill: { height: '100%', backgroundColor: '#2ED573', borderRadius: 4 },
  card: { flexDirection: 'row', alignItems: 'center', backgroundColor: '#16213E', borderRadius: 16, padding: 14, marginBottom: 10, opacity: 0.85 },
  cardLeft: { flexDirection: 'row', alignItems: 'center', flex: 1 },
  checkboxDone: { width: 24, height: 24, borderRadius: 12, backgroundColor: '#2ED573', marginRight: 12, justifyContent: 'center', alignItems: 'center' },
  checkmark: { color: '#FFF', fontSize: 13, fontWeight: 'bold' },
  cardTitle: { fontSize: 15, fontWeight: '600', color: '#AAA', textDecorationLine: 'line-through', marginBottom: 2 },
  cardDesc: { fontSize: 12, color: '#666', marginBottom: 5 },
  cardMeta: { flexDirection: 'row', alignItems: 'center', gap: 8 },
  priorityBadge: { paddingHorizontal: 8, paddingVertical: 3, borderRadius: 8 },
  priorityText: { fontSize: 10, fontWeight: '700' },
  categoryTag: { fontSize: 10, color: '#888' },
  cardActions: { flexDirection: 'row', gap: 4 },
  undoBtn: { padding: 6 },
  undoIcon: { fontSize: 16 },
  deleteBtn: { padding: 6 },
  deleteIcon: { fontSize: 16 },
  emptyContainer: { alignItems: 'center', marginTop: 60 },
  emptyIcon: { fontSize: 48, marginBottom: 12 },
  emptyText: { color: '#888', fontSize: 16, fontWeight: '600' },
  emptySubtext: { color: '#555', fontSize: 13, marginTop: 6 },
});
