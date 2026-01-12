import { useEffect, useState } from 'react';
import AsyncStorage from '@react-native-async-storage/async-storage';
import { fetchPosts } from '../services/api';

const STORAGE_KEY = 'SEARCH_TEXT';

export const usePosts = () => {
  const [posts, setPosts] = useState<any[]>([]);
  const [filtered, setFiltered] = useState<any[]>([]);
  const [search, setSearch] = useState('');
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState('');

  const loadPosts = async () => {
    try {
      setLoading(true);
      setError('');
      const data = await fetchPosts();
      setPosts(data);
      applyFilter(search, data);
    } catch {
      setError('Unable to fetch posts. Check your network connection.');
    } finally {
      setLoading(false);
    }
  };

  const applyFilter = (text: string, data = posts) => {
    const result = data.filter(post =>
      post.title.toLowerCase().includes(text.toLowerCase())
    );
    setFiltered(result);
  };

  const saveSearch = async (text: string) => {
    await AsyncStorage.setItem(STORAGE_KEY, text);
  };

  const loadSearch = async () => {
    const saved = await AsyncStorage.getItem(STORAGE_KEY);
    if (saved) {
      setSearch(saved);
      applyFilter(saved);
    }
  };

  useEffect(() => {
    loadPosts();
    loadSearch();
  }, []);

  const onSearch = (text: string) => {
    setSearch(text);
    applyFilter(text);
    saveSearch(text);
  };

  return {
    filtered,
    search,
    loading,
    error,
    onSearch,
    loadPosts,
  };
};