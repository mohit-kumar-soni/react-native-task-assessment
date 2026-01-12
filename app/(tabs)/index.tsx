import React from 'react';
import {
  View,
  Text,
  TextInput,
  FlatList,
  ActivityIndicator,
  RefreshControl,
  StyleSheet,
} from 'react-native';

import PostCard from '../../components/PostCard';
import { usePosts } from '../../hooks/usePosts';

export default function App() {
  const { filtered, search, loading, error, onSearch, loadPosts } = usePosts();

  return (
    <View style={styles.container}>
      <TextInput
        placeholder="Search by title..."
        value={search}
        onChangeText={onSearch}
        style={styles.search}
      />

      {loading && <ActivityIndicator size="large" />}

      {error ? (
        <Text style={styles.error}>{error}</Text>
      ) : filtered.length === 0 ? (
        <Text style={styles.empty}>No posts found.</Text>
      ) : (
        <FlatList
          data={filtered}
          keyExtractor={item => item.id.toString()}
          renderItem={({ item }) => (
            <PostCard title={item.title} body={item.body} />
          )}
          refreshControl={
            <RefreshControl refreshing={loading} onRefresh={loadPosts} />
          }
        />
      )}
    </View>
  );
}

const styles = StyleSheet.create({
  container: { flex: 1, padding: 15, backgroundColor: '#f2f2f2' },
  search: {
    backgroundColor: '#fff',
    padding: 10,
    borderRadius: 8,
    marginBottom: 10,
  },
  error: { color: 'red', textAlign: 'center', marginTop: 20 },
  empty: { textAlign: 'center', marginTop: 20 },
});