
import { installOnUIRuntime } from 'expo';
import React, { useState } from 'react';
import {
  View,
  Text,
  TextInput,
  TouchableOpacity,
  FlatList,
  StyleSheet,
} from 'react-native';

export default function App() {
  const [catatan, setCatatan] = useState([]);
  const [judul, setJudul] = useState('');
  const [isi, setIsi] = useState('');
  const [idEdit, setIdEdit] = useState(null);

  const simpanCatatan = () => {
    const judulKosong = !judul.trim();
    const catatanKosong = !isi.trim();

    if (judulKosong && catatanKosong) {
      Alert.alert(
        'Peringatan',
        'Tolong isi judul.\nTolong isi catatan.'
      );
      return;
    }

    if (judulKosong) {
      Alert.alert('Peringatan', 'Tolong isi judul.');
      return;
    }

    if (catatanKosong) {
      Alert.alert('Peringatan', 'Tolong isi catatan.');
      return;
    }

    if (idEdit !== null) {
      setCatatan(data =>
        data.map(item =>
          item.id === idEdit
            ? { ...item, judul, isi }
            : item
        )
      );
      setIdEdit(null);
    } else {
      setCatatan(data => [
        { id: Date.now(), judul, isi },
        ...data,
      ]);
    }

    setJudul('');
    setIsi('');
  };

  const ubahCatatan = (item) => {
    setJudul(item.judul);
    setIsi(item.isi);
    setIdEdit(item.id);
  };

  const hapusCatatan = (id) => {
    setCatatan(data => data.filter(item => item.id !== id));
  };

  return (
    <View style={styles.container}>
      <Text style={styles.heading}>Catatan</Text>

      <View style={styles.form}>
        <TextInput
          style={styles.input}
          placeholder="Judul catatan"
          value={judul}
          onChangeText={setJudul}
        />

        <TextInput
          style={[styles.input, styles.area]}
          placeholder="Tulis catatan di sinihh"
          value={isi}
          onChangeText={setIsi}
          multiline
        />

        <TouchableOpacity
          style={styles.button}
          onPress={simpanCatatan}
        >
          <Text style={styles.buttonText}>
            {idEdit !== null ? 'simpan Perubahan' : 'Tambah Catatan'}
          </Text>
        </TouchableOpacity>

        {idEdit !== null && (
          <TouchableOpacity
            onPress={() => {
              setJudul('');
              setIsi('');
              setIdEdit(null);
            }}
          >
            <Text style={styles.cancel}>Batal</Text>
          </TouchableOpacity>
        )}
      </View>

      <FlatList
        data={catatan}
        keyExtractor={item => String(item.id)}
        ListEmptyComponent={
          <Text style={styles.empty}>
            Belum ada catatan.
          </Text>
        }
        renderItem={({ item }) => (
          <View style={styles.card}>
            <Text style={styles.title}>{item.judul}</Text>
            <Text style={styles.content}>{item.isi}</Text>

            <View style={styles.actions}>
              <TouchableOpacity onPress={() => ubahCatatan(item)}>
                <Text style={styles.edit}>Ubah</Text>
              </TouchableOpacity>

              <TouchableOpacity onPress={() => hapusCatatan(item.id)}>
                <Text style={styles.delete}>Hapus</Text>
              </TouchableOpacity>
            </View>
          </View>
        )}
      />
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: '#fff',
    padding: 24,
    paddingTop: 55,
    width: '100%',
    maxWidth: 700,
    alignSelf: 'center',
  },
  heading: {
    fontSize: 28,
    fontWeight: 'bold',
    color: '#111',
    marginBottom: 24,
  },
  form: {
    marginBottom: 24,
  },
  input: {
    borderWidth: 1,
    borderColor: '#ddd',
    borderRadius: 6,
    padding: 12,
    marginBottom: 12,
    fontSize: 15,
  },
  area: {
    height: 100,
    textAlignVertical: 'top',
  },
  button: {
    backgroundColor: '#222',
    padding: 14,
    borderRadius: 6,
    alignItems: 'center',
  },
  buttonText: {
    color: '#fff',
    fontWeight: '600',
  },
  cancel: {
    textAlign: 'center',
    marginTop: 12,
    color: '#555',
  },
  empty: {
    textAlign: 'center',
    color: '#999',
    marginTop: 30,
  },
  card: {
    borderBottomWidth: 1,
    borderBottomColor: '#eee',
    paddingVertical: 16,
  },
  title: {
    fontSize: 17,
    fontWeight: 'bold',
    color: '#111',
    marginBottom: 6,
  },
  content: {
    fontSize: 14,
    color: '#555',
  },
  actions: {
    flexDirection: 'row',
    gap: 20,
    marginTop: 12,
  },
  edit: {
    color: '#333',
    fontWeight: '600',
  },
  delete: {
    color: '#c33',
    fontWeight: '600',
  },
});
