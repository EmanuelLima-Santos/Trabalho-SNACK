import React, { useState } from 'react';
import {
  View, Text, StyleSheet, FlatList, TouchableOpacity,
  StatusBar, TextInput, SafeAreaView
} from 'react-native';

const CATEGORIES = ['Todas', 'Trabalho', 'Estudo', 'Pessoal'];

const priorityColor = { Alta: '#FF4757', Média: '#FFA502', Baixa: '#2ED573' };

export default function HomeScreen({ navigate, tasks, completeTask, deleteTask }) {
  const [search, setSearch] = useState('');
  const [selectedCategory, setSelectedCategory] = useState('Todas');

  const pendingTasks = tasks.filter(t => !t.completed);

  const filtered = pendingTasks.filter(t => {
    const matchSearch = t.title.toLowerCase().includes(search.toLowerCase());
    const matchCat = selectedCategory === 'Todas' || t.category === selectedCategory;
    return matchSearch && matchCat;
  });

  return (
    <SafeAreaView style={styles.container}>
      <StatusBar backgroundColor="#1A1A2E" barStyle="light-content" />

      {/* Header */}
      <View style={styles.header}>
        <View>
          <Text style={styles.greeting}>Olá 👋</Text>
          <Text style={styles.subtitle}>{pendingTasks.length} tarefas pendentes</Text>
        </View>
        <TouchableOpacity style={styles.profileBtn} onPress={() => navigate('Profile')}>
          <Text style={styles.profileIcon}>👤</Text>
        </TouchableOpacity>
      </View>

      {/* Search */}
      <View style={styles.searchContainer}>
        <Text style={styles.searchIcon}>🔍</Text>
        <TextInput
          style={styles.searchInput}
          placeholder="Buscar tarefa..."
          placeholderTextColor="#888"
          value={search}
          onChangeText={setSearch}
        />
      </View>

      {/* Categories */}
      <View style={styles.categoriesRow}>
        {CATEGORIES.map(cat => (
          <TouchableOpacity
            key={cat}
            style={[styles.catBtn, selectedCategory === cat && styles.catBtnActive]}
            onPress={() => setSelectedCategory(cat)}
          >
            <Text style={[styles.catText, selectedCategory === cat && styles.catTextActive]}>{cat}</Text>
          </TouchableOpacity>
        ))}
      </View>

      {/* Task List */}
      <FlatList
        data={filtered}
        keyExtractor={item => item.id}
        contentContainerStyle={{ paddingBottom: 100, paddingHorizontal: 20 }}
        ListEmptyComponent={
          <View style={styles.emptyContainer}>
            <Text style={styles.emptyIcon}>✅</Text>
            <Text style={styles.emptyText}>Nenhuma tarefa encontrada!</Text>
          </View>
        }
        renderItem={({ item }) => (
          <TouchableOpacity
            style={styles.card}
            onPress={() => navigate('TaskDetail', { task: item })}
          >
            <View style={styles.cardLeft}>
              <TouchableOpacity
                style={[styles.checkbox, item.completed && styles.checkboxDone]}
                onPress={() => completeTask(item.id)}
              >
                {item.completed && <Text style={styles.checkmark}>✓</Text>}
              </TouchableOpacity>
              <View style={{ flex: 1 }}>
                <Text style={styles.cardTitle}>{item.title}</Text>
                <Text style={styles.cardDesc} numberOfLines={1}>{item.description}</Text>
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
            <TouchableOpacity onPress={() => deleteTask(item.id)} style={styles.deleteBtn}>
              <Text style={styles.deleteIcon}>🗑️</Text>
            </TouchableOpacity>
          </TouchableOpacity>
        )}
      />

      {/* Bottom Nav */}
      <View style={styles.bottomNav}>
        <TouchableOpacity style={styles.navItem} onPress={() => navigate('Home')}>
          <Text style={styles.navIconActive}>🏠</Text>
          <Text style={styles.navLabelActive}>Início</Text>
        </TouchableOpacity>
        <TouchableOpacity style={styles.navItem} onPress={() => navigate('Completed')}>
          <Text style={styles.navIcon}>✅</Text>
          <Text style={styles.navLabel}>Concluídas</Text>
        </TouchableOpacity>
        <TouchableOpacity style={styles.addFab} onPress={() => navigate('AddTask')}>
          <Text style={styles.fabIcon}>＋</Text>
        </TouchableOpacity>
        <TouchableOpacity style={styles.navItem} onPress={() => navigate('Profile')}>
          <Text style={styles.navIcon}>👤</Text>
          <Text style={styles.navLabel}>Perfil</Text>
        </TouchableOpacity>
      </View>
    </SafeAreaView>
  );
}

