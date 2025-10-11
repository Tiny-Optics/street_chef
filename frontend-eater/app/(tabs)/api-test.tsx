import { useState } from 'react';
import { StyleSheet, Pressable, ActivityIndicator } from 'react-native';
import { ThemedText } from '@/components/themed-text';
import { ThemedView } from '@/components/themed-view';
import { apiClient, API_ENDPOINTS, API_URL } from '@/config/api';

/**
 * Example component showing how to use the API client
 * This demonstrates both GET requests and error handling
 */
export default function ApiTestScreen() {
  const [loading, setLoading] = useState(false);
  const [healthData, setHealthData] = useState<any>(null);
  const [helloData, setHelloData] = useState<any>(null);
  const [error, setError] = useState<string | null>(null);

  const testHealthEndpoint = async () => {
    setLoading(true);
    setError(null);
    try {
      const data = await apiClient.get(API_ENDPOINTS.health);
      setHealthData(data);
    } catch (err) {
      setError(`Health check failed: ${err instanceof Error ? err.message : 'Unknown error'}`);
    } finally {
      setLoading(false);
    }
  };

  const testHelloEndpoint = async () => {
    setLoading(true);
    setError(null);
    try {
      const data = await apiClient.get(API_ENDPOINTS.hello);
      setHelloData(data);
    } catch (err) {
      setError(`Hello endpoint failed: ${err instanceof Error ? err.message : 'Unknown error'}`);
    } finally {
      setLoading(false);
    }
  };

  return (
    <ThemedView style={styles.container}>
      <ThemedText type="title" style={styles.title}>API Test</ThemedText>
      
      <ThemedView style={styles.infoBox}>
        <ThemedText type="defaultSemiBold">API URL:</ThemedText>
        <ThemedText style={styles.urlText}>{API_URL}</ThemedText>
      </ThemedView>

      <ThemedView style={styles.buttonContainer}>
        <Pressable 
          style={styles.button} 
          onPress={testHealthEndpoint}
          disabled={loading}
        >
          <ThemedText style={styles.buttonText}>Test Health Endpoint</ThemedText>
        </Pressable>

        <Pressable 
          style={styles.button} 
          onPress={testHelloEndpoint}
          disabled={loading}
        >
          <ThemedText style={styles.buttonText}>Test Hello Endpoint</ThemedText>
        </Pressable>
      </ThemedView>

      {loading && (
        <ThemedView style={styles.loadingContainer}>
          <ActivityIndicator size="large" />
          <ThemedText>Loading...</ThemedText>
        </ThemedView>
      )}

      {error && (
        <ThemedView style={[styles.resultBox, styles.errorBox]}>
          <ThemedText type="defaultSemiBold" style={styles.errorText}>Error:</ThemedText>
          <ThemedText style={styles.errorText}>{error}</ThemedText>
        </ThemedView>
      )}

      {healthData && (
        <ThemedView style={styles.resultBox}>
          <ThemedText type="defaultSemiBold">Health Check Response:</ThemedText>
          <ThemedText style={styles.jsonText}>{JSON.stringify(healthData, null, 2)}</ThemedText>
        </ThemedView>
      )}

      {helloData && (
        <ThemedView style={styles.resultBox}>
          <ThemedText type="defaultSemiBold">Hello Response:</ThemedText>
          <ThemedText style={styles.jsonText}>{JSON.stringify(helloData, null, 2)}</ThemedText>
        </ThemedView>
      )}
    </ThemedView>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    padding: 20,
  },
  title: {
    marginBottom: 20,
  },
  infoBox: {
    padding: 15,
    borderRadius: 8,
    backgroundColor: '#f0f0f0',
    marginBottom: 20,
  },
  urlText: {
    marginTop: 5,
    fontFamily: 'monospace',
  },
  buttonContainer: {
    gap: 10,
    marginBottom: 20,
  },
  button: {
    backgroundColor: '#007AFF',
    padding: 15,
    borderRadius: 8,
    alignItems: 'center',
  },
  buttonText: {
    color: '#fff',
    fontWeight: 'bold',
  },
  loadingContainer: {
    alignItems: 'center',
    padding: 20,
  },
  resultBox: {
    padding: 15,
    borderRadius: 8,
    backgroundColor: '#e8f5e9',
    marginTop: 10,
  },
  errorBox: {
    backgroundColor: '#ffebee',
  },
  errorText: {
    color: '#c62828',
  },
  jsonText: {
    marginTop: 10,
    fontFamily: 'monospace',
    fontSize: 12,
  },
});