const styles = StyleSheet.create({
  container: { flex: 1, backgroundColor: '#1A1A2E' },
  header: { flexDirection: 'row', justifyContent: 'space-between', alignItems: 'center', paddingHorizontal: 20, paddingTop: 20, paddingBottom: 10 },
  greeting: { fontSize: 26, fontWeight: 'bold', color: '#FFFFFF' },
  subtitle: { fontSize: 14, color: '#A0A0B0', marginTop: 2 },
  profileBtn: { width: 44, height: 44, borderRadius: 22, backgroundColor: '#16213E', justifyContent: 'center', alignItems: 'center' },
  profileIcon: { fontSize: 22 },
  searchContainer: { flexDirection: 'row', alignItems: 'center', backgroundColor: '#16213E', marginHorizontal: 20, marginVertical: 12, borderRadius: 14, paddingHorizontal: 14 },
  searchIcon: { fontSize: 16, marginRight: 8 },
  searchInput: { flex: 1, height: 46, color: '#FFF', fontSize: 15 },
  categoriesRow: { flexDirection: 'row', paddingHorizontal: 16, marginBottom: 8 },
  catBtn: { paddingHorizontal: 14, paddingVertical: 7, borderRadius: 20, marginHorizontal: 4, backgroundColor: '#16213E' },
  catBtnActive: { backgroundColor: '#E94560' },
  catText: { color: '#888', fontSize: 13, fontWeight: '600' },
  catTextActive: { color: '#FFF' },
  card: { flexDirection: 'row', alignItems: 'center', backgroundColor: '#16213E', borderRadius: 16, padding: 16, marginBottom: 12 },
  cardLeft: { flexDirection: 'row', alignItems: 'center', flex: 1 },
  checkbox: { width: 24, height: 24, borderRadius: 12, borderWidth: 2, borderColor: '#E94560', marginRight: 12, justifyContent: 'center', alignItems: 'center' },
  checkboxDone: { backgroundColor: '#E94560' },
  checkmark: { color: '#FFF', fontSize: 14, fontWeight: 'bold' },
  cardTitle: { fontSize: 16, fontWeight: '700', color: '#FFF', marginBottom: 3 },
  cardDesc: { fontSize: 13, color: '#888', marginBottom: 6 },
  cardMeta: { flexDirection: 'row', alignItems: 'center', gap: 8 },
  priorityBadge: { paddingHorizontal: 8, paddingVertical: 3, borderRadius: 8 },
  priorityText: { fontSize: 11, fontWeight: '700' },
  categoryTag: { fontSize: 11, color: '#A0A0B0' },
  deleteBtn: { padding: 6 },
  deleteIcon: { fontSize: 18 },
  emptyContainer: { alignItems: 'center', marginTop: 60 },
  emptyIcon: { fontSize: 48, marginBottom: 12 },
  emptyText: { color: '#888', fontSize: 16 },
  bottomNav: { position: 'absolute', bottom: 0, left: 0, right: 0, flexDirection: 'row', backgroundColor: '#16213E', paddingVertical: 10, paddingHorizontal: 20, justifyContent: 'space-around', alignItems: 'center', borderTopLeftRadius: 24, borderTopRightRadius: 24, elevation: 20 },
  navItem: { alignItems: 'center' },
  navIcon: { fontSize: 22 },
  navLabel: { fontSize: 10, color: '#888', marginTop: 2 },
  navIconActive: { fontSize: 22 },
  navLabelActive: { fontSize: 10, color: '#E94560', marginTop: 2, fontWeight: '700' },
  addFab: { width: 58, height: 58, borderRadius: 29, backgroundColor: '#E94560', justifyContent: 'center', alignItems: 'center', marginBottom: 16, elevation: 8 },
  fabIcon: { fontSize: 28, color: '#FFF', fontWeight: 'bold' },
});
